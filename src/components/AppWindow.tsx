import { useState, useRef, useEffect, ReactNode } from "react";

type Props = {
  title: string;
  initialPos?: { x: number; y: number };
  initialSize?: { w: number; h: number };
  onClose?: () => void;
  children: ReactNode;
};

export default function AppWindow({
  title,
  initialPos = { x: 80, y: 80 },
  initialSize = { w: 960, h: 620 },
  onClose,
  children,
}: Props) {
  const [pos, setPos] = useState(initialPos);
  const [size, setSize] = useState(initialSize);
  const [maximized, setMaximized] = useState(false);
  const dragging = useRef(false);
  const offset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!dragging.current || maximized) return;
      setPos({ x: e.clientX - offset.current.x, y: e.clientY - offset.current.y });
    };
    const onUp = () => (dragging.current = false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [maximized]);

  return (
    <div
      className={`fixed ${maximized ? "inset-4" : ""}`}
      style={!maximized ? { left: pos.x, top: pos.y, width: size.w, height: size.h } : {}}
    >
      <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 shadow-2xl">
        {/* Titlebar */}
        <div
          className="flex cursor-move items-center justify-between border-b border-neutral-800 bg-neutral-950/80 px-3 py-2"
          onMouseDown={(e) => {
            dragging.current = true;
            offset.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
          }}
        >
          <div className="flex items-center gap-2">
            <button aria-label="close" className="h-3 w-3 rounded-full bg-red-500" onClick={onClose} />
            <button aria-label="unmaximize" className="h-3 w-3 rounded-full bg-yellow-400" onClick={() => setMaximized(false)} />
            <button aria-label="maximize" className="h-3 w-3 rounded-full bg-emerald-500" onClick={() => setMaximized((m) => !m)} />
            <div className="ml-3 text-sm font-semibold">{title}</div>
          </div>
          <div className="text-xs text-neutral-400">Web Desktop</div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">{children}</div>

        {/* Resize handle */}
        {!maximized && (
          <div
            className="absolute bottom-1 right-1 h-4 w-4 cursor-se-resize"
            onMouseDown={(e) => {
              e.preventDefault();
              const start = { x: e.clientX, y: e.clientY, w: size.w, h: size.h };
              const onMove = (me: MouseEvent) => {
                const w = Math.max(560, start.w + (me.clientX - start.x));
                const h = Math.max(360, start.h + (me.clientY - start.y));
                setSize({ w, h });
              };
              const onUp = () => {
                window.removeEventListener("mousemove", onMove);
                window.removeEventListener("mouseup", onUp);
              };
              window.addEventListener("mousemove", onMove);
              window.addEventListener("mouseup", onUp);
            }}
          />
        )}
      </div>
    </div>
  );
}
