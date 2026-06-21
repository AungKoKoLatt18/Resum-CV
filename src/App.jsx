import Resume from "./components/Resume";
import resumeData from "./data/resumeData";

export default function App() {
  return (
    <div className="bg-gray-100 min-h-screen py-10">
      <Resume data={resumeData} />
    </div>
  );
}