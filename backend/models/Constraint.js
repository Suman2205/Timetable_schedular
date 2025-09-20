// backend/models/Constraint.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const ConstraintSchema = new Schema({
  maxLecturesPerSubjectPerDay: { type: Number, default: 2 },
  minLecturesPerDayPerSection: { type: Number, default: 4 },
  maxLecturesPerDayPerSection: { type: Number, default: 6 },
  labSessionDurationHours:     { type: Number, default: 2 },
  distributeAcrossWeek:        { type: Boolean, default: true }
});

ConstraintSchema.set('toObject', {
  transform(doc, ret) {
    return {
      max_lectures_per_subject_per_day: ret.maxLecturesPerSubjectPerDay,
      min_lectures_per_day_per_section: ret.minLecturesPerDayPerSection,
      max_lectures_per_day_per_section: ret.maxLecturesPerDayPerSection,
      lab_session_duration_hours:      ret.labSessionDurationHours,
      distribute_across_week:           ret.distributeAcrossWeek
    };
  }
});

module.exports = mongoose.model('Constraint', ConstraintSchema);
