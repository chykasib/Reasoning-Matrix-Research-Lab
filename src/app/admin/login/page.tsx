import LoginForm from "@/components/admin/LoginForm";

export default function LoginPage() {
  return (
    <main id="main" className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm rounded-2xl border border-line bg-card p-8">
        <h1 className="text-2xl font-bold">Lab portal</h1>
        <p className="mt-2 text-sm text-muted">Log in to edit the website.</p>
        <div className="mt-8"><LoginForm /></div>
      </div>
    </main>
  );
}
