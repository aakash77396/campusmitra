export function Card({ className, children }) {
    return <div className={`rounded-xl border bg-gray-800 p-4 shadow ${className}`}>{children}</div>;
  }
  
  export function CardContent({ className, children }) {
    return <div className={`p-4 ${className}`}>{children}</div>;
  }
  