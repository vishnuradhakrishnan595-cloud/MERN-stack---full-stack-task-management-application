import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ArrowRight, UserPlus } from "lucide-react";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { isAuthenticated, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault(); setError("");
    if (form.password !== form.confirmPassword) return setError("Passwords do not match.");
    setLoading(true);
    try { await register(form); navigate("/dashboard", { replace: true }); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[0.9fr_1fr]">
      <main className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <Link to="/login" className="mb-8 block text-2xl font-black text-dark lg:hidden">Dev<span className="text-primary">Task</span></Link>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Get started</p><h1 className="mt-2 text-3xl font-black text-dark">Create your account</h1><p className="mt-2 text-sm text-slate-500">Start organizing tasks and reaching your goals.</p>
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {error && <div className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{error}</div>}
            <Input label="Full name" name="name" placeholder="Alex Morgan" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            <Input label="Email address" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            <Input label="Password" name="password" type="password" placeholder="At least 6 characters" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
            <Input label="Confirm password" name="confirmPassword" type="password" placeholder="Repeat your password" value={form.confirmPassword} onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })} />
            <Button type="submit" disabled={loading} className="w-full" icon={ArrowRight}>{loading ? "Creating account..." : "Create account"}</Button>
          </form>
          <p className="mt-5 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-bold text-primary hover:underline">Sign in</Link></p>
        </div>
      </main>
      <section className="hidden flex-col justify-between bg-primary p-12 text-white lg:flex">
        <Link to="/login" className="text-2xl font-black">Dev<span className="text-lavender">Task</span></Link>
        <div className="max-w-md"><div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15"><UserPlus size={28} /></div><h2 className="text-5xl font-black leading-tight">Turn plans into progress.</h2><p className="mt-5 text-base leading-7 text-white/75">Create clarity across every project and keep each priority moving forward.</p></div>
        <p className="text-xs text-white/60">Simple planning. Professional execution.</p>
      </section>
    </div>
  );
}

export default Register;
