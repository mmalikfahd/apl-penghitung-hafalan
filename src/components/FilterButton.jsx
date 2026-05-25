function FilterButton({ label, value, activeFilter, onFilter }) {
  const isActive = activeFilter === value;

  return (
    <button
      onClick={() => onFilter(value)}
      style={{
        backgroundColor: isActive ? "#2563eb" : "#e5e7eb",
        color: isActive ? "white" : "#111827",
        border: "none",
        padding: "10px 14px",
        borderRadius: "12px",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}

export default FilterButton;