export function Switch({
  checked,
  onChange,
  disabled,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={() => !disabled && onChange(!checked)}
      disabled={disabled}
      style={{ transition: "background 0.25s" }}
      className={`relative w-11 h-6 rounded-full flex-shrink-0 focus:outline-none
        ${checked ? "bg-[#e0aa30]" : "bg-[#2e2d3e]"}
        ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
    >
      <span
        style={{
          transform: checked ? "translateX(22px)" : "translateX(2px)",
          transition: "transform 0.25s cubic-bezier(0.34,1.56,0.64,1)",
        }}
        className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-md block"
      />
    </button>
  );
}
