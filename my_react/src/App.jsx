import Footer from "./footer.jsx";
import Header from "./Header.jsx";
import Food from "./Food.jsx";
import State from "./State.jsx";
import Effect from "./Effect.jsx";
import Timer from "./Timer.jsx";
import Student from "./Student.jsx";
import Click from "./Click.jsx";
import Change from "./Change.jsx";
import Submit from "./Submit.jsx";
import Ternary from "./Ternary.jsx";
import Routing from "./Routing.jsx";
function App(){
  return(
    <>
    <Header />
    <Footer />
    <Food />
    <State />
    <Effect/>
    <Timer/>
    <Student name="john Doe" age={20} isStudent={true}/>
    <Student name="john Doe" age={20} isStudent={false}/>
    <Click/>
    <Change/>
    <Submit/>
    <Ternary/>
    <Routing/>
    </>
  );
}
export default App;