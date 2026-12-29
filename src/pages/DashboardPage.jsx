import { Link } from "react-router-dom";
import { useRecords } from "../features/records/hooks/useRecords";

const DashboardPage = () => {
  const { data, isLoading, isError } = useRecords({
    page: 1,
    limit: 100,
    sortBy: "createdAt",
    order: "desc",
  });

  const records = data?.records || [];
  const totalRecords = data?.pagination?.total || 0;

  const activeRecords = records.filter(
    (record) => record.status === "active"
  ).length;

  const inactiveRecords = records.filter(
    (record) => record.status === "inactive"
  ).length;

  const stats = [
    {
      title: "Total Records",
      value: totalRecords,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Active Records",
      value: activeRecords,
      color: "bg-green-50 text-green-700",
    },
    {
      title: "Inactive Records",
      value: inactiveRecords,
      color: "bg-gray-100 text-gray-700",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Overview of your application records.
          </p>
        </div>

        <Link
          to="/records"
          className="w-fit rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Manage Records
        </Link>
      </div>

      {isError && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
          Unable to load dashboard information.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-gray-200 bg-white p-5"
          >
            <p className="text-sm font-medium text-gray-500">
              {stat.title}
            </p>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {isLoading ? "..." : stat.value}
            </p>

            <span
              className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${stat.color}`}
            >
              Records overview
            </span>
          </div>
        ))}
      </div>

      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Records
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Latest records added to the application.
            </p>
          </div>

          <Link
            to="/records"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            View all
          </Link>
        </div>

        {isLoading && (
          <p className="py-8 text-center text-gray-500">
            Loading records...
          </p>
        )}

        {!isLoading && !isError && records.length === 0 && (
          <p className="py-8 text-center text-gray-500">
            No records available.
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
                    Status
                  </th>
                  <th className="px-4 py-3 font-semibold">
                    Created
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {records.slice(0, 5).map((record) => (
                  <tr key={record._id}>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {record.title}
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

                    <td className="px-4 py-3 text-gray-500">
                      {new Date(record.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default DashboardPage;