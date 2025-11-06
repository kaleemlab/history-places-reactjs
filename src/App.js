import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store/store";
import PlacesList from "./components/PlacesList";
import PlaceDetails from "./components/PlaceDetails";
import Navbar from "./components/Navbar";
import "./styles/index.css";

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<PlacesList />} />
            <Route path="/place/:id" element={<PlaceDetails />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
