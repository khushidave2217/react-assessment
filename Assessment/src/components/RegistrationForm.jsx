import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createRegistration } from "../redux/registrationSlice";

const RegistrationForm = () => {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [session, setSession] = useState("");
  const [type, setType] = useState("Online");
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");

  const [errors, setErrors] = useState({});

  // Validation function
  const validate = () => {
    const newErrors = {};
    if (name.trim().length < 3) newErrors.name = "Name must be ≥ 3 chars";
    if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = "Invalid Email";
    if (!/^\d{10}$/.test(phone)) newErrors.phone = "Phone must be 10 digits";
    if (!session) newErrors.session = "Please select a session";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const registration = { name, email, phone, session, type, tags };
    dispatch(createRegistration(registration));

    // Reset form
    setName("");
     setEmail(""); 
     setPhone("");
      setSession("");
       setType("Online");
        setTags([]); 
        setTagInput("");
  };

  // Handle adding tag
  const handleAddTag = (e) => {
    e.preventDefault();
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  // Handle removing tag
  const handleRemoveTag = (tag) => {
    setTags(tags.filter(t => t !== tag));
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
      <div>
        <label>Full Name:</label><br />
        <input value={name} onChange={e => setName(e.target.value)} />
        {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}
      </div>

      <div>
        <label>Email:</label><br />
        <input value={email} onChange={e => setEmail(e.target.value)} />
        {errors.email && <div style={{ color: "red" }}>{errors.email}</div>}
      </div>

      <div>
        <label>Phone:</label><br />
        <input value={phone} onChange={e => setPhone(e.target.value)} />
        {errors.phone && <div style={{ color: "red" }}>{errors.phone}</div>}
      </div>

      <div>
        <label>Session:</label><br />
        <select value={session} onChange={e => setSession(e.target.value)}>
          <option value="">Select Session</option>
          <option value="React Basics">React Basics</option>
          <option value="Redux Advanced">Redux Advanced</option>
          <option value="Fullstack Development">Fullstack Development</option>
        </select>
        {errors.session && <div style={{ color: "red" }}>{errors.session}</div>}
      </div>

      <div>
        <label>Attendance Type:</label><br />
        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
        </select>
      </div>

      <div>
        <label>Tags / Interests:</label><br />
        <input
          value={tagInput}
          onChange={e => setTagInput(e.target.value)}
          placeholder="Add tag and press Enter"
          onKeyDown={(e) => e.key === "Enter" && handleAddTag(e)}
        />
        <div style={{ marginTop: "5px" }}>
          {tags.map(tag => (
            <span
              key={tag} style={{ padding: "2px 6px", margin: "2px", background: "#ddd", borderRadius: "4px", cursor: "pointer" }}onClick={() => handleRemoveTag(tag)}  >
              {tag} &times;
            </span>
          ))}
        </div>
      </div>

      <button type="submit" style={{ marginTop: "10px" }}>Register</button>
    </form>
  );
};

export default RegistrationForm;
