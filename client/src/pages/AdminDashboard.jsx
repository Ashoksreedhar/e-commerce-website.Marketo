import Dashboard from "../components/Admin/Dashboard"
import AllProduct from "./AllProducts"

const AdminDashboard = () => {
  return (
    <div>
      <AllProduct isAdmin={true} />
      <Dashboard />
    </div>
  )
}

export default AdminDashboard