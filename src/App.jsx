import Greeting from "./Greeting";

export default function App() {
  const greetingMessage = "Hello, welcome to React Props Experiment!";

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1>Passing Data with Props</h1>
      <Greeting message={greetingMessage} />
    </div>
  );
}