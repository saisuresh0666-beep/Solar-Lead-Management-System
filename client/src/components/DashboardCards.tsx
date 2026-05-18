type Props = {
  total: number;
};

function DashboardCards({ total }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
      <div className="bg-white shadow p-6 rounded">
        <h2 className="text-gray-500">Total Leads</h2>

        <p className="text-3xl font-bold mt-2">
          {total}
        </p>
      </div>
    </div>
  );
}

export default DashboardCards;