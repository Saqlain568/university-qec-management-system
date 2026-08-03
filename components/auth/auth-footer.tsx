export default function AuthFooter() {
  return (
    <div className="mt-8 text-center">

      <p className="text-sm text-slate-500">
        Already have an account?
      </p>

      <button
        type="button"
        className="mt-2 font-semibold text-blue-700 transition hover:text-blue-900"
      >
        Login
      </button>

    </div>
  );
}