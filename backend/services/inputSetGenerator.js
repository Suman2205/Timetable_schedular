const ClassModel = require('../models/Class');
const SubjectModel = require('../models/Subject');
const RoomModel = require('../models/Room');
const TeacherModel = require('../models/Teacher');
const UnavailabilityModel = require('../models/Unavailability');
const LectureReqModel = require('../models/LectureRequirement');
const ConstraintModel = require('../models/Constraint');
const TimeSlotModel = require('../models/TimeSlot');
const DayModel = require('../models/Day');

async function generateInputSet() {
  const [ classes, subjects, rooms, teachers, unavs, lectures, constraints, slots, days ] =
    await Promise.all([
      ClassModel.find().populate('subjects labSubjects').lean(),
      SubjectModel.find().lean(),
      RoomModel.find().lean(),
      TeacherModel.find().populate('subjects labSubjects').lean(),
      UnavailabilityModel.find().populate('teacher').lean(),
      LectureReqModel.find().populate('subject').lean(),
      ConstraintModel.findOne().lean(),
      TimeSlotModel.find().lean(),
      DayModel.find().lean()
    ]);

  return {
    classes,
    subjects,
    rooms,
    teachers,
    unavailability: unavs,
    lecture_requirements: lectures,
    constraints,
    time_slots: slots,
    days
  };
}

module.exports = { generateInputSet };
