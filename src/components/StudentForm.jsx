import { useEffect, useState } from 'react';
import InputField from './InputField';
import Button from './Button';

const initialFormState = {
  studentName: '',
  usn: '',
  email: '',
  phone: '',
  branch: 'CSE',
  semester: '1',
  gender: 'Male',
  dob: '',
  address: '',
};

const branchOptions = [
  { value: 'CSE', label: 'Computer Science' },
  { value: 'ECE', label: 'Electronics' },
  { value: 'ME', label: 'Mechanical' },
  { value: 'Civil', label: 'Civil' },
];

const semesterOptions = [
  { value: '1', label: 'Semester 1' },
  { value: '2', label: 'Semester 2' },
  { value: '3', label: 'Semester 3' },
  { value: '4', label: 'Semester 4' },
  { value: '5', label: 'Semester 5' },
  { value: '6', label: 'Semester 6' },
  { value: '7', label: 'Semester 7' },
  { value: '8', label: 'Semester 8' },
];

const genderOptions = [
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
  { value: 'Other', label: 'Other' },
];

function StudentForm() {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  const fetchStudents = async () => {
    try {
      const response = await fetch('/api/students');
      if (!response.ok) {
        throw new Error('Unable to load students from the server');
      }

      const data = await response.json();
      setStudents(data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student name is required.';
    }

    if (!formData.usn.trim()) {
      newErrors.usn = 'USN is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be exactly 10 digits.';
    }

    if (!formData.branch) {
      newErrors.branch = 'Please select a branch.';
    }

    if (!formData.semester) {
      newErrors.semester = 'Please select a semester.';
    }

    if (!formData.gender) {
      newErrors.gender = 'Please select gender.';
    }

    if (!formData.dob) {
      newErrors.dob = 'Date of birth is required.';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    try {
      const method = editingId ? 'PUT' : 'POST';
      const url = editingId ? `/api/students/${editingId}` : '/api/students';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to save student');
      }

      if (editingId) {
        setStudents((prev) => prev.map((student) => (student._id === editingId ? data : student)));
      } else {
        setStudents((prev) => [data, ...prev]);
      }

      setFormData(initialFormState);
      setEditingId(null);
      setMessage(editingId ? 'Student updated successfully.' : 'Student registered successfully.');
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleEdit = (student) => {
    const { _id, createdAt, updatedAt, __v, ...rest } = student;
    setFormData(rest);
    setEditingId(_id);
    setMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`/api/students/${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to delete student');
      }

      setStudents((prev) => prev.filter((student) => student._id !== id));
      if (editingId === id) {
        setEditingId(null);
        setFormData(initialFormState);
      }
      setMessage('Student deleted successfully.');
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setErrors({});
    setEditingId(null);
    setMessage('');
  };

  return (
    <div className="form-layout">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Student Details' : 'Register a New Student'}</h2>

        <InputField
          label="Student Name"
          name="studentName"
          value={formData.studentName}
          onChange={handleChange}
          placeholder="Enter full name"
          required
          error={errors.studentName}
        />

        <InputField
          label="USN"
          name="usn"
          value={formData.usn}
          onChange={handleChange}
          placeholder="e.g. 1AB21CS001"
          required
          error={errors.usn}
        />

        <InputField
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email"
          required
          error={errors.email}
        />

        <InputField
          label="Phone Number"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="10-digit number"
          required
          error={errors.phone}
        />

        <InputField
          label="Branch"
          name="branch"
          type="select"
          value={formData.branch}
          onChange={handleChange}
          options={branchOptions}
          required
          error={errors.branch}
        />

        <InputField
          label="Semester"
          name="semester"
          type="select"
          value={formData.semester}
          onChange={handleChange}
          options={semesterOptions}
          required
          error={errors.semester}
        />

        <InputField
          label="Gender"
          name="gender"
          type="radio"
          value={formData.gender}
          onChange={handleChange}
          options={genderOptions}
          required
          error={errors.gender}
        />

        <InputField
          label="Date of Birth"
          name="dob"
          type="date"
          value={formData.dob}
          onChange={handleChange}
          required
          error={errors.dob}
        />

        <InputField
          label="Address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Enter full address"
          textarea
          required
          error={errors.address}
        />

        <div className="button-row">
          <Button label={editingId ? 'Update Student' : 'Register Student'} type="submit" />
          <Button label="Reset" variant="secondary" onClick={handleReset} />
        </div>
      </form>

      <section className="table-card">
        <h2>Registered Students</h2>
        {message && <p className="empty-state">{message}</p>}
        {students.length === 0 ? (
          <p className="empty-state">No students registered yet.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>USN</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Branch</th>
                  <th>Semester</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student._id}>
                    <td>{student.studentName}</td>
                    <td>{student.usn}</td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                    <td>{student.branch}</td>
                    <td>{student.semester}</td>
                    <td>
                      <div className="action-row">
                        <button className="link-btn" onClick={() => handleEdit(student)}>
                          Edit
                        </button>
                        <button className="link-btn danger" onClick={() => handleDelete(student._id)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default StudentForm;
