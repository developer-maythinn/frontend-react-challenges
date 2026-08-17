const timeframeOptions = [
  { id: 1, label: "Daily" },
  { id: 2, label: "Weekly" },
  { id: 3, label: "Monthly" },
];

function Profile({ timeframe, setTimeframe }) {
  return (
    <>
      <div className="bg-Purple-600 p-6 rounded-b-2xl">
        <img
          src="/images/image-jeremy.png"
          alt="profile-image"
          className="w-12 object-cover outline-3 outline-white rounded-full"
        />
        <p className="mt-8 text-Navy-200 text-xs">Report for</p>
        <h1 className="text-3xl text-white font-light mb-15">Jeremy Robson</h1>
      </div>
      <div className=" p-6">
        <ul className="grid gap-2">
          {timeframeOptions?.map((option) => {
            const isActive = timeframe === option.label;
            const textColor = isActive ? "text-white" : "text-Navy-200";
            return (
              <li
                onClick={() => setTimeframe(option.label)}
                key={option.id}
                className={`${textColor} text-sm`}
              
              >
                {option.label}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export default Profile;
