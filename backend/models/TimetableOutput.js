const mongoose = require('mongoose');

const timetableOutputSchema = new mongoose.Schema({
  // Exactly as in your timetable_Version_1.json
  id: {
    type: Number,
    required: true // 1
  },
  
  name: {
    type: String,
    required: true // "Version 1"
  },

  data: {
    // Statistics object - exactly as in your JSON
    statistics: {
      // Teacher utilization (Note: this seems to be room utilization in your output)
      room_utilization: {
        type: Map,
        of: Number // {"Dr. Karambir": 3, "Dr. Nikhil": 6, "Dr. Randhir": 4, ...}
      },

      // Subject distribution - exactly as in your JSON
      subject_distribution: {
        type: Map,
        of: Number // {"COA": 6, "DBS": 6, "DBS LAB": 12, "DSA": 8, ...}
      },

      // Teacher utilization (room numbers in your output)
      teacher_utilization: {
        type: Map,
        of: Number // {"300": 22, "301": 22, "308": 12, "311": 12, ...}
      },

      total_classes: {
        type: Number,
        required: true // 2
      },

      total_sections: {
        type: Number,
        required: true // 4
      },

      total_slots_available: {
        type: Number,
        required: true // 140
      },

      total_slots_used: {
        type: Number,
        required: true // 148
      },

      utilization_percentage: {
        type: Number,
        required: true // 105.71428571428572
      }
    },

    success: {
      type: Boolean,
      required: true // true
    },

    suggestions: {
      type: Object,
      default: {} // Empty object in your JSON
    },

    // Timetable array - exactly as in your JSON
    timetable: [{
      day: {
        type: String,
        required: true,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
      },
      room: {
        type: String,
        required: true // "301", "300", "338", etc.
      },
      section: {
        type: String,
        required: true // "CSE 3rd Year - A", "CSE 5th Year - B"
      },
      slot: {
        type: String,
        required: true // "9:00-9:55", "2:00-2:55"
      },
      subject: {
        type: String,
        required: true // "OOP", "IT LAB", "DSA"
      },
      teacher: {
        type: String,
        required: true // "Mrs. Manisha", "Dr. Shikha Bhardwaj"
      },
      group: {
        type: String // "A1", "A2", "A3" for lab sessions, undefined for regular lectures
      }
    }],

    unfulfilled: {
      type: Object,
      default: {} // Empty object in your JSON
    },

    validation_warnings: [{
      type: String // Array of warning strings
    }]
  },

  // Generated timestamp - exactly as in your JSON
  generated_at: {
    type: Date,
    default: Date.now // "2025-09-12T19:41:10.068Z"
  },

  // Reference to input data used
  inputSetRef: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'InputSet'
  },

  // Generation metadata
  generatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },

  isActive: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes for faster queries
timetableOutputSchema.index({ 'data.timetable.section': 1, 'data.timetable.day': 1 });
timetableOutputSchema.index({ id: 1, isActive: 1 });

module.exports = mongoose.model('TimetableOutput', timetableOutputSchema);
