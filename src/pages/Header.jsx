import { useNavigate } from "react-router-dom";

function Header({ onAddTransaction }) {
  const navigate = useNavigate();

  function onLogout() {
    localStorage.removeItem("user");
    navigate("/");
  }

  return (
    <div className="bg-white shadow px-6 py-5 flex justify-between items-center">
      <h1 className="font-semibold text-lg">Expense Tracker</h1>

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onAddTransaction}
          className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-blue-700"
        >
          Add Transaction
        </button>

        <button
          onClick={onLogout}
          className="bg-red-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
export default Header;
