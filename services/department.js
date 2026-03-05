// services/department.js
import createAxiosInstance from "~/plugins/axios";

export const getDepartments = async (companyId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const getDepartmentResponse = await axios.get(
      `${apiUrl}/get-departments/${companyId}`
    );
    console.log(
      "res dept: ",
      getDepartmentResponse.data.departments,
      companyId
    );
    return getDepartmentResponse.data.departments.reverse();
  } catch (error) {
    console.error("Error fetching all departments:", error);
    return [];
  }
};

export const addNewDepartment = async (companyId, newDepartment) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const createDepartmentResponse = await axios.post(
      `${apiUrl}/create-department/${companyId}`,
      { department: newDepartment }
    );
    if (createDepartmentResponse?.data?.success) {
      console.log("Department created:", createDepartmentResponse.data);
      return await getDepartments(companyId);
    }
  } catch (error) {
    console.error("Error creating new department:", error);
  }
};

export const deleteDepartment = async (department, companyId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const deleteDepartmentResponse = await axios.delete(
      `${apiUrl}/delete-department/${companyId}`,
      {
        data: {
          department: department,
        },
      }
    );
    if (deleteDepartmentResponse?.data?.success) {
      return deleteDepartmentResponse?.data.company.departments.reverse();
    }
  } catch (error) {
    console.error("Error deleting department:", error);
    return [];
  }
};
