export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-100">
      <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow">
        <h1 className="mb-6 text-center text-2xl font-semibold">Login</h1>

        <form className="space-y-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-sm font-medium text-zinc-700">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              className="h-10 rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500"
              placeholder="seu@email.com"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-sm font-medium text-zinc-700">
              Senha
            </label>
            <input
              id="password"
              type="password"
              className="h-10 rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="mt-2 h-10 w-full rounded-md bg-zinc-900 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Entrar
          </button>
        </form>
      </div>
    </main>
  );
}
