(function (root) {
  const D = root.BCS_RAW || (root.BCS_RAW = { subjects: [], patterns: [], sourceLines: [] });
  D.meta = {
  "examName": "52nd BCS Preliminary",
  "examDateDefault": "2027-03-01",
  "normalCapacityDefault": 3,
  "bufferDaysDefault": 12,
  "capacityMin": 1,
  "capacityMax": 5,
  "bufferDaysMin": 0,
  "bufferDaysMax": 30,
  "reentryActiveDays": 7,
  "reviewFirstGapDays": 2,
  "reviewLaterGapDays": 7,
  "dueReviewCap": 2,
  "marks": {
    "bangla": 30,
    "english": 30,
    "bangladesh": 25,
    "international": 25,
    "geography": 10,
    "science": 15,
    "ict": 15,
    "math": 20,
    "mental": 15,
    "ethics": 15
  },
  "totalMarks": 200,
  "format": {
    "questions": 200,
    "minutes": 120,
    "negativePerWrong": 0.5
  },
  "strengthTagOptions": [
    {
      "id": "english-grammar",
      "label": "English grammar"
    },
    {
      "id": "math",
      "label": "Mathematical reasoning"
    },
    {
      "id": "mental",
      "label": "Mental ability"
    },
    {
      "id": "bangla-grammar",
      "label": "Bangla language and grammar"
    },
    {
      "id": "ict",
      "label": "ICT"
    },
    {
      "id": "ethics",
      "label": "Ethics and good governance"
    }
  ],
  "defaultProfileTags": [
    "english-grammar",
    "math",
    "mental"
  ],
  "syllabusBasis": "50th BCS Preliminary Syllabus (BPSC, 9 December 2025)",
  "syllabusUrl": "https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-bpsc/2024/12/be22c1ddda60414fad98b0a82080ef9a.pdf",
  "circularStatus": "52nd BCS general circular not yet published as of 2026-12-19",
  "contentCurrentThrough": "2026-12-19",
  "deliveryStage": "first-handoff",
  "dataVersion": 1
};
})(typeof window !== 'undefined' ? window : globalThis);
