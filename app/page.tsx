export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-purple-300 to-purple-600 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <div className="relative md:w-1/2 h-96 md:h-auto overflow-hidden rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none">
          <img
            src="/file.svg"
            alt="Astronaut"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 flex flex-col justify-between p-8 text-white">
            <h2 className="font-semibold text-lg">Astro</h2>

            <h1 className="text-2xl md:text-3xl font-bold leading-snug max-w-xs">
              Exploring new frontiers, one step at a Time.
            </h1>

            <p className="text-sm opacity-80">Beyond Earth&#39;s grasp</p>
          </div>
        </div>

        <div className="md:w-1/2 p-8 md:p-12">
          <div className="hidden md:flex justify-end text-sm mb-6">
            Already a member?
            <a href="#" className="ml-1 font-semibold hover:underline">
              Sign in ↑
            </a>
          </div>

          <h2 className="text-3xl font-bold mb-6">Create Account</h2>

          <div className="flex gap-4 mb-6">
            <button className="flex-1 bg-purple-700 text-white py-2 rounded-full shadow hover:bg-purple-800 transition">
              Sign up with Google
            </button>
            <button className="flex-1 bg-gray-200 py-2 rounded-full hover:bg-gray-300 transition">
              with Facebook
            </button>
          </div>

          <p className="text-sm text-gray-500 mb-6">
            Or sign up using your email address
          </p>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Name</label>
              <input
                type="text"
                className="w-full bg-gray-100 p-3 rounded-full outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Email or Phone no.
              </label>
              <input
                type="text"
                className="w-full bg-gray-100 p-3 rounded-full outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Username</label>
              <input
                type="text"
                className="w-full bg-gray-100 p-3 rounded-full outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
              <input
                type="password"
                className="w-full bg-gray-100 p-3 rounded-full outline-none"
              />
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" />
              <span>I agree to all terms and Privacy Policy</span>
            </label>

            <button className="w-full bg-purple-900 text-white py-3 rounded-full font-semibold hover:bg-purple-950 transition">
              Sign up
            </button>

            <p className="text-sm text-center mt-4 md:hidden">
              Already have an account?
              <a href="#" className="font-semibold hover:underline ml-1">
                Log in
              </a>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}
