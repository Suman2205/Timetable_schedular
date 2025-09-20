// backend/models/Teacher.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const TeacherSchema = new Schema({
  name:              { type: String, required: true, unique: true, index: true },
  subjects:          [{ type: Schema.Types.ObjectId, ref: 'Subject' }],
  labSubjects:       [{ type: Schema.Types.ObjectId, ref: 'Subject' }],
  maxLecturesPerDay: { type: Number, default: 5 }
});

TeacherSchema.set('toObject', {
  virtuals: true,
  transform(doc, ret) {
    return {
      name:                 ret.name,
      subjects:             ret.subjects.map(s => s.code),
      lab_subjects:         ret.labSubjects.map(s => s.code),
      max_lectures_per_day: ret.maxLecturesPerDay
    };
  }
});

module.exports = mongoose.model('Teacher', TeacherSchema);
