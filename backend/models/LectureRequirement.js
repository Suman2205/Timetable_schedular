// backend/models/LectureRequirement.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const LectureRequirementSchema = new Schema({
  subject:         { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
  lecturesPerWeek: { type: Number, required: true }
});

LectureRequirementSchema.set('toObject', {
  transform(doc, ret) {
    return {
      subject:            ret.subject.code,
      lectures_per_week:  ret.lecturesPerWeek
    };
  }
});

module.exports = mongoose.model('LectureRequirement', LectureRequirementSchema);
