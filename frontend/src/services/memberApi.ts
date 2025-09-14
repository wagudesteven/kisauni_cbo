import axios from "axios";

export const createMember = async (formData: FormData) => {
  return axios.post("/api/members/", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};


