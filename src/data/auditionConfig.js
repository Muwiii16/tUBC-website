// Audition schedule/location — update this each term instead of editing the Auditions page.
export const auditionSchedule = {
  room: "Room F-206, 2nd floor, F Building (Perez Hall)",
  days: "Every Monday and Thursday",
  time: "5:30 PM onwards",
};

export const auditionRequirements = {
  prepare: [
    "One (1) Tagalog song",
    "One (1) English song",
  ],
  reminders: [
    "Song choice must showcase the quality of your voice.",
    "Each song should only be 1 to 2 minutes long.",
    "Each song must be performed strictly a cappella.",
  ],
};

// The original Google Form mixed actual colleges and SHS strands into one
// checkbox list. Split here so the form can ask "College or SHS?" first,
// then show only the relevant options. "Others" is handled separately in
// the form with a free-text input, for either group.
export const collegeDepartments = [
  "College of Allied Medical Sciences",
  "College of Arts and Sciences",
  "College of Business and Accountancy",
  "College of Criminal Justice Education",
  "College of Education",
  "College of Engineering",
  "College of Informations and Communications Technology",
  "College of Nursing and Midwifery",
  "College of Tourism and Hospitality Management",
  "College of Technical Education",
  "College of Law",
  "ETEEAP",
];

export const shsStrands = [
  "Humanities and Social Sciences",
  "Accountancy, Business, and Management",
  "Science, Technology, Engineering, and Mathematics",
];
