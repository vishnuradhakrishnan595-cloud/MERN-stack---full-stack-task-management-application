import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Button from "../components/common/Button";

function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-center">
      <div>
        <p className="text-7xl font-black text-primary sm:text-9xl">404</p>
        <h1 className="mt-4 text-2xl font-black text-dark sm:text-3xl">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">The page you are looking for may have moved or does not exist.</p>
        <Link to="/dashboard" className="mt-7 inline-flex"><Button icon={ArrowLeft}>Back to dashboard</Button></Link>
      </div>
    </main>
  );
}

export default NotFound;
