const Workout = require("../database/Workout");

const getAllWorkouts = async () => {
  try {
    const allWorkouts = Workout.getAllWorkouts();
    return allWorkouts;
  } catch (err) {
    throw err;
  }
};

const getOneWorkout = async (workoutID) => {
  try {
    const workout = await Workout.getOneWorkout(workoutID);
    return workout;
  } catch (err) {
    throw err;
  }
};

const createNewWorkout = async (newWorkout) => {
  try {
    const createdWorkout = Workout.createNewWorkout(newWorkout);
    return createdWorkout;
  } catch (err) {
    throw err;
  }
};

const updateOneWorkout = async (workoutId, changes) => {
  try {
    const updatedWorkout = Workout.updateOneWorkout(workoutId, changes);
    return updatedWorkout;
  } catch (err) {
    throw err;
  }
};

const deleteOneWorkout = async (workoutId) => {
  try {
    let deletedWorkout = Workout.deleteOneWorkout(workoutId);
    return deletedWorkout;
  } catch (err) {
    throw err;
  }
};

module.exports = {
  getAllWorkouts,
  getOneWorkout,
  createNewWorkout,
  updateOneWorkout,
  deleteOneWorkout,
};
