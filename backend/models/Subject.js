// backend/models/Subject.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const SubjectSchema = new Schema({
  code:             { type: String, required: true, unique: true, index: true },
  name:             { type: String, required: true },
  isLab:            { type: Boolean, default: false },
  sessionsPerWeek:  { type: Number, required: true },
  durationMinutes:  { type: Number, required: true },
  labDurationHours: { type: Number },
  prerequisites:    [{ type: String }]
});

SubjectSchema.set('toObject', {
  virtuals: true,
  transform(doc, ret) {
    return {
      code:               ret.code,
      name:               ret.name,
      is_lab:             ret.isLab,
      sessions_per_week:  ret.sessionsPerWeek,
      duration_minutes:   ret.durationMinutes,
      lab_duration_hours: ret.labDurationHours || 0,
      prerequisites:      ret.prerequisites
    };
  }
});

module.exports = mongoose.model('Subject', SubjectSchema);
