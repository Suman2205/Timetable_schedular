// backend/models/Class.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const SectionSchema = new Schema({
  name:         { type: String, required: true },
  studentCount: { type: Number, required: true }
}, { _id: false });

const ClassSchema = new Schema({
  name:        { type: String, required: true, unique: true, index: true },
  subjects:    [{ type: Schema.Types.ObjectId, ref: 'Subject', required: true }],
  labSubjects: [{ type: Schema.Types.ObjectId, ref: 'Subject' }],
  sections:    [ SectionSchema ]
});

ClassSchema.set('toObject', {
  virtuals: true,
  transform(doc, ret) {
    return {
      name:         ret.name,
      subjects:     ret.subjects.map(s => s.code),
      lab_subjects: ret.labSubjects.map(s => s.code),
      sections:     ret.sections.map(sec => ({
                       name:          sec.name,
                       student_count: sec.studentCount
                     }))
    };
  }
});

module.exports = mongoose.model('Class', ClassSchema);
