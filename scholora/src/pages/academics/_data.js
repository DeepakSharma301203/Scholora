// Utility to generate timetable for 9 AM - 1 PM
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const times = [
  "9:00 - 10:00 AM",
  "10:00 - 11:00 AM",
  "11:00 - 12:00 PM",
  "12:00 - 1:00 PM"
];

function generateTimetable(subjects) {
  const timetable = [];
  let subjectIndex = 0;

  for (let day of days) {
    for (let time of times) {
      timetable.push({
        day,
        time,
        subject: subjects[subjectIndex % subjects.length]
      });
      subjectIndex++;
    }
  }
  return timetable;
}

// Your academicData with auto timetables
export const academicData = {
  "class-1": {
    id: "class-1",
    name: "Class 1",
    description: "Foundational learning in a fun and interactive environment.",
    subjects: ["English", "Mathematics", "Environmental Science", "Art & Craft", "Music"],
    fees: {
      tuition: "₹45,000 per annum",
      admission: "₹5,000 (one-time)",
      otherCharges: "₹2,000 (annual activity fee)"
    },
    timetable: generateTimetable(["English", "Mathematics", "Environmental Science", "Art & Craft", "Music"])
  },
  "class-2": {
    id: "class-2",
    name: "Class 2",
    description: "Building on foundational skills with a focus on reading and writing.",
    subjects: ["English", "Mathematics", "Environmental Science", "Hindi", "Physical Education"],
    fees: {
      tuition: "₹50,000 per annum",
      admission: "₹5,000 (one-time)",
      otherCharges: "₹2,500 (annual activity fee)"
    },
    timetable: generateTimetable(["English", "Mathematics", "Environmental Science", "Hindi", "Physical Education"])
  },
  "class-3": {
    id: "class-3",
    name: "Class 3",
    description: "Introduction to more complex concepts in science and social studies.",
    subjects: ["English", "Mathematics", "Science", "Social Studies", "Computer Basics"],
    fees: {
      tuition: "₹55,000 per annum",
      admission: "₹5,000 (one-time)",
      otherCharges: "₹3,000 (annual computer lab fee)"
    },
    timetable: generateTimetable(["English", "Mathematics", "Science", "Social Studies", "Computer Basics"])
  },
  "class-4": {
    id: "class-4",
    name: "Class 4",
    description: "Introduction to more complex concepts in science and social studies.",
    subjects: ["English", "Mathematics", "Science", "Social Studies", "Computer Basics"],
    fees: {
      tuition: "₹65,000 per annum",
      admission: "₹5,000 (one-time)",
      otherCharges: "₹3,000 (annual computer lab fee)"
    },
    timetable: generateTimetable(["English", "Mathematics", "Science", "Social Studies", "Computer Basics"])
  },
  "class-5": {
    id: "class-5",
    name: "Class 5",
    description: "Introduction to more complex concepts in science and social studies.",
    subjects: ["English", "Mathematics", "Science", "Social Studies", "Computer Basics"],
    fees: {
      tuition: "₹75,000 per annum",
      admission: "₹5,000 (one-time)",
      otherCharges: "₹3,000 (annual computer lab fee)"
    },
    timetable: generateTimetable(["English", "Mathematics", "Science", "Social Studies", "Computer Basics"])
  },
  "class-6": {
    id: "class-6",
    name: "Class 6",
    description: "Introduction to more complex concepts in science and social studies.",
    subjects: ["English", "Mathematics", "Science", "Social Studies", "Computer Basics"],
    fees: {
      tuition: "₹85,000 per annum",
      admission: "₹5,000 (one-time)",
      otherCharges: "₹3,000 (annual computer lab fee)"
    },
    timetable: generateTimetable(["English", "Mathematics", "Science", "Social Studies", "Computer Basics"])
  },
  "class-7": {
    id: "class-7",
    name: "Class 7",
    description: "Introduction to more complex concepts in science and social studies.",
    subjects: ["English", "Mathematics", "Science", "Social Studies", "Computer Basics"],
    fees: {
      tuition: "₹85,000 per annum",
      admission: "₹5,000 (one-time)",
      otherCharges: "₹3,000 (annual computer lab fee)"
    },
    timetable: generateTimetable(["English", "Mathematics", "Science", "Social Studies", "Computer Basics"])
  },
  "class-8": {
    id: "class-8",
    name: "Class 8",
    description: "Introduction to more complex concepts in science and social studies.",
    subjects: ["English", "Mathematics", "Science", "Social Studies", "Computer Basics"],
    fees: {
      tuition: "₹95,000 per annum",
      admission: "₹5,000 (one-time)",
      otherCharges: "₹3,000 (annual computer lab fee)"
    },
    timetable: generateTimetable(["English", "Mathematics", "Science", "Social Studies", "Computer Basics"])
  },
  "class-9": {
    id: "class-9",
    name: "Class 9",
    description: "Introduction to more complex concepts in science and social studies.",
    subjects: ["English", "Mathematics", "Science", "Social Studies", "IT"],
    fees: {
      tuition: "₹95,000 per annum",
      admission: "₹5,000 (one-time)",
      otherCharges: "₹3,000 (annual computer lab fee)"
    },
    timetable: generateTimetable(["English", "Mathematics", "Science", "Social Studies", "IT"])
  },
  "class-10": {
    id: "class-10",
    name: "Class 10",
    description: "Introduction to more complex concepts in science and social studies.",
    subjects: ["English", "Mathematics", "Science", "Social Studies", "IT"],
    fees: {
      tuition: "₹1,05,000 per annum",
      admission: "₹5,000 (one-time)",
      otherCharges: "₹3,000 (annual computer lab fee)"
    },
    timetable: generateTimetable(["English", "Mathematics", "Science", "Social Studies", "IT"])
  },
  "class-11": {
    id: "class-11",
    name: "Class 11",
    description: "Introduction to more complex concepts in science and social studies.",
    subjects: ["English", "Mathematics", "Science", "Social Studies", "Computer Basics"],
    fees: {
      tuition: "₹1,25,000 per annum",
      admission: "₹5,000 (one-time)",
      otherCharges: "₹3,000 (annual computer lab fee)"
    },
    timetable: generateTimetable(["English", "Mathematics/Biology", "Physics", "Chemistry", "IT"])
  },
  "class-12": {
    id: "class-12",
    name: "Class 12",
    description: "Introduction to more complex concepts in science and social studies.",
    subjects: ["English", "Mathematics/Biology", "Physics", "Chemistry", "IT"],
    fees: {
      tuition: "₹1,25,000 per annum",
      admission: "₹5,000 (one-time)",
      otherCharges: "₹3,000 (annual computer lab fee)"
    },
    timetable: generateTimetable(["English", "Mathematics/Biology", "Physics", "Chemistry", "IT"])
  },


  // Continue same pattern for classes 4–12 ...
};
