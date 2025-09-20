export default function Greeting(props) {
  return (
    <div style={{ padding: "1rem", background: "#f9f9f9", margin: "1rem 0" }}>
      <h2>{props.message}</h2>
    </div>
  );
}