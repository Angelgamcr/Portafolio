
interface FloatingButtonProps {
  children: React.ReactNode,
  onClick?: () => void,
  ariaLabel?: string,
  className?: string,
  classButton?: string,
  positionClassName?: string
}
export function FloatingButton({
  children,
  onClick,
  className,
  classButton = "border border-blue-500/30 bg-blue-600 text-white shadow-blue-500/20 hover:bg-blue-700 dark:border-blue-400/30 dark:bg-blue-500 dark:hover:bg-blue-400",
  ariaLabel = "",
  positionClassName = "right-4 bottom-4",
}: FloatingButtonProps) {

  return (
    <div className={`fixed z-[60] ${positionClassName} ${className ?? ""}`}>
      <button
        onClick={onClick}
        aria-label={ariaLabel}
        className={`${classButton} inline-flex h-14 w-14 items-center justify-center rounded-full p-3 shadow-lg outline-none transition-all duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:translate-y-0 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-slate-900`}
      >
        {children}
      </button>
    </div>
  );
}