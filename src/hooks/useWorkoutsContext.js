import { WorkoutContext } from "../context/WorkoutContext";
import { useContext } from "react";

export const useWorkoutsContext = () => {
  const context = useContext(WorkoutContext);
  if (!context) {
    throw Error("useworkoutcontext must be used insie the provider");
  }
  return context;
};
