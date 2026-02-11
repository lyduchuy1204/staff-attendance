import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import StaffList from "./components/StaffList";
import StaffForm from "./components/StaffForm";
import { getStaffs, createStaff, updateStaff, deleteStaff } from "./services/api";
import "./App.css";

function App() {
  const [staffs, setStaffs] = useState([]);
  const [editingStaff, setEditingStaff] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Lấy danh sách nhân viên khi component mount
  const fetchStaffs = async () => {
    try {
      setLoading(true);
      const data = await getStaffs();
      setStaffs(data);
      setError(null);
    } catch (err) {
      setError("Cannot connect to server. Make sure backend is running on port 4000.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaffs();
  }, []);

  // Thêm hoặc cập nhật nhân viên
  const handleSubmit = async (formData) => {
    try {
      if (editingStaff) {
        await updateStaff(editingStaff._id, formData);
        setEditingStaff(null);
      } else {
        await createStaff(formData);
      }
      fetchStaffs();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  // Xóa nhân viên
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this staff?")) return;
    try {
      await deleteStaff(id);
      fetchStaffs();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  // Chọn nhân viên để sửa
  const handleEdit = (staff) => {
    setEditingStaff(staff);
  };

  // Hủy sửa
  const handleCancel = () => {
    setEditingStaff(null);
  };

  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        {error && <div className="error-banner">{error}</div>}
        <div className="content-grid">
          <StaffForm
            onSubmit={handleSubmit}
            editingStaff={editingStaff}
            onCancel={handleCancel}
          />
          <StaffList
            staffs={staffs}
            onEdit={handleEdit}
            onDelete={handleDelete}
            loading={loading}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
