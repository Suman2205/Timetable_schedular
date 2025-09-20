const express = require('express');
const router = express.Router();
const Teacher = require('../models/Teacher');
const Subject = require('../models/Subject');
const Class = require('../models/Class');
const Period = require('../models/Period');
const InputSet = require('../models/InputSet');
const TimetableOutput = require('../models/TimetableOutput');
const { spawn } = require('child_process');

// ==================== TEACHERS CRUD ====================
router.get('/teachers', async (req, res) => {
  try {
    const teachers = await Teacher.find({ isActive: true });
    res.json({ success: true, data: teachers });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/teachers', async (req, res) => {
  try {
    const teacher = new Teacher(req.body);
    await teacher.save();
    res.json({ success: true, data: teacher, message: 'Teacher added successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.put('/teachers/:id', async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: teacher, message: 'Teacher updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.delete('/teachers/:id', async (req, res) => {
  try {
    await Teacher.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Teacher deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== SUBJECTS CRUD ====================
router.get('/subjects', async (req, res) => {
  try {
    const subjects = await Subject.find({ isActive: true });
    res.json({ success: true, data: subjects });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/subjects', async (req, res) => {
  try {
    const subject = new Subject(req.body);
    await subject.save();
    res.json({ success: true, data: subject, message: 'Subject added successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.put('/subjects/:id', async (req, res) => {
  try {
    const subject = await Subject.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: subject, message: 'Subject updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.delete('/subjects/:id', async (req, res) => {
  try {
    await Subject.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Subject deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== CLASSES CRUD ====================
router.get('/classes', async (req, res) => {
  try {
    const classes = await Class.find({ isActive: true });
    res.json({ success: true, data: classes });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/classes', async (req, res) => {
  try {
    const classData = new Class(req.body);
    await classData.save();
    res.json({ success: true, data: classData, message: 'Class added successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.put('/classes/:id', async (req, res) => {
  try {
    const classData = await Class.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: classData, message: 'Class updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.delete('/classes/:id', async (req, res) => {
  try {
    await Class.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Class deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== PERIODS CRUD ====================
router.get('/periods', async (req, res) => {
  try {
    const periods = await Period.find({ isActive: true }).sort({ periodNumber: 1 });
    res.json({ success: true, data: periods });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/periods', async (req, res) => {
  try {
    const period = new Period(req.body);
    await period.save();
    res.json({ success: true, data: period, message: 'Period added successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.put('/periods/:id', async (req, res) => {
  try {
    const period = await Period.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: period, message: 'Period updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.delete('/periods/:id', async (req, res) => {
  try {
    await Period.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Period deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== SAVE INPUT SET ====================
router.post('/save-inputset', async (req, res) => {
  try {
    // Get all current data
    const teachers = await Teacher.find({ isActive: true });
    const subjects = await Subject.find({ isActive: true });
    const classes = await Class.find({ isActive: true });
    const periods = await Period.find({ isActive: true });

    // Transform to InputSet format
    const inputSetData = await transformToInputSetFormat(teachers, subjects, classes, periods);

    // Save or update InputSet
    const existingInputSet = await InputSet.findOne({ isActive: true });
    
    let inputSet;
    if (existingInputSet) {
      inputSet = await InputSet.findByIdAndUpdate(existingInputSet._id, inputSetData, { new: true });
    } else {
      inputSet = new InputSet(inputSetData);
      await inputSet.save();
    }

    res.json({ 
      success: true, 
      data: inputSet, 
      message: 'Input set saved successfully' 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== SAVE & GENERATE TIMETABLE ====================
router.post('/save-and-generate', async (req, res) => {
  try {
    // First save the input set
    const saveResponse = await saveInputSet();
    
    if (!saveResponse.success) {
      return res.status(500).json({ success: false, error: 'Failed to save input set' });
    }

    // Then generate timetable
    const inputSetData = convertInputSetToJSON(saveResponse.inputSet);
    const timetableResult = await callPythonAlgorithm(inputSetData);

    if (timetableResult.success) {
      // Save generated timetable
      const timetableOutput = await storeTimetableOutput(
        timetableResult.data, 
        saveResponse.inputSet._id, 
        req.user?.id
      );

      res.json({
        success: true,
        inputSet: saveResponse.inputSet,
        timetable: timetableOutput,
        message: 'Input set saved and timetable generated successfully'
      });
    } else {
      res.status(500).json({ 
        success: false, 
        error: 'Timetable generation failed: ' + timetableResult.error 
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== HELPER FUNCTIONS ====================
async function saveInputSet() {
  const teachers = await Teacher.find({ isActive: true });
  const subjects = await Subject.find({ isActive: true });
  const classes = await Class.find({ isActive: true });
  const periods = await Period.find({ isActive: true });

  const inputSetData = await transformToInputSetFormat(teachers, subjects, classes, periods);
  
  const existingInputSet = await InputSet.findOne({ isActive: true });
  let inputSet;
  
  if (existingInputSet) {
    inputSet = await InputSet.findByIdAndUpdate(existingInputSet._id, inputSetData, { new: true });
  } else {
    inputSet = new InputSet(inputSetData);
    await inputSet.save();
  }

  return { success: true, inputSet };
}

async function transformToInputSetFormat(teachers, subjects, classes, periods) {
  // Transform your MongoDB data to InputSet.json format
  const teachersMap = new Map();
  const labTeachersMap = new Map();

  // Build teacher-subject mappings
  teachers.forEach(teacher => {
    teacher.subjects.forEach(subject => {
      if (!teachersMap.has(subject)) {
        teachersMap.set(subject, []);
      }
      teachersMap.get(subject).push(teacher.name);
    });

    teacher.labSubjects.forEach(labSubject => {
      if (!labTeachersMap.has(labSubject)) {
        labTeachersMap.set(labSubject, []);
      }
      labTeachersMap.get(labSubject).push(teacher.name);
    });
  });

  // Build lecture requirements
  const lectureRequirements = new Map();
  subjects.forEach(subject => {
    lectureRequirements.set(subject.name, subject.hoursPerWeek);
  });

  // Build time slots
  const timeSlots = periods
    .sort((a, b) => a.periodNumber - b.periodNumber)
    .map(p => `${p.startTime}-${p.endTime}`);

  // Transform classes
  const transformedClasses = classes.map(cls => ({
    name: cls.name,
    subjects: cls.sections[0]?.subjects.filter(s => subjects.find(sub => sub.name === s && sub.type === 'theory')) || [],
    lab_subjects: cls.sections[0]?.subjects.filter(s => subjects.find(sub => sub.name === s && sub.type === 'lab')) || [],
    sections: cls.sections.map(section => ({
      name: section.name,
      student_count: section.studentCount
    }))
  }));

  return {
    classes: transformedClasses,
    rooms: ["301", "300", "338", "340", "305", "306"], // Default rooms
    labs: ["308", "339", "337", "335", "311", "333", "309"], // Default labs
    lab_rooms: new Map([
      ["IT LAB", ["308", "333"]],
      ["OOP LAB", ["308", "311"]]
    ]),
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    slots: timeSlots,
    teachers: teachersMap,
    lab_teachers: labTeachersMap,
    teacher_unavailability: new Map(),
    lecture_requirements: lectureRequirements,
    lab_capacity: 30,
    constraints: {
      max_lectures_per_day_teacher: 5,
      max_lectures_per_subject_per_day: 2,
      min_lectures_per_day_section: 4,
      max_lectures_per_day_section: 6,
      lab_session_duration: 2,
      distribute_across_week: true
    },
    createdBy: null,
    isActive: true
  };
}

function convertInputSetToJSON(inputSet) {
  return {
    classes: inputSet.classes,
    rooms: inputSet.rooms,
    labs: inputSet.labs,
    lab_rooms: Object.fromEntries(inputSet.lab_rooms || new Map()),
    days: inputSet.days,
    slots: inputSet.slots,
    teachers: Object.fromEntries(inputSet.teachers || new Map()),
    lab_teachers: Object.fromEntries(inputSet.lab_teachers || new Map()),
    teacher_unavailability: Object.fromEntries(inputSet.teacher_unavailability || new Map()),
    lecture_requirements: Object.fromEntries(inputSet.lecture_requirements || new Map()),
    lab_capacity: inputSet.lab_capacity,
    constraints: inputSet.constraints
  };
}

async function callPythonAlgorithm(inputData) {
  return new Promise((resolve) => {
    const pythonScript = spawn('python', ['./python/app.py']);
    
    let outputData = '';
    let errorData = '';
    
    pythonScript.stdin.write(JSON.stringify(inputData));
    pythonScript.stdin.end();
    
    pythonScript.stdout.on('data', (data) => {
      outputData += data.toString();
    });
    
    pythonScript.stderr.on('data', (data) => {
      errorData += data.toString();
    });
    
    pythonScript.on('close', (code) => {
      if (code === 0) {
        try {
          const result = JSON.parse(outputData);
          resolve({ success: true, data: result });
        } catch (error) {
          resolve({ success: false, error: 'Invalid Python output' });
        }
      } else {
        resolve({ success: false, error: errorData });
      }
    });
  });
}

async function storeTimetableOutput(pythonOutput, inputSetId, userId) {
  const timetableOutput = new TimetableOutput({
    id: pythonOutput.id || 1,
    name: pythonOutput.name || "Generated Version",
    data: pythonOutput.data,
    inputSetRef: inputSetId,
    generatedBy: userId
  });

  return await timetableOutput.save();
}

module.exports = router;
