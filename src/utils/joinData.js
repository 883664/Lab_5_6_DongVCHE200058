// src/utils/joinData.js
// Hàm gộp (join) dữ liệu quan hệ giống thao tác JOIN trong SQL,
// vì json-server không tự hỗ trợ join sâu như vậy.

/**
 * Ghép employees + departments + projects + workons thành một mảng
 * đối tượng "phẳng", đã sẵn sàng để hiển thị lên bảng.
 */
export function buildEmployeeViewModels(employees, departments, projects, workons) {
  return employees.map((emp) => {
    // 1. Tìm phòng ban tương ứng qua depId
    const department = departments.find(
      (d) => String(d.id) === String(emp.depId)
    );

    // 2. Tìm tất cả các dòng workon của nhân viên này
    const empWorkons = workons.filter(
      (w) => String(w.empId) === String(emp.id)
    );

    // 3. Với mỗi workon, ghép thêm tên dự án
    const projectDetails = empWorkons.map((w) => {
      const project = projects.find((p) => String(p.id) === String(w.proId));
      return {
        proId: w.proId,
        proName: project ? project.proName : "Không xác định",
        workHours: w.workHours,
      };
    });

    // 4. Format chuỗi thống kê dự án theo đúng yêu cầu Function 4:
    // "Website Development (30 hours); Accounting Software (20 hours)"
    // hoặc "Has not participated" nếu chưa tham gia dự án nào.
    const projectsSummary =
      projectDetails.length === 0
        ? "Has not participated"
        : projectDetails
            .map((p) => `${p.proName} (${p.workHours} hours)`)
            .join("; ");

    return {
      id: emp.id,
      firstName: emp.empName.firstName,
      lastName: emp.empName.lastName,
      fullName: `${emp.empName.lastName} ${emp.empName.firstName}`,
      salary: emp.empSalary,
      gender: emp.empGender,
      birthdate: emp.empBirthdate,
      depId: emp.depId,
      departmentName: department ? department.depName : "N/A",
      dependentsCount: emp.dependents ? emp.dependents.length : 0,
      projects: projectDetails,
      projectsSummary,
    };
  });
}
