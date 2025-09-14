import Notesc from "../model/notesc.mjs";

export const getnotes = async (req, res) => {
  const userId = req.userid;
  try {
    const notes = await Notesc.find({ userId });
    res.status(200).json({
      success: true,
      date: notes,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
    });
  }
};

export const getnotesbyid = async (req, res) => {
  try {
    const note = await Notesc.findById(req.params.id);
    if (!note) {
      return res.status(400).json({
        success: false,
        error: "No note found",
      });
    }
    res.status(200).json({
      success: true,
      data: note,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

export const post = async (req, res) => {

  
  const userId = req.userid;

  try {
    const note = await Notesc.create({
      ...req.body,
      userId,
    });
    res.status(201).json({
      success: true,
      data: note,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

export const put = async (req, res) => {
  try {
    const note = await Notesc.findById(req.params.id);
    if (!note) {
      return res.status(400).json({
        success: false,
        error: "No note found",
      });
    }
    const updatedNote = await Notesc.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    res.status(200).json({
      success: true,
      data: updatedNote,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

export const deletee = async (req, res) => {
  try {
    const note = await Notesc.findById(req.params.id);
    if (!note) {
      return res.status(400).json({
        success: false,
        error: "No note found",
      });
    }
    await Notesc.findByIdAndDelete(req.params.id);
    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};
