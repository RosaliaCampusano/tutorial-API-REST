const Workout = require("../models/workoutModel");

//GET
const getAllWorkouts = async () => {
  try {
    const workouts = await Workout.find();
    return workouts;
  } catch (err) {
    throw err;
  }
};

const getOneWorkout = async (workoutID) => {
  try {
    const workout = await Workout.findById(workoutID);
    return workout;
  } catch (err) {
    throw err;
  }
};

//POST
const createNewWorkout = async (newWorkout) => {
  try {
    let workoutInsert = new Workout(newWorkout);
    const createdWorkout = await workoutInsert.save();
    return createdWorkout;
  } catch (err) {
    throw err;
  }
};

//PATCH
const updateOneWorkout = async (wokoutId, changes) => {
  try {
    let updatedWorkout = await Workout.findByIdAndUpdate(
      wokoutId,
      { $set: changes },
      { new: true }
    );
    return updatedWorkout;
  } catch (err) {
    throw err;
  }
};

//DELETE
const deleteOneWorkout = async (wokoutId) => {
  try {
    let deletedWorkout = await Workout.findByIdAndDelete(wokoutId);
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
