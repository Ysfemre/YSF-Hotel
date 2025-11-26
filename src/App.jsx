import { Route, Routes } from "react-router-dom";
import Home from "../src/pages/Home";
import RoomDetail from "./pages/RoomDetail";
import Thanks from "./pages/Thanks";
import { useLocation } from "react-router-dom";
import LoadingScreen from "./components/LoadingScreen";
import { useEffect, useState } from "react";

function App() {
  const [Loading, setLoading] = useState(false);
  const Location = useLocation();

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, [Location.pathname]);
  return (
    <>
      {Loading && <LoadingScreen />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/room/:id" element={<RoomDetail />} />
        <Route path="/thanks" element={<Thanks></Thanks>}></Route>
      </Routes>
    </>
  );
}

export default App;
