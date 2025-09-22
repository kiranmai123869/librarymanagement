import "../css/LibrarianDashboard.css";

const LibrarianMenubar = ({ onSelect }) => {
  return (
    <div className="librarian-menubar">
      <h2 className="librarian-logo">Librarian Panel</h2>
      <ul className="librarian-menu">
        <li>
          <button onClick={() => onSelect("transactions")}>
            Admin Transactions
          </button>
        </li>
        <li>
          <button onClick={() => onSelect("librarian")}>
            Librarian Transactions
          </button>
        </li>
      </ul>
    </div>
  );
};

export default LibrarianMenubar;