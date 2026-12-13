import { BrowserRouter, Route, Routes } from "react-router";
import AppLayout from "./layouts/AppLayout";
import HomePage from "./pages/HomePage";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import NotFound from "./pages/NotFound";
import CharactersPage from "./pages/CharactersPage";
import SingleCharacterPage from "./pages/SingleCharacterPage";
import NewCharacter from "./pages/NewCharacter";
import UpdateCharacterPage from "./pages/UpdateCharacterPage";
import LoginPage from "./pages/LoginPage";

function App() {
  return (
    <>
      {/* <AppLayout /> */}

      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route
              path="/"
              element={<HomePage />}
            />

            <Route
              path="/characters"
              element={<CharactersPage />}
            />

            <Route
              path="/characters/:id"
              element={<SingleCharacterPage />}
            />

            <Route
              path="/new-character"
              element={<NewCharacter />}
            />
            <Route
              path="/characters/:id/update"
              element={<UpdateCharacterPage />}
            />
            <Route
              path="/contact"
              element={<ContactPage />}
            />

            <Route
              path="/about"
              element={<AboutPage />}
            />
          </Route>
          <Route
            path="/login"
            element={<LoginPage />}
          />

          <Route
            path="*"
            element={<NotFound />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
