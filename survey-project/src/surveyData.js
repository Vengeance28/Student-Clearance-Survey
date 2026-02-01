const SECTIONS = [
  {
    title: "Background Information",
    label: "A",
    questions: [
      {
        id: "studentId",
        label: "Your Student ID",
        type: "text",
        required: false,
        placeholder: "e.g. MMU/1234/2024 (optional)"
      },
      {
        id: "faculty",
        label: "School / Faculty",
        type: "text",
        required: true,
        placeholder: "e.g. Faculty of Engineering"
      },
      {
        id: "yearOfStudy",
        label: "Year of Study when you cleared",
        type: "radio",
        required: true,
        options: ["1st Year", "2nd Year", "3rd Year", "4th Year", "5th Year+"]
      },
      {
        id: "clearanceReason",
        label: "Reason for clearance",
        type: "radio",
        required: true,
        options: ["Graduation", "Transferring to another institution", "Other"]
      }
    ]
  },
  {
    title: "Your Clearance Experience",
    label: "B",
    questions: [
      {
        id: "duration",
        label: "How long did your entire clearance process take?",
        type: "radio",
        required: true,
        options: ["Less than 1 week", "1–2 weeks", "3–4 weeks", "More than 1 month"]
      },
      {
        id: "durationOk",
        label: "Was the clearance duration acceptable to you?",
        type: "radio",
        required: true,
        options: ["Yes", "No", "Somewhat"]
      },
      {
        id: "departments",
        label: "Which departments were you required to get clearance from? (Select all that apply)",
        type: "checkbox",
        required: true,
        options: ["Library", "Finance", "Hostels", "Faculty / School", "ICT", "Registry", "Other"]
      }
    ]
  },
  {
    title: "System & Process",
    label: "C",
    questions: [
      {
        id: "realTime",
        label: "Could you track your clearance status in real-time through the system?",
        type: "radio",
        required: true,
        options: ["Yes, fully", "Partially", "No", "I don't know"]
      },
      {
        id: "clarity",
        label: "Did you know what requirements each department needed from you?",
        type: "radio",
        required: true,
        options: ["Very clear", "Somewhat clear", "Unclear", "Very unclear"]
      },
      {
        id: "notified",
        label: "Did you receive notifications when departments cleared you?",
        type: "radio",
        required: true,
        options: ["Yes, always", "Sometimes", "Rarely", "Never"]
      },
      {
        id: "physical",
        label: "Did you have to physically visit department offices for clearance?",
        type: "radio",
        required: true,
        options: ["Yes, all departments", "Most departments", "Few departments", "No, all online"]
      },
      {
        id: "downtime",
        label: "Did you experience any system downtime or inaccessibility during clearance?",
        type: "radio",
        required: true,
        options: ["Yes, frequently", "Yes, occasionally", "Rarely", "Never"]
      }
    ]
  },
  {
    title: "Challenges Experienced",
    label: "D",
    questions: [
      {
        id: "problems",
        label: "Which of the following problems did you experience? (Select all that apply)",
        type: "checkbox",
        required: false,
        options: [
          "Couldn't see which departments had cleared me",
          "No notifications about clearance status",
          "Unclear about what each department required",
          "No deadline information",
          "Had to wait for one department before another could start",
          "Manual verification that could be automated",
          "Had to enter the same information multiple times",
          "Too many approval stages",
          "System was down during critical times",
          "System not mobile-friendly",
          "System was slow",
          "Couldn't access system offline",
          "Lost paperwork",
          "Different departments had conflicting information",
          "No confirmation document after clearance",
          "Finance: Payment confirmation delays",
          "Finance: Disputed outstanding fees",
          "Library: Unreturned book disputes",
          "Hostel: Room inspection delays",
          "Other"
        ]
      },
      {
        id: "worstProblem",
        label: "Which ONE problem frustrated you the MOST?",
        type: "textarea",
        required: true,
        placeholder: "Describe the problem…"
      },
      {
        id: "consequences",
        label: "Did clearance delays cause you any consequences? (Select all that apply)",
        type: "checkbox",
        required: true,
        options: [
          "Missed graduation ceremony",
          "Delayed transcript",
          "Delayed transfer",
          "Stress / anxiety",
          "None",
          "Other"
        ]
      },
      {
        id: "longestDelay",
        label: "Which department caused the LONGEST delay?",
        type: "text",
        required: false,
        placeholder: "e.g. Finance"
      }
    ]
  },
  {
    title: "Suggestions for Improvement",
    label: "E",
    questions: [
      {
        id: "features",
        label: "What features would you like in an improved clearance system? (Select all that apply)",
        type: "checkbox",
        required: true,
        options: [
          "Real-time clearance status dashboard",
          "SMS / Email notifications at each stage",
          "Mobile app for clearance tracking",
          "Clear checklist of requirements per department",
          "Automated verification (books, fees, etc.)",
          "Ability to submit documents online",
          "Live chat support for issues",
          "Estimated completion time per department",
          "Downloadable clearance certificate",
          "Other"
        ]
      },
      {
        id: "changeOne",
        label: "If you could change ONE thing about the clearance process, what would it be?",
        type: "textarea",
        required: true,
        placeholder: "Share your suggestion…"
      },
      {
        id: "rating",
        label: "On a scale of 1–5, how would you rate your overall clearance experience?",
        type: "rating",
        required: true,
        options: [
          "1 – Very Poor",
          "2 – Poor",
          "3 – Average",
          "4 – Good",
          "5 – Excellent"
        ]
      },
      {
        id: "extra",
        label: "Any additional comments or suggestions?",
        type: "textarea",
        required: false,
        placeholder: "Anything else on your mind…"
      }
    ]
  }
];

export function blankAnswers() {
  const a = {};
  SECTIONS.forEach(s =>
    s.questions.forEach(q => {
      a[q.id] = q.type === "checkbox" ? [] : "";
    })
  );
  return a;
}

export default SECTIONS;
