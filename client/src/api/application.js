import axios from "axios";

export const submitApplication = async ({ jobId, token, formData }) => {
  try {
    const response = await axios.post(
      `http://localhost:3000/api/v1/applications/${jobId}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return response.data;
  } catch (error) {
    console.log("Error submitting the form data", error);
    throw error;
  }
};
