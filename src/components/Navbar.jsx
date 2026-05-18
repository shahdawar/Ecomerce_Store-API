function Navbar({ theme, setTheme }) {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-200 dark:bg-gray-800">
      <h1 className="text-2xl font-bold dark:text-white">E-Commerce Store</h1>

      <button
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className="bg-black text-white px-4 py-2 rounded"
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default Navbar;
