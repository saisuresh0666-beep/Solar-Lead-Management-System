import API from "../services/api";

type Props = {
  leads: any[];
  fetchLeads: () => void;
};

function LeadTable({
  leads,
  fetchLeads,
}: Props) {

  // DELETE LEAD
  const deleteLead = async (id: number) => {
    try {
      await API.delete(`/leads/${id}`);

      fetchLeads();
    } catch (error) {
      console.log(error);
    }
  };

  // UPDATE STATUS
  const updateStatus = async (
    id: number,
    status: string
  ) => {
    try {
      await API.put(`/leads/${id}`, {
        status,
      });

      fetchLeads();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow mt-6 overflow-auto">

      <h2 className="text-2xl font-bold mb-4">
        Leads
      </h2>

      <table className="w-full border">

        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 border">Name</th>
            <th className="p-3 border">Phone</th>
            <th className="p-3 border">Email</th>
            <th className="p-3 border">City</th>
            <th className="p-3 border">Status</th>
            <th className="p-3 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead: any) => (
            <tr key={lead.id}>

              <td className="p-3 border">
                {lead.full_name}
              </td>

              <td className="p-3 border">
                {lead.phone}
              </td>

              <td className="p-3 border">
                {lead.email}
              </td>

              <td className="p-3 border">
                {lead.city}
              </td>

              <td className="p-3 border">
                <select
                  value={lead.status}
                  onChange={(e) =>
                    updateStatus(
                      lead.id,
                      e.target.value
                    )
                  }
                  className="border p-2 rounded"
                >
                  <option>New Lead</option>
                  <option>Contacted</option>
                  <option>Site Visit Scheduled</option>
                  <option>Proposal Sent</option>
                  <option>Won</option>
                  <option>Lost</option>
                </select>
              </td>

              <td className="p-3 border">
                <button
                  onClick={() =>
                    deleteLead(lead.id)
                  }
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default LeadTable;