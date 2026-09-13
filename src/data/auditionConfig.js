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
// checkbox list, and several names were outdated/misspelled. Verified against
// the official UB Batangas City Campus academics pages (ub.edu.ph/ubbc,
// accessed September 2026) — re-check before relying on this for anything
// beyond the audition form, since program offerings/names can change.
// "Others" is handled separately in the form with a free-text input, for
// either group.
export const collegeDepartments = [
  "College of Allied Medical Sciences",
  "College of Arts and Sciences",
  "College of Business, Accountancy, and Hospitality Management",
  "College of Criminal Justice Education",
  "College of Education",
  "College of Engineering",
  "College of Industrial Technology",
  "College of Information and Communications Technology",
  "College of Nursing",
  "ETEEAP",
];

export const shsStrands = [
  "ABM — Accountancy, Business, and Management",
  "HUMSS — Humanities and Social Sciences",
  "STEM — Science, Technology, Engineering, and Mathematics",
  "GAS — General Academic Strand",
  "TVL — Technical-Vocational-Livelihood",
  "Arts and Design",
];
