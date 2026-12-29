import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  useRecords,
  useCreateRecord,
  useUpdateRecord,
  useDeleteRecord,
} from "../hooks/useRecords";

import { useAuth } from "../../auth/context/AuthContext";
import { recordSchema } from "../../../utils/validationSchemas";

const initialForm = {
  title: "",
  description: "",
  status: "active",
};

const RecordsPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("desc");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(recordSchema),
    defaultValues: initialForm,
  });

  const params = {
    page,
    limit: 10,
    search,
    sortBy,
    order,
  };

  const {
    data,
    isLoading,
    isError,
    error: fetchError,
  } = useRecords(params);

  const createMutation = useCreateRecord();
  const updateMutation = useUpdateRecord();
  const deleteMutation = useDeleteRecord();

  const records = data?.records || [];
  const pagination = data?.pagination;

  const isSaving =
    createMutation.isPending || updateMutation.isPending;

  const resetForm = () => {
    reset(initialForm);
    setEditingId(null);
    setError("");
  };

  const onSubmit = async (formData) => {
    setError("");

    try {
      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        status: formData.status,
      };

      if (editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          data: payload,
        });
      } else {
        await createMutation.mutateAsync(payload);
      }

      resetForm();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save record."
      );
    }
  };

  const handleEdit = (record) => {
    setEditingId(record._id);

    reset({
      title: record.title,
      description: record.description || "",
      status: record.status,
    });

    setError("");
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this record?"
    );

    if (!confirmed) return;

    setError("");

    try {
      await deleteMutation.mutateAsync(id);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete record."
      );
    }
  };

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const handleSort = (event) => {
    const [field, direction] = event.target.value.split(":");

    setSortBy(field);
    setOrder(direction);
    setPage(1);
  };

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Records Management
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage and view application records.
        </p>
      </div>

      {isAdmin && (
        <section className="rounded-xl border border-gray-200 bg-white p-6">

          <h2 className="mb-5 text-lg font-semibold text-gray-900">
            {editingId ? "Edit Record" : "Create New Record"}
          </h2>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Title
              </label>

              <input
                type="text"
                {...register("title")}
                placeholder="Enter record title"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />

              {errors.title && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Description
              </label>

              <textarea
                rows={3}
                {...register("description")}
                placeholder="Enter description"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />

              {errors.description && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Status
              </label>

              <select
                {...register("status")}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>

              {errors.status && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.status.message}
                </p>
              )}
            </div>

            <div className="flex gap-3">

              <button
                type="submit"
                disabled={isSaving || isSubmitting}
                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSaving || isSubmitting
                  ? "Saving..."
                  : editingId
                    ? "Update Record"
                    : "Create Record"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
              )}

            </div>
          </form>
        </section>
      )}

      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <section className="rounded-xl border border-gray-200 bg-white p-6">

        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

          <h2 className="text-lg font-semibold text-gray-900">
            All Records
          </h2>

          <div className="flex flex-col gap-3 sm:flex-row">

            <input
              type="search"
              value={search}
              onChange={handleSearch}
              placeholder="Search records..."
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />

            <select
              value={`${sortBy}:${order}`}
              onChange={handleSort}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="createdAt:desc">
                Newest First
              </option>

              <option value="createdAt:asc">
                Oldest First
              </option>

              <option value="title:asc">
                Title A-Z
              </option>

              <option value="title:desc">
                Title Z-A
              </option>

              <option value="status:asc">
                Status A-Z
              </option>
            </select>

          </div>
        </div>

        {isLoading && (
          <p className="py-10 text-center text-gray-500">
            Loading records...
          </p>
        )}

        {isError && (
          <p className="py-10 text-center text-red-600">
            {fetchError?.response?.data?.message ||
              "Failed to load records. Please try again."}
          </p>
        )}

        {!isLoading && !isError && records.length === 0 && (
          <p className="py-10 text-center text-gray-500">
            No records found.
          </p>
        )}

        {!isLoading && !isError && records.length > 0 && (
          <div className="overflow-x-auto">

            <table className="w-full text-left text-sm">

              <thead className="border-b border-gray-200 bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">
                    Title
                  </th>

                  <th className="px-4 py-3 font-semibold">
                    Description
                  </th>

                  <th className="px-4 py-3 font-semibold">
                    Status
                  </th>

                  {isAdmin && (
                    <th className="px-4 py-3 font-semibold">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {records.map((record) => (
                  <tr
                    key={record._id}
                    className="hover:bg-gray-50"
                  >

                    <td className="px-4 py-3 font-medium text-gray-900">
                      {record.title}
                    </td>

                    <td className="max-w-xs truncate px-4 py-3 text-gray-600">
                      {record.description || "—"}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          record.status === "active"
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {record.status}
                      </span>
                    </td>

                    {isAdmin && (
                      <td className="px-4 py-3">

                        <div className="flex gap-3">

                          <button
                            type="button"
                            onClick={() => handleEdit(record)}
                            className="font-medium text-blue-600 hover:underline"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(record._id)}
                            disabled={deleteMutation.isPending}
                            className="font-medium text-red-600 hover:underline disabled:opacity-50"
                          >
                            Delete
                          </button>

                        </div>
                      </td>
                    )}

                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        )}

        {pagination && pagination.totalPages > 1 && (
          <div className="mt-5 flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-sm text-gray-500">
              Page {pagination.page} of {pagination.totalPages}
              {" · "}
              {pagination.total} records
            </p>

            <div className="flex gap-2">

              <button
                type="button"
                onClick={() => setPage((current) => current - 1)}
                disabled={page <= 1}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <button
                type="button"
                onClick={() => setPage((current) => current + 1)}
                disabled={page >= pagination.totalPages}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>

            </div>
          </div>
        )}

      </section>
    </div>
  );
};

export default RecordsPage;