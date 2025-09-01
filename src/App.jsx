
import { BrowserRouter,Route,Routes } from "react-router";
import Home from "./components/Home";
import Restauant from "./components/Restaurant";

const App = () => {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/restaurant" element={<Restauant/>}></Route>
      </Routes>
    </BrowserRouter>
   
    </>
  );
};

export default App;
