function TimeTrackingCard({ item, timeframeState }) {
  const { title, timeframes } = item;
  // console.log(timeframes["daily"]);
  const lowercase = timeframeState.toLowerCase();
  
  const timeframe = timeframes[lowercase];

  return (
    <div className="bg-Orange-300 rounded-xl relative overflow-hidden">
      <div className="h-10">
        <img
          src="/images/icon-work.svg"
          alt="img"
          className="absolute right-3 -top-2 w-18 z-10"
        />
      </div>

      <div className="bg-Navy-900 p-6 rounded-t-xl relative z-20">
        <div className="flex justify-between items-center">
          <h4 className="text-white font-medium">{title}</h4>
          <img src="/images/icon-ellipsis.svg" alt="icon-ellipsis" />
        </div>
        <h2 className="text-4xl font-light mt-4 text-white ">
          {timeframe.current}hrs
        </h2>
        <p className="text-Navy-200 mt-2 text-xs font-light">
          Last Week - {timeframe.previous}hrs
        </p>
      </div>
    </div>
  );
}

export default TimeTrackingCard;
