interface ErrorMessageProps {
  title?: string;
  message: string;
}

export function ErrorMessage({
  title = 'Une erreur est survenue',
  message,
}: ErrorMessageProps) {
  return (
    <div className="text-center py-12">
      <div className="flex justify-center mb-4">
        <svg
          className="h-16 w-16 text-[#b30000]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-[#212121] mb-2">{title}</h3>
      <p className="text-[#93939f]">{message}</p>
    </div>
  );
}
