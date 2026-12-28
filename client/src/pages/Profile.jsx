import { useState } from "react";
import { Check, LockKeyhole, Mail, ShieldCheck, UserRound } from "lucide-react";
import Header from "../components/layout/Header";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user, updateProfile } = useAuth();
  const [profile, setProfile] = useState({ name: user?.name || "", email: user?.email || "", role: user?.role || "" });
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [message, setMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const saveProfile = (event) => {
    event.preventDefault();
    if (!profile.name.trim() || !profile.email.trim()) return setMessage("Name and email are required.");
    updateProfile({ name: profile.name.trim(), email: profile.email.trim(), role: profile.role.trim() });
    setMessage("Profile updated successfully.");
  };

  const changePassword = (event) => {
    event.preventDefault(); setPasswordError("");
    if (!passwords.current || !passwords.next || !passwords.confirm) return setPasswordError("Complete all password fields.");
    if (passwords.next.length < 6) return setPasswordError("New password must be at least 6 characters.");
    if (passwords.next !== passwords.confirm) return setPasswordError("Passwords do not match.");
    setPasswords({ current: "", next: "", confirm: "" });
    setPasswordError("");
    setMessage("Password changed successfully.");
  };

  return (
    <>
      <Header title="Profile" subtitle="Manage your account and security settings." />
      <div className="grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
        <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-[0_8px_30px_rgba(23,21,45,0.04)]">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-lavender/40 text-3xl font-black text-primary ring-8 ring-violet-50">{profile.name?.charAt(0).toUpperCase() || "D"}</div>
          <h2 className="mt-5 text-xl font-black text-dark">{profile.name || "DevTask User"}</h2><p className="mt-1 text-sm text-slate-500">{profile.role || "Product Developer"}</p>
          <div className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700"><ShieldCheck size={16} />Account verified</div>
        </aside>

        <div className="space-y-6">
          {message && <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"><Check size={17} />{message}</div>}
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_8px_30px_rgba(23,21,45,0.04)]">
            <div className="mb-6 flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-primary"><UserRound size={19} /></div><div><h2 className="font-bold text-dark">Personal information</h2><p className="text-xs text-slate-500">Update your public profile details</p></div></div>
            <form onSubmit={saveProfile} className="grid gap-4 sm:grid-cols-2">
              <Input label="Full name" name="name" value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} />
              <Input label="Email address" name="email" type="email" value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} />
              <div className="sm:col-span-2"><Input label="Job role" name="role" value={profile.role} onChange={(event) => setProfile({ ...profile, role: event.target.value })} /></div>
              <div className="sm:col-span-2 flex justify-end"><Button type="submit" icon={Mail}>Save profile</Button></div>
            </form>
          </section>

          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_8px_30px_rgba(23,21,45,0.04)]">
            <div className="mb-6 flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-primary"><LockKeyhole size={19} /></div><div><h2 className="font-bold text-dark">Change password</h2><p className="text-xs text-slate-500">Keep your account secure</p></div></div>
            <form onSubmit={changePassword} className="grid gap-4 sm:grid-cols-2">
              {passwordError && <div className="sm:col-span-2 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">{passwordError}</div>}
              <div className="sm:col-span-2"><Input label="Current password" name="currentPassword" type="password" value={passwords.current} onChange={(event) => setPasswords({ ...passwords, current: event.target.value })} /></div>
              <Input label="New password" name="newPassword" type="password" value={passwords.next} onChange={(event) => setPasswords({ ...passwords, next: event.target.value })} />
              <Input label="Confirm password" name="confirmPassword" type="password" value={passwords.confirm} onChange={(event) => setPasswords({ ...passwords, confirm: event.target.value })} />
              <div className="sm:col-span-2 flex justify-end"><Button type="submit">Update password</Button></div>
            </form>
          </section>
        </div>
      </div>
    </>
  );
}

export default Profile;
