import "./App.css";
// import Welcome from "./components/Dashboard/welcome";
import Footer from "./components/Dashboard/footer";
// import Main from "./components/Dashboard/main";
import Header from "./components/homepage/header";
import Main from "./components/homepage/main";
import Course from "./components/course management/course management";
import Lesson from "./components/Lesson/Lesson";
function App() {
  return (
    <div>
      <Header />
      <Lesson />
      {/* <Course /> */}
      <Main />
      <Footer />
    </div>
  );
}

export default App;
