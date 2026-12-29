import api from "../../../lib/api";

const getAll = async (params) => {
  const response = await api.get("/records", { params });

  return {
    records: response.data.data,
    pagination: response.data.meta,
  };
};

const create = async (recordData) => {
  const response = await api.post("/records", recordData);
  return response.data.data;
};

const update = async (id, recordData) => {
  const response = await api.put(`/records/${id}`, recordData);
  return response.data.data;
};

const remove = async (id) => {
  const response = await api.delete(`/records/${id}`);
  return response.data;
};

const recordsService = {
  getAll,
  create,
  update,
  remove,
};

export default recordsService;