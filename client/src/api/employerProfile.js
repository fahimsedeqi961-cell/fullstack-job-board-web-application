import axios from "axios";

// Get employer profile
export const getEmployerProfile = async ({ token }) => {
  try {
    const response = await axios.get("http://localhost:3000/api/v1/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.log("Error getting employer profile", error);
    throw error;
  }
};

// Create new Employer profile
export const createEmployerProfile = async ({ formData, token }) => {
  try {
    const response = await axios.post(
      "http://localhost:3000/api/v1/profile",
      formData,
      {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response.data;
  } catch (error) {
    console.log("Error creating profile", error);
    throw error;
  }
};

// Update  Employer profile
export const updateEmpProfile = async ({ formData, token, profileId }) => {
  try {
    const response = await axios.patch(
      `http://localhost:3000/api/v1/profile/${profileId}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      },
    );
    return response.data;
  } catch (error) {
    console.log("Error updatting profile", error);
    throw error;
  }
};

// Delete existing  Employer profile
export const deleteEmpProfile = async (token, profileId) => {
  try {
    const response = await axios.delete(
      `http://localhost:3000/api/v1/profile/${profileId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      },
    );
    return response.data;
  } catch (error) {
    console.log("Error deleting profile", error);
    throw error;
  }
};
