import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, CheckSquare } from "lucide-react";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault(); setError(""); setLoading(true);
    try { await login(form.email, form.password); navigate(location.state?.from?.pathname || "/dashboard", { replace: true }); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[1fr_0.9fr]">
      <section className="hidden flex-col justify-between bg-dark p-12 text-white lg:flex">
        <Link to="/login" className="text-2xl font-black">Dev<span className="text-lavender">Task</span></Link>
        <div className="max-w-md"><div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary"><CheckSquare size={28} /></div><h1 className="text-5xl font-black leading-tight">Organize work.<br /><span className="text-lavender">Deliver more.</span></h1><p className="mt-5 max-w-sm text-base leading-7 text-slate-300">A focused workspace for planning tasks, tracking progress and shipping your best work.</p></div>
        <p className="text-xs text-slate-400">© 2026 DevTask. Built for productive teams.</p>
      </section>
      <main className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <Link to="/login" className="mb-10 block text-2xl font-black text-dark lg:hidden">Dev<span className="text-primary">Task</span></Link>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Welcome back</p><h1 className="mt-2 text-3xl font-black text-dark">Sign in to DevTask</h1><p className="mt-2 text-sm text-slate-500">Enter your details to continue to your workspace.</p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {error && <div className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{error}</div>}
            <Input label="Email address" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            <Input label="Password" name="password" type="password" placeholder="At least 6 characters" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
            <Button type="submit" disabled={loading} className="w-full" icon={ArrowRight}>{loading ? "Signing in..." : "Sign in"}</Button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">New to DevTask? <Link to="/register" className="font-bold text-primary hover:underline">Create an account</Link></p>
        </div>
      </main>
    </div>
  );
}

export default Login;
