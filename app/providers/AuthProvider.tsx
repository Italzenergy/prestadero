"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/**
 * Base URL del backend de autenticacion.
 * Se configura con NEXT_PUBLIC_AUTH_API_URL (ver .env.example).
 */
export const AUTH_BASE_URL = (
  process.env.NEXT_PUBLIC_AUTH_API_URL ?? "https://backend-auth-g9zk.onrender.com"
).replace(/\/+$/, "");

const STORAGE_KEY = "prestadero.session";

/** Rutas que se prueban en orden hasta que una responda correctamente. */
const LOGIN_PATHS = ["/auth/login", "/auth/iniciar-sesion", "/auth/signin"];

export type UserRole = "admin" | "asesor" | "usuario";

export interface AuthUser {
  id: string;
  correo: string;
  nombre?: string;
  rol: string;
  /** El backend indico que el usuario debe cambiar su clave en el primer ingreso. */
  primerIngreso: boolean;
}

interface Session {
  token: string | null;
  user: AuthUser | null;
}

interface AuthContextValue extends Session {
  isLoading: boolean;
  login: (correo: string, contrasena: string) => Promise<AuthUser>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/* ------------------------------------------------------------------ */
/* Helpers para tolerar distintas formas de respuesta del backend      */
/* ------------------------------------------------------------------ */

type Record_ = Record<string, unknown>;

function asRecord(value: unknown): Record_ | null {
  return typeof value === "object" && value !== null ? (value as Record_) : null;
}

/** Busca la primera clave existente dentro de una lista de objetos. */
function pick(sources: Array<Record_ | null>, keys: string[]): unknown {
  for (const source of sources) {
    if (!source) continue;
    for (const key of keys) {
      const value = source[key];
      if (value !== undefined && value !== null && value !== "") return value;
    }
  }
  return undefined;
}

function toBool(value: unknown): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") return value.toLowerCase() === "true" || value === "1";
  if (typeof value === "number") return value === 1;
  return false;
}

function normalizeRole(value: unknown): string {
  const rol = String(value ?? "usuario").trim().toLowerCase();
  if (rol === "admin" || rol === "administrador") return "admin";
  if (rol === "asesor" || rol === "asesora" || rol === "advisor") return "asesor";
  return "usuario";
}

function normalizeUser(payload: unknown): AuthUser {
  const root = asRecord(payload);
  const data = asRecord(root?.data);
  const userRecord = asRecord(pick([root, data], ["user", "usuario", "perfil", "account"]));
  const sources = [userRecord, root, data].filter((s): s is Record_ => s !== null);

  const id = pick(sources, ["id", "_id", "userId", "usuarioId", "codigo"]);
  const correo = pick(sources, ["correo", "email", "correoElectronico"]);
  const nombre = pick(sources, ["nombre", "nombreCompleto", "nombres", "fullName"]);
  const rol = pick(sources, ["rol", "role", "nombreRol", "tipoUsuario"]);
  const primerIngreso = pick([
    ...sources,
    root,
    data,
  ], [
    "primerIngreso",
    "primerIngresoUsuario",
    "requiresPasswordChange",
    "requiereCambioPassword",
    "debeCambiarPassword",
    "mustChangePassword",
    "isPrimerIngreso",
    "firstLogin",
  ]);

  return {
    id: id === undefined ? "" : String(id),
    correo: correo === undefined ? "" : String(correo),
    nombre: nombre === undefined ? undefined : String(nombre),
    rol: normalizeRole(rol),
    primerIngreso: toBool(primerIngreso),
  };
}

function normalizeToken(payload: unknown): string | null {
  const root = asRecord(payload);
  const data = asRecord(root?.data);
  const token = pick([root, data], [
    "token",
    "accessToken",
    "access_token",
    "jwt",
    "idToken",
    "tokenAcceso",
  ]);
  return typeof token === "string" && token.length > 0 ? token : null;
}

async function readError(res: Response): Promise<string> {
  try {
    const body = await res.json();
    const record = asRecord(body);
    const message =
      pick(record ? [record] : [], ["message", "error", "msg", "detail"]) ??
      (typeof body === "string" ? body : undefined);
    if (typeof message === "string" && message.length > 0) return message;
  } catch {
    /* respuesta sin cuerpo JSON */
  }
  return `Error ${res.status}: ${res.statusText || "sin respuesta del servidor"}`;
}

/* ------------------------------------------------------------------ */
/* Provider                                                            */
/* ------------------------------------------------------------------ */

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session>({ token: null, user: null });
  const [isLoading, setIsLoading] = useState(true);

  // Restaurar la sesion guardada en el navegador.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Session;
        if (parsed?.user) {
          setSession({ token: parsed.token ?? null, user: parsed.user });
        }
      }
    } catch {
      /* almacenamiento no disponible o datos corruptos */
    } finally {
      setIsLoading(false);
    }
  }, []);

  const persist = useCallback((next: Session) => {
    setSession(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* modo privado / cuota excedida */
    }
  }, []);

  const logout = useCallback(() => {
    setSession({ token: null, user: null });
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* noop */
    }
  }, []);

  const login = useCallback(
    async (correo: string, contrasena: string): Promise<AuthUser> => {
      // El backend puede esperar claves en espanol o en ingles: se prueban ambas.
      const cuerpos = [
        { correo, contrasena },
        { email: correo, password: contrasena },
      ];

      let lastError = "No se pudo conectar con el servidor de autenticacion.";

      for (const path of LOGIN_PATHS) {
        for (const body of cuerpos) {
          let res: Response;
          try {
            res = await fetch(`${AUTH_BASE_URL}${path}`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify(body),
            });
          } catch {
            // Error de red: no tiene sentido seguir probando variantes.
            throw new Error(
              "No se pudo conectar con el servidor de autenticacion. Intenta de nuevo."
            );
          }

          if (res.ok) {
            const payload = await res.json().catch(() => null);
            const user = normalizeUser(payload);
            const token = normalizeToken(payload);
            persist({ token, user });
            return user;
          }

          lastError = await readError(res);

          // 404/400 => esa combinacion de ruta+body no existe en el backend.
          if (res.status === 404 || res.status === 405 || res.status === 400) {
            continue;
          }

          // Cualquier otro status (401, 403, 500...) es una respuesta real del backend.
          throw new Error(lastError);
        }
      }

      throw new Error(lastError);
    },
    [persist]
  );

  const value = useMemo<AuthContextValue>(
    () => ({ ...session, isLoading, login, logout }),
    [session, isLoading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  }
  return context;
}

/** Ruta a la que debe ir el usuario segun su rol. */
export function dashboardPathFor(rol: string): string {
  switch (normalizeRole(rol)) {
    case "admin":
      return "/admin/dashboard";
    case "asesor":
      return "/asesor/dashboard";
    default:
      return "/dashboardusuario";
  }
}
