import { BrowserRouter, Routes, Route } from "react-router-dom";
import CreatePlacementForm from "./components/createplacementform";
import Login from "./components/Login";
import PlacementListPage from "./components/PlacementListPage";
import Layout from "./components/Layout";  

function App() {
  console.log("App loaded CreatePlacementForm from:", CreatePlacementForm);

  return (
    <BrowserRouter>
      <Routes>

        {/* Login page */}
        <Route path="/" element={<Login />} />

        {/* Create Placement Page with Sidebar + Navbar */}
        <Route
          path="/home"
          element={
            <Layout>
              <CreatePlacementForm />
            </Layout>
          }
        />

        {/* Placement List Page with Sidebar + Navbar */}
        <Route
          path="/placements"
          element={
            <Layout>
              <PlacementListPage />
            </Layout>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
