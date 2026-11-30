
interface FloatingButtonProps { 
    children: React.ReactNode,
    onClick?: () => void,
    className?: string
}
export function FloatingButton({ children, onClick, className }: FloatingButtonProps) {

  return (
		<div className={`fixed bottom-4 right-4 z-50 ${className}`}>
			<button
				onClick={onClick}
				className="bg-blue-500 dark:bg-blue-600 dark:hover:bg-blue-700 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transition-colors duration-300"
			>
				{children}
			</button>
		</div>
	);
}