import React from "react";

function StaffList({ staffs, onEdit, onDelete, loading }) {
  if (loading) {
    return (
      <div className="list-card">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="list-card">
      <h2 className="list-title">👥 Staff List ({staffs.length})</h2>
      {staffs.length === 0 ? (
        <p className="empty-message">No staff found. Add your first employee!</p>
      ) : (
        <div className="table-wrapper">
          <table className="staff-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Department</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {staffs.map((staff, index) => (
                <tr key={staff._id}>
                  <td>{index + 1}</td>
                  <td className="staff-name">{staff.name}</td>
                  <td>{staff.department}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        staff.status === "Present" ? "status-present" : "status-absent"
                      }`}
                    >
                      {staff.status === "Present" ? "✅" : "❌"} {staff.status}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <button
                      className="btn btn-edit"
                      onClick={() => onEdit(staff)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-delete"
                      onClick={() => onDelete(staff._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StaffList;
