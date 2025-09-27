// "use client";
// import Table from "@/components/Table";

// // Mock train data
// const mockTrains = [
//   {
//     id: "101",
//     status: "Ready",
//     recommendedService: "Bay 3",
//     assignedBay: "3",
//     mileageBalance: 120,
//     brandingPriority: "XYZ Corp",
//     certificatesValid: true,
//   },
//   {
//     id: "102",
//     status: "Shunting Required",
//     recommendedService: "Bay 5",
//     assignedBay: "5",
//     mileageBalance: 80,
//     brandingPriority: "ABC Ltd",
//     certificatesValid: true,
//   },
//   {
//     id: "103",
//     status: "Maintenance",
//     recommendedService: "Hold",
//     assignedBay: "-",
//     mileageBalance: 50,
//     brandingPriority: "Metro Branding",
//     certificatesValid: false,
//   },
// ];

// export default function DashboardPage() {
//   return (
//     <div className="flex flex-col space-y-6 p-6 ">
//       <h1 className="text-3xl font-bold text-[#9F7AEA] mb-4 ">Induction Schedule</h1>

//       <Table trains={mockTrains} />

//       {/* Conflict/Alert Bar */}
//       <div className="mt-6 p-4 rounded-lg bg-red-600 text-white font-semibold shadow-lg">
//         CRITICAL: Train 103 has pending Job-Card – DO NOT INDUCT.
//       </div>
//     </div>
//   );
// }


"use client";
import Table from "@/components/Table";

// Mock train data
const mockTrains = [
  {
    id: "101",
    status: "Ready",
    recommendedService: "Bay 3",
    assignedBay: "3",
    mileageBalance: 120,
    brandingPriority: "XYZ Corp",
    certificatesValid: true,
  },
  {
    id: "102",
    status: "Shunting Required",
    recommendedService: "Bay 5",
    assignedBay: "5",
    mileageBalance: 80,
    brandingPriority: "ABC Ltd",
    certificatesValid: true,
  },
  {
    id: "103",
    status: "Maintenance",
    recommendedService: "Hold",
    assignedBay: "-",
    mileageBalance: 50,
    brandingPriority: "Metro Branding",
    certificatesValid: false,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col space-y-6 p-6">
      <h1 className="text-3xl font-bold text-[#9F7AEA] mb-4 text-center">Induction Schedule</h1>

      {/* Centered Table */}
      <div className="w-full max-w-6xl mx-auto">
        <Table trains={mockTrains} />
      </div>

      {/* Conflict/Alert Bar */}
      <div className="w-full max-w-6xl mx-auto mt-6 p-4 rounded-lg bg-red-600 text-white font-semibold shadow-lg text-center">
        CRITICAL: Train 103 has pending Job-Card – DO NOT INDUCT.
      </div>
    </div>
  );
}
