import PersonalInfo from "../components/PersonalInfo"
import Sidebar from "../components/Sidebar"

const Home = () => {
  return (
    <main className="flex bg-white rounded-2xl shadow-lg w-235 min-h-142 overflow-hidden p-4">
        <Sidebar/>
        <PersonalInfo/>
    </main>
  )
}

export default Home;