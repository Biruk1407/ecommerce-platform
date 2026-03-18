const Sidebar = ({ isOpen, onClose }) => {
  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <button onClick={onClose}>Close</button>
      <ul>
        <li>Dashboard</li>
        <li>Products</li>
      </ul>
    </div>
  );
};

export default Sidebar;