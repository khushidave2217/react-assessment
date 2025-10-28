import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchRegistrations } from "./redux/registrationSlice";
import RegistrationForm from "./components/RegistrationForm";
import RegistrationList from "./components/RegistrationList";
import AttendanceSummary from "./components/AttendanceSummary";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchRegistrations());
  }, [dispatch]);

  return (
    <div className="App" style={{ padding: "20px" }}>
      <h1>Conference Registration</h1>
      <RegistrationForm />
      <AttendanceSummary />
      <RegistrationList />
    </div>
  );
}

export default App;
