export function SetupNotice() {
  return (
    <main className="flex min-h-screen items-center justify-center p-8">
      <div className="max-w-lg space-y-4 text-center">
        <h1 className="text-3xl font-bold">TMDB API key required</h1>
        <p className="text-gray-300">
          This app loads titles from The Movie Database (TMDB). Set the{" "}
          <code className="rounded bg-gray-800 px-1.5 py-0.5">TMDB_API_KEY</code>{" "}
          environment variable (see <code>.env.example</code>) and restart the server.
        </p>
      </div>
    </main>
  );
}
