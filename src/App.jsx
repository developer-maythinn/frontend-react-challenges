import Profile from "./components/Profile";
import TimeTrackingCards from "./components/TimeTrackingCards";

function App() {
  return (
    <div className="bg-Navy-950 min-h-screen flex justify-center items-center">
      <div className="w-3xl gap-4 grid lg:grid-cols-4 lg:grid-rows-2">
        <div className=" row-span-2 bg-Navy-900 rounded-2xl overflow-hidden">
          <Profile />
        </div>
        <TimeTrackingCards />
      </div>
    </div>
  );
}

export default App;
