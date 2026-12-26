
interface FloatingButtonProps {
  children: React.ReactNode,
  onClick?: () => void,
  ariaLabel?: string,
  className?: string,
  positionClassName?: string
}
export function FloatingButton({
  children,
  onClick,
  className,
  ariaLabel = "",
  positionClassName = "right-4 bottom-4",
}: FloatingButtonProps) {

  return (
    <div className={`fixed z-[60] ${positionClassName} ${className}`}>
      <button
        onClick={onClick}
        aria-label={ariaLabel}
        className="bg-blue-500 dark:bg-blue-600 dark:hover:bg-blue-700 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transition-colors duration-300"
      >
        {children}
      </button>
    </div>
  );
}