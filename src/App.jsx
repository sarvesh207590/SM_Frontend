import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

const API_BASE_URL = 'http://localhost:5000';

function App() {
  const [students, setStudents] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    overall_marks: '',
    age: ''
  });

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/students`);
      setStudents(response.data);
    } catch (error) {
      toast.error('Failed to fetch students');
      console.error('Error fetching students:', error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Add new student
  const handleAddStudent = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${API_BASE_URL}/students`, formData);
      toast.success('Student added successfully!');
      setShowAddModal(false);
      resetForm();
      fetchStudents();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add student');
    }
  };

  // Edit student
  const handleEditStudent = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`${API_BASE_URL}/students/${currentStudent.student_id}`, formData);
      toast.success('Student updated successfully!');
      setShowEditModal(false);
      resetForm();
      fetchStudents();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update student');
    }
  };

  // Delete student
  const handleDeleteStudent = async () => {
    try {
      await axios.delete(`${API_BASE_URL}/students/${currentStudent.student_id}`);
      toast.success('Student deleted successfully!');
      setShowDeleteModal(false);
      setCurrentStudent(null);
      fetchStudents();
    } catch (error) {
      toast.error('Failed to delete student');
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      overall_marks: '',
      age: ''
    });
    setCurrentStudent(null);
  };

  // Open edit modal
  const openEditModal = (student) => {
    setCurrentStudent(student);
    setFormData({
      name: student.name,
      email: student.email,
      overall_marks: student.overall_marks.toString(),
      age: student.age.toString()
    });
    setShowEditModal(true);
  };

  // Open delete modal
  const openDeleteModal = (student) => {
    setCurrentStudent(student);
    setShowDeleteModal(true);
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>Student Management System</h1>
          <button
            className="btn btn-primary"
            onClick={() => setShowAddModal(true)}
          >
            Add New Student
          </button>
        </header>

        <div className="table-container">
          <table className="students-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Overall Marks</th>
                <th>Percentage</th>
                <th>Age</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="7" className="no-data">No students found</td>
                </tr>
              ) : (
                students.map(student => (
                  <tr key={student.student_id}>
                    <td>{student.student_id}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.overall_marks}</td>
                    <td>{student.percentage}%</td>
                    <td>{student.age}</td>
                    <td className="actions">
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => openEditModal(student)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => openDeleteModal(student)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Add Student Modal */}
        {showAddModal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2>Add New Student</h2>
                <button
                  className="close-btn"
                  onClick={() => {
                    setShowAddModal(false);
                    resetForm();
                  }}
                >
                  ×
                </button>
              </div>
              <form onSubmit={handleAddStudent}>
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Overall Marks (0-500)</label>
                  <input
                    type="number"
                    name="overall_marks"
                    value={formData.overall_marks}
                    onChange={handleInputChange}
                    min="0"
                    max="500"
                  />
                </div>

                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    min="1"
                  />
                </div>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setShowAddModal(false);
                      resetForm();
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    Add Student
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Student Modal */}
        {showEditModal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2>Edit Student</h2>
                <button
                  className="close-btn"
                  onClick={() => {
                    setShowEditModal(false);
                    resetForm();
                  }}
                >
                  ×
                </button>
              </div>
              <form onSubmit={handleEditStudent}>
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Overall Marks (0-500)</label>
                  <input
                    type="number"
                    name="overall_marks"
                    value={formData.overall_marks}
                    onChange={handleInputChange}
                    min="0"
                    max="500"
                  />
                </div>

                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    min="1"
                  />
                </div>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setShowEditModal(false);
                      resetForm();
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    Update Student
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="modal-overlay">
            <div className="modal modal-small">
              <div className="modal-header">
                <h2>Confirm Delete</h2>
                <button
                  className="close-btn"
                  onClick={() => {
                    setShowDeleteModal(false);
                    setCurrentStudent(null);
                  }}
                >
                  ×
                </button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete <strong>{currentStudent?.name}</strong>?</p>
                <p>This action cannot be undone.</p>
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setShowDeleteModal(false);
                    setCurrentStudent(null);
                  }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleDeleteStudent}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default App;