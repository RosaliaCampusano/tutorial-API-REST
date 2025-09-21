const WorkoutService = require("../services/workoutService");

const getAllWorkouts = async (req, res) => {
  try {
    const allWorkouts = await WorkoutService.getAllWorkouts();
    if (allWorkouts.length === 0) {
      return res.status(404).send({ message: "No existen workouts" });
    }
    res.send({ status: "OK", data: allWorkouts });
  } catch (err) {
    res.status(err?.status || 500).send({
      status: "FAILED",
      message: "Error al realizar la peticion",
      data: { error: err?.message || err },
    });
  }
};

const getOneWorkout = async (req, res) => {
  const {
    params: { workoutId },
  } = req;

  if (!workoutId) {
    return res.status(400).send({
      status: "FAILED",
      data: { error: "Parameter ' :workoutId' can not be empty" },
    });
  }

  try {
    const workout = await WorkoutService.getOneWorkout(workoutId);
    if (!workout) {
      return res.status(404).send({
        status: "FAILED",
        data: { error: `Can't find workout with the id ${workoutId}` },
      });
    }
    res.send({ status: "OK", data: workout });
  } catch (err) {
    res.status(err?.status || 500).send({
      status: "FAILED",
      message: "Error al realizar la peticion",
      data: { error: err?.message || err },
    });
  }
};

const createNewWorkout = async (req, res) => {
  const { body } = req;

  if (!body.name || !body.mode || !body.equipment) {
    res.status(400).send({
      status: "FAILED",
      data: {
        error:
          "One of the following keys is misssing or is empty in request body: 'name' 'mode' 'equipment' ",
      },
    });
    return;
  }

  const newWorkout = {
    name: body.name,
    mode: body.mode,
    equipment: body.equipment,
  };

  try {
    const createdWorkout = await WorkoutService.createNewWorkout(newWorkout);
    res.status(201).send({ status: "OK", data: createdWorkout });
  } catch (err) {
    res.status(err?.status || 500).send({
      status: "FAILED",
      message: "Error al realizar la peticion",
      data: { error: err?.message || err },
    });
  }
};

const updateOneWorkout = async (req, res) => {
  const {
    body,
    params: { workoutId },
  } = req;

  if (!workoutId) {
    return res.status(400).send({
      status: "FAILED",
      data: { error: "Parameter ' :workoutId' can not be empty" },
    });
  }

  try {
    const updatedWorkout = await WorkoutService.updateOneWorkout(
      workoutId,
      body
    );

    if (!updatedWorkout) {
      return res.status(404).send({
        status: "FAILED",
        data: { error: `Can't find workout with the id ${workoutId}` },
      });
    }
    res.send({ status: "OK", data: updatedWorkout });
  } catch (err) {
    res.status(err?.status || 500).send({
      status: "FAILED",
      message: "Error al realizar la peticion",
      data: { error: err?.message || err },
    });
  }
};

const deleteOneWorkout = async (req, res) => {
  const {
    params: { workoutId },
  } = req;

  if (!workoutId) {
    return res.status(400).send({
      status: "FAILED",
      data: { error: "Parameter ' :workoutId' can not be empty" },
    });
  }

  try {
    const deletedWorkout = await WorkoutService.deleteOneWorkout(workoutId);

    if (!deletedWorkout) {
      return res.status(404).send({
        status: "FAILED",
        data: { error: `Can't find workout with the id ${workoutId}` },
      });
    }
    res.send({ status: "OK", data: deletedWorkout });
  } catch (err) {
    res.status(err?.status || 500).send({
      status: "FAILED",
      message: "Error al realizar la peticion",
      data: { error: err?.message || err },
    });
  }
};

module.exports = {
  getAllWorkouts,
  getOneWorkout,
  createNewWorkout,
  updateOneWorkout,
  deleteOneWorkout,
};
