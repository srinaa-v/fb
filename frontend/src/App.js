import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';

const API = "http://localhost:4000/courses";

function App() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", email: "" });

  // Load all students
  async function load() {
    try {
      const res = await axios.get(API);
      setPeople(res.data);
    } catch (err) {
      console.error("Error loading students:", err);
    }
  }

  useEffect(() => { load(); }, []);

  // CREATE student
  async function addPerson(e) {
    e.preventDefault();
    if (!form.name || !form.email) return alert("Enter Name & Email");
    try {
      const res = await axios.post(API, {
        name: form.name,
        email: form.email
      });
      setPeople([...people, res.data]);
      setForm({ name: "", email: "" });
    } catch (err) {
      alert("Error adding student: " + err.message);
    }
  }

  // Start edit mode
  function startEdit(p) {
    setEditId(p._id);
    setEditForm({ name: p.name, email: p.email });
  }

  function cancelEdit() {
    setEditId(null);
  }

  // SAVE updated student
  async function saveEdit(id) {
    if (!editForm.name || !editForm.email) return alert("Enter Name & Email");
    try {
      const res = await axios.put(`${API}/${id}`, {
        name: editForm.name,
        email: editForm.email
      });
      setPeople(people.map(p => (p._id === id ? res.data : p)));
      setEditId(null);
    } catch (err) {
      alert("Error updating student: " + err.message);
    }
  }

  // DELETE student
  async function deletePerson(id) {
    try {
      await axios.delete(`${API}/${id}`);
      setPeople(people.filter(p => p._id !== id));
      alert("Student deleted successfully");
    } catch (err) {
      alert("Error deleting student: " + err.message);
    }
  }

  return (
    <div className='container mt-5'>
      <div className='row justify-content-center'>
        <div className='col-md-6'>
          <h2 className='text-center mb-4'>BIT Students - Add Student</h2>
          <hr />
          <form onSubmit={addPerson}>
            <input type='text' className='form-control mb-3'
              placeholder='Enter Name'
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required />
            <input type='email' className='form-control mb-3'
              placeholder='Enter Email'
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required />
            <button className='btn btn-primary w-100'>Create</button>
          </form>
        </div>
      </div>

      <div className='row mt-5'>
        <div className='col'>
          <h3 className='mb-3'>Students List</h3>
          {people.length === 0 ? (
            <p>No Students Found</p>
          ) : (
            <table className='table table-bordered table-striped'>
              <thead className='table-dark'>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th style={{ width: "200px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {people.map(p => (
                  <tr key={p._id}>
                    {editId === p._id ? (
                      <>
                        <td>
                          <input className='form-control'
                            value={editForm.name}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
                        </td>
                        <td>
                          <input className='form-control'
                            value={editForm.email}
                            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
                        </td>
                        <td>
                          <button className='btn btn-success me-2' onClick={() => saveEdit(p._id)}>Save</button>
                          <button className='btn btn-secondary' onClick={cancelEdit}>Cancel</button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{p.name}</td>
                        <td>{p.email}</td>
                        <td>
                          <button className='btn btn-primary me-2' onClick={() => startEdit(p)}>Edit</button>
                          <button className='btn btn-dark' onClick={() => deletePerson(p._id)}>Delete</button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;