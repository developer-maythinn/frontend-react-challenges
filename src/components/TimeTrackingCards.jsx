import React from "react";
import TimeTrackingCard from "./TimeTrackingCard";
import data from "/data.json";

function TimeTrackingCards({timeframe}) {
  return (
    <>
      {data?.map((item, index) => {
        return (
          <React.Fragment key={index}>
            <TimeTrackingCard item={item} timeframeState={timeframe} />
          </React.Fragment>
        );
      })}
    </>
  );
}

export default TimeTrackingCards;
