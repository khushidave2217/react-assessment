import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteRegistrationAPI } from "../redux/registrationSlice";

const RegistrationList = () => {
  const { registrations } = useSelector(state => state.registrations);
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");
  const [sessionFilter, setSessionFilter] = useState("");
  const [page, setPage] = useState(1);

  const filtered = registrations
    .filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(r => (sessionFilter ? r.session === sessionFilter : true));

  const perPage = 5;
  const totalPages = Math.ceil(filtered.length / perPage);
  const pageData = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <h2>Registrations</h2>
      <input
        placeholder="Search by name"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
      <select value={sessionFilter} onChange={e => setSessionFilter(e.target.value)}>
        <option value="">All Sessions</option>
        <option value="React Basics">React Basics</option>
        <option value="Redux Advanced">Redux Advanced</option>
        <option value="Fullstack Development">Fullstack Development</option>
      </select>

      <table border="1" style={{ marginTop: "10px", width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Phone</th><th>Session</th><th>Type</th><th>Tags</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {pageData.map(r => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.email}</td>
              <td>{r.phone}</td>
              <td>{r.session}</td>
              <td>{r.type}</td>
              <td>{r.tags.join(", ")}</td>
              <td>
                <button onClick={() => dispatch(deleteRegistrationAPI(r.id))}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: "10px" }}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button key={i} onClick={() => setPage(i + 1)} style={{ marginRight: "5px" }}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RegistrationList;
