import { useNavigate } from "react-router-dom";

function Header({ onAddTransaction }) {
  const navigate = useNavigate();

  function onLogout() {
    localStorage.removeItem("user");
    navigate("/");
  }

  return (
    <div className="bg-white shadow px-6 py-5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <h1 className="font-semibold text-lg">Expense Tracker</h1>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4 w-full sm:w-auto">
        <button
          type="button"
          onClick={onAddTransaction}
          className="w-full sm:w-auto bg-blue-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-blue-700"
        >
          Add Transaction
        </button>

        <button
          onClick={onLogout}
          className="w-full sm:w-auto bg-red-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
export default Header;
