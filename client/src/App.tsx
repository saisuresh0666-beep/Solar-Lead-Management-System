import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import DashboardCards from "./components/DashboardCards";
import LeadForm from "./components/LeadForm";
import LeadTable from "./components/LeadTable";

import API from "./services/api";

function App() {
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);

  // FILTER STATES
  const [statusFilter, setStatusFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // FETCH LEADS
  const fetchLeads = async () => {
    try {
      const response = await API.get("/leads");

      setLeads(response.data);
      setFilteredLeads(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // FILTER FUNCTION
  useEffect(() => {
    let updatedLeads = [...leads];

    // STATUS FILTER
    if (statusFilter) {
      updatedLeads = updatedLeads.filter(
        (lead: any) => lead.status === statusFilter
      );
    }

    // CITY FILTER
    if (cityFilter) {
      updatedLeads = updatedLeads.filter(
        (lead: any) =>
          lead.city
            .toLowerCase()
            .includes(cityFilter.toLowerCase())
      );
    }

    // DATE FILTER
    if (startDate && endDate) {
      updatedLeads = updatedLeads.filter(
        (lead: any) => {
          const leadDate = new Date(
            lead.created_at
          );

          return (
            leadDate >= new Date(startDate) &&
            leadDate <= new Date(endDate)
          );
        }
      );
    }

    setFilteredLeads(updatedLeads);

  }, [
    statusFilter,
    cityFilter,
    startDate,
    endDate,
    leads,
  ]);

  return (
    <div className="bg-gray-100 min-h-screen">

      <Navbar />

      <div className="max-w-6xl mx-auto p-6">

        <DashboardCards total={filteredLeads.length} />

        <LeadForm fetchLeads={fetchLeads} />

        {/* FILTERS */}
        <div className="bg-white p-4 rounded shadow mt-6">

          <h2 className="text-xl font-bold mb-4">
            Filter Leads
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

            {/* STATUS */}
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
              className="border p-3 rounded"
            >
              <option value="">
                All Status
              </option>

              <option>New Lead</option>
              <option>Contacted</option>
              <option>Site Visit Scheduled</option>
              <option>Proposal Sent</option>
              <option>Won</option>
              <option>Lost</option>
            </select>

            {/* CITY */}
            <input
              type="text"
              placeholder="Search by City"
              value={cityFilter}
              onChange={(e) =>
                setCityFilter(e.target.value)
              }
              className="border p-3 rounded"
            />

            {/* START DATE */}
            <input
              type="date"
              value={startDate}
              onChange={(e) =>
                setStartDate(e.target.value)
              }
              className="border p-3 rounded"
            />

            {/* END DATE */}
            <input
              type="date"
              value={endDate}
              onChange={(e) =>
                setEndDate(e.target.value)
              }
              className="border p-3 rounded"
            />

          </div>
        </div>

        <LeadTable
          leads={filteredLeads}
          fetchLeads={fetchLeads}
        />

      </div>
    </div>
  );
}

export default App;