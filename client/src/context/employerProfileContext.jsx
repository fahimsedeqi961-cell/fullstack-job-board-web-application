import { createContext, useState } from "react";
import {
  createEmployerProfile,
  getEmployerProfile,
  updateEmpProfile,
  deleteEmpProfile,
} from "../api/employerProfile";

// Employer Profile context.
// eslint-disable-next-line react-refresh/only-export-components
export const EmployerProContext = createContext();

// Context provider
export const EmployerProProvider = ({ children }) => {
  const [profile, setProfile] = useState(null);

  const getEmpProfile = async ({ token }) => {
    try {
      const data = await getEmployerProfile({ token });
      setProfile(data.profile);
    } catch (error) {
      console.log("Error getting employer profile", error);
      throw error;
    }
  };

  const createProfile = async ({ formData, token }) => {
    try {
      const data = await createEmployerProfile({ formData, token });
      return data;
    } catch (error) {
      console.log("Error creating profile");
      throw error;
    }
  };

  // Update employer profile
  const updateProfile = async ({ formData, token, profileId }) => {
    try {
      const data = await updateEmpProfile({ formData, token, profileId });
      setProfile(data.profile);
      return data;
    } catch (error) {
      console.log("Error updating employer profile", error.message);
      throw error;
    }
  };

  // Delete Employer profile
  const deleteProfile = async ({ token, profileId }) => {
    try {
      await deleteEmpProfile(token, profileId);

      setProfile(null);
    } catch (error) {
      console.log("Error deleting profile", error);
      throw error;
    }
  };

  return (
    <EmployerProContext.Provider
      value={{
        profile,
        getEmpProfile,
        createProfile,
        updateProfile,
        deleteProfile,
      }}
    >
      {children}
    </EmployerProContext.Provider>
  );
};
