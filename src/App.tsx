/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Welcome from "./pages/Welcome";
import Consent from "./pages/Consent";
import Survey from "./pages/Survey";
import Review from "./pages/Review";
import Completion from "./pages/Completion";
import NotFound from "./pages/NotFound";
import SurveyLayout from "./components/layout/SurveyLayout";

export default function App() {
  return (
    <Router>
      <SurveyLayout>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/consent" element={<Consent />} />
          <Route path="/survey" element={<Survey />} />
          <Route path="/review" element={<Review />} />
          <Route path="/completion" element={<Completion />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </SurveyLayout>
    </Router>
  );
}
