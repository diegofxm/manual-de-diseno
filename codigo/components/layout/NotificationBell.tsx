import { Link } from "react-router";
import { AlertTriangle, Bell, BellOff, CheckCheck, X } from "lucide-react";
import { Dropdown } from "../ui/Dropdown";
import { EmptyState } from "../ui/EmptyState";

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  linkTo: string;
  tone: "danger" | "warning";
  isRead: boolean;
}

interface NotificationBellProps {
  notifications: AppNotification[];
  onRead: (id: string) => void;
  onReadAll: () => void;
  onDismiss: (id: string) => void;
}

// Manual 03 §2.2. Los datos los pone quien llama (contexto/API propio del proyecto).
export function NotificationBell({ notifications, onRead, onReadAll, onDismiss }: NotificationBellProps) {
  const unread = notifications.filter((n) => !n.isRead).length;

  return (
    <Dropdown
      width="w-80"
      trigger={({ open, toggle }) => (
        <button
          type="button"
          onClick={toggle}
          title="Notificaciones"
          aria-label={unread > 0 ? `Notificaciones, ${unread} sin leer` : "Notificaciones"}
          aria-haspopup="true"
          aria-expanded={open}
          className="relative rounded p-1.5 opacity-80 transition-colors hover:bg-white/10 hover:opacity-100"
        >
          <Bell className="h-4 w-4" />
          {unread > 0 && (
            <span className="absolute right-0.5 top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-(--color-danger) px-0.5 text-[9px] font-bold leading-none text-white">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </button>
      )}
    >
      {(close) => (
        <>
          <div className="flex items-center justify-between border-b border-(--border-light) px-3 py-2">
            <span className="text-xs font-semibold text-(--text-primary)">Notificaciones</span>
            {unread > 0 && (
              <button type="button" onClick={onReadAll} className="flex items-center gap-1 text-xs text-(--accent-primary) hover:underline">
                <CheckCheck className="h-3 w-3" />
                Marcar todas leídas
              </button>
            )}
          </div>
          {notifications.length === 0 ? (
            <EmptyState variant="panel" icon={<BellOff />}>
              Sin notificaciones activas
            </EmptyState>
          ) : (
            <ul className="max-h-80 divide-y divide-(--border-light) overflow-y-auto">
              {notifications.map((n) => (
                <li key={n.id} className={`flex items-start gap-1 transition-colors hover:bg-(--bg-hover) ${n.isRead ? "opacity-60" : ""}`}>
                  <Link
                    to={n.linkTo}
                    onClick={() => {
                      onRead(n.id);
                      close();
                    }}
                    className="flex min-w-0 flex-1 gap-2.5 px-3 py-2.5"
                  >
                    <AlertTriangle
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${n.tone === "danger" ? "text-(--color-danger-text)" : "text-(--color-warning-text)"}`}
                    />
                    <div className="min-w-0">
                      <p className={`text-xs text-(--text-primary) ${n.isRead ? "font-normal" : "font-semibold"}`}>{n.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-(--text-secondary)">{n.message}</p>
                    </div>
                  </Link>
                  <button
                    type="button"
                    title="Descartar"
                    aria-label={`Descartar notificación: ${n.title}`}
                    onClick={() => onDismiss(n.id)}
                    className="mr-1 mt-2 shrink-0 rounded p-1 text-(--text-muted) transition-colors hover:bg-(--bg-tertiary) hover:text-(--text-primary)"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </Dropdown>
  );
}
