// Khởi tạo database và seed dữ liệu mẫu
db = db.getSiblingDB("staff_attendance");

db.createCollection("staffs");

db.staffs.insertMany([
  {
    name: "Nguyen Van A",
    department: "Engineering",
    status: "Present",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Tran Thi B",
    department: "Marketing",
    status: "Absent",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]);

print("✅ Database initialized with seed data!");
