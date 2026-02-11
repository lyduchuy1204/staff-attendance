const API_BASE = import.meta.env.VITE_API_URL || "/api";
const API_URL = `${API_BASE}/staffs`;

// Lấy danh sách nhân viên
export const getStaffs = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch staffs");
  return res.json();
};

// Tạo nhân viên mới
export const createStaff = async (data) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create staff");
  return res.json();
};

// Cập nhật nhân viên
export const updateStaff = async (id, data) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update staff");
  return res.json();
};

// Xóa nhân viên
export const deleteStaff = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete staff");
  return res.json();
};
