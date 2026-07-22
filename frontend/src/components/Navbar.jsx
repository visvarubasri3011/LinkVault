function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-blue-600 px-8 py-4 shadow-md">
      <h1 className="text-2xl font-bold text-white">
        🔖 LinkVault
      </h1>

      <div className="space-x-6 text-white">
        <a href="#" className="hover:text-gray-200">
          Dashboard
        </a>

        <a href="#" className="hover:text-gray-200">
          Resources
        </a>

        <a href="#" className="hover:text-gray-200">
          Profile
        </a>
      </div>
    </nav>
  );
}

export default Navbar;