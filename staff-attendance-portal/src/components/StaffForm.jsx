import React, { useState, useEffect } from "react";

function StaffForm({ onSubmit, editingStaff, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    department: "",
    status: "Present",
  });

  // Khi editingStaff thay đổi, cập nhật form
  useEffect(() => {
    if (editingStaff) {
      setFormData({
        name: editingStaff.name,
        department: editingStaff.department,
        status: editingStaff.status,
      });
    } else {
      setFormData({ name: "", department: "", status: "Present" });
    }
  }, [editingStaff]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.department.trim()) return;
    onSubmit(formData);
    if (!editingStaff) {
      setFormData({ name: "", department: "", status: "Present" });
    }
  };

  return (
    <div className="form-card">
      <h2 className="form-title">
        {editingStaff ? "✏️ Edit Staff" : "➕ Add New Staff"}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter full name..."
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="department">Department</label>
          <input
            type="text"
            id="department"
            name="department"
            placeholder="Enter department..."
            value={formData.department}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Present">✅ Present</option>
            <option value="Absent">❌ Absent</option>
          </select>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingStaff ? "Update" : "Add Staff"}
          </button>
          {editingStaff && (
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default StaffForm;
