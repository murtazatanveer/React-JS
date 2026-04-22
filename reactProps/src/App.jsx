import Greeting from "./Greeting";
import Details from "./Details";
function App() {
  return (
    <>
      <Greeting name={"Murtaza"} age={"23"} />
      <Details detail={{ address: "Jhelum", currentLoc: "Abbottabad" }} />
    </>
  );
}

export default App;
