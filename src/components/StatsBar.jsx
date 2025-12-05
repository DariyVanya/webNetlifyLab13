import React from "react";
import { useTrafficLights } from "../context/TrafficLightsContext";

const StatsBar = ({ direction = "vertical" }) => {
  const { stats, isLoading } = useTrafficLights();

  if (isLoading) {
    return (
      <div className="card w-64 bg-base-100 shadow">
        <div className="card-body space-y-2">
          <div className="skeleton h-6 w-40" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-full" />
        </div>
      </div>
    );
  }

  const dirStats = stats[direction];

  return (
    <div className="card w-64 bg-base-100 shadow-lg border border-base-200">
      <div className="card-body gap-3">
        <h3 className="card-title text-sm uppercase tracking-wide text-primary">
          {direction} direction
        </h3>
        <div className="stats stats-vertical shadow">
          <div className="stat">
            <div className="stat-title">Red</div>
            <div className="stat-value text-error text-2xl">{dirStats.red}</div>
          </div>
          <div className="stat">
            <div className="stat-title">Yellow</div>
            <div className="stat-value text-warning text-2xl">{dirStats.yellow}</div>
          </div>
          <div className="stat">
            <div className="stat-title">Green</div>
            <div className="stat-value text-success text-2xl">{dirStats.green}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsBar;
