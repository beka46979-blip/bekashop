function Modal({ children }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", background: "#fff" }}>
      {children}
    </div>
  );
}
export default Modal;