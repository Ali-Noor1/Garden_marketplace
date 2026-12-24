export default function Modal({ title, children, onClose }) {
  return (
    <div className="modal" onClick={onClose}>
      <div className="card" onClick={(e) => e.stopPropagation()}>
        <h3 style={{ marginBottom: 10 }}>{title}</h3>{children}
      </div>
    </div>
  );
}
