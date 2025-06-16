import { type PropsWithChildren } from "react";

interface PageProps extends PropsWithChildren {
  className?: string;
}

const AppPage = ({ children, className }: PageProps) => {
  return (
    <main className={className}>
      <h1 className="visually-hidden">Travel App</h1>
      {children}
    </main>
  ) 
}

export { AppPage }