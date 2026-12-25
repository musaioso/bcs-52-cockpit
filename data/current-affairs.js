(function (root) {
  'use strict';
  const D = root.BCS_RAW || (root.BCS_RAW = { subjects: [], patterns: [], sourceLines: [] });
  // Plan 9: verified Current Affairs briefings + 52nd BCS Circular / Date /
  // Syllabus Change Watch. Only months whose facts were verified from cited
  // sources are published. Future months stay honest checklists, never facts.
  D.currentAffairs = {
    startMonth: '2026-12',
    currentThrough: '2026-12-26',
    briefings: [
      {
        month: '2026-12',
        status: 'published',
        title: 'December 2026 — verified current-affairs briefing',
        summary: 'Exam-focused December 2026 developments verified on 26 December 2026. Dated facts carry their own current-through labels; volatile items are flagged for a pre-exam recheck.',
        currentThrough: '2026-12-26',
        accessedOn: '2026-12-26',
        sources: [
          {
            id: 'bpsc-50th-result',
            name: 'Bangladesh Public Service Commission — 50th BCS final result (official notice, 15 Dec 2026)',
            url: 'https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-bpsc/2026/11/736aa09d-8d31-499d-892f-a580c8c476ce.pdf',
            accessed: '2026-12-26',
            type: 'official'
          },
          {
            id: 'prothom-50th-result',
            name: 'Prothom Alo — 50th BCS final results published, 1,879 candidates recommended (15 Dec 2026)',
            url: 'https://en.prothomalo.com/youth/education/0jpc5feh7m',
            accessed: '2026-12-26',
            type: 'reputable-news'
          },
          {
            id: 'bss-51st-bcs',
            name: 'Bangladesh Sangbad Sangstha (BSS) — 51st Special BCS exam tomorrow to recruit 5,000 doctors (10 Dec 2026)',
            url: 'https://www.bssnews.net/others/455495/print',
            accessed: '2026-12-26',
            type: 'reputable-news'
          },
          {
            id: 'prothom-51st-bcs',
            name: 'Prothom Alo — 51st BCS: PSC issues instructions for candidates (25 Nov 2026)',
            url: 'https://en.prothomalo.com/youth/employment/diouzfh9od',
            accessed: '2026-12-26',
            type: 'reputable-news'
          },
          {
            id: 'dailystar-ganges-letter',
            name: 'The Daily Star — Talks on fresh Ganges treaty: Dhaka hopes for Delhi’s positive response soon (12 Dec 2026)',
            url: 'https://www.thedailystar.net/news/bangladesh/news/talks-fresh-ganges-treaty-dhaka-hopes-delhis-positive-response-soon-4358596',
            accessed: '2026-12-26',
            type: 'reputable-news'
          },
          {
            id: 'dhakatribune-ganges-fifth-letter',
            name: 'Dhaka Tribune — Bangladesh sends India 5th letter seeking Ganges treaty talks (23 Dec 2026)',
            url: 'https://www.dhakatribune.com/bangladesh/foreign-affairs/428422/bangladesh-sends-india-5th-letter-seeking-ganges',
            accessed: '2026-12-26',
            type: 'reputable-news'
          },
          {
            id: 'whitehouse-doral',
            name: 'The White House — Doral Declaration (15 Dec 2026)',
            url: 'https://www.whitehouse.gov/presidential-actions/2026/12/doral-declaration/',
            accessed: '2026-12-26',
            type: 'official'
          },
          {
            id: 'bbc-ceasefires',
            name: 'BBC News — Russia confirms Christmas and New Year ceasefires in Ukraine (14 Dec 2026)',
            url: 'https://www.bbc.com/news/articles/ckq6e3jy6gv5o',
            accessed: '2026-12-26',
            type: 'reputable-news'
          },
          {
            id: 'bbc-truce-status',
            name: 'BBC News — Russia and Ukraine Christmas truce holds but Kremlin resists calls to extend it (26 Dec 2026)',
            url: 'https://www.bbc.com/news/articles/c6eww2r589vzo',
            accessed: '2026-12-26',
            type: 'reputable-news'
          },
          {
            id: 'financialexpress-adb',
            name: 'The Financial Express — ADB too lowers GDP growth, ups inflation (10 Dec 2026, reporting ADO December 2026)',
            url: 'https://today.thefinancialexpress.com.bd/print/adb-too-lowers-gdp-growth-ups-inflation-1796839749',
            accessed: '2026-12-26',
            type: 'reputable-news'
          },
          {
            id: 'un-cop31',
            name: 'UN News — COP31 ends without climate pact as UN chief warns there is ‘no ambiguity in the science’ (22 Nov 2026)',
            url: 'https://news.un.org/en/story/2026/11/1168855',
            accessed: '2026-12-26',
            type: 'official'
          },
          {
            id: 'nasa-roman',
            name: 'NASA — NASA Releases First Images From Nancy Grace Roman Space Telescope (7 Dec 2026)',
            url: 'https://www.nasa.gov/news-release/nasa-releases-first-images-from-nancy-grace-roman-space-telescope/',
            accessed: '2026-12-26',
            type: 'official'
          },
          {
            id: 'esa-gaia',
            name: 'European Space Agency — Gaia unveils two-billion-star map of our galaxy and beyond (2 Dec 2026)',
            url: 'https://www.esa.int/articles/about-us/directorates/science/gaia/gaia-unveils-two-billion-star-map-of-our-galaxy-and-beyond',
            accessed: '2026-12-26',
            type: 'official'
          },
          {
            id: 'nobel-2026',
            name: 'Nobel Prize — All Nobel Prizes 2026 (official laureate list and 10 Dec 2026 ceremony)',
            url: 'https://www.nobelprize.org/all-nobel-prizes-2026/',
            accessed: '2026-12-26',
            type: 'official'
          },
          {
            id: 'fia-abu-dhabi',
            name: 'FIA — F1: Verstappen takes dramatic Abu Dhabi victory after late pass on Piastri (6 Dec 2026)',
            url: 'https://www.fia.com/news/f1-verstappen-takes-dramatic-abu-dhabi-victory-after-late-pass-piastri',
            accessed: '2026-12-26',
            type: 'official'
          },
          {
            id: 'un-sga2458',
            name: 'United Nations — Thilmeeza Hussain of Maldives Appointed High Representative for LDCs, LLDCs and SIDS (22 Dec 2026)',
            url: 'https://press.un.org/en/2026/sga2458.doc.htm',
            accessed: '2026-12-26',
            type: 'official'
          },
          {
            id: 'dailystar-ict-secretary',
            name: 'The Daily Star — Abu Sayeed Md Kamruzzaman appointed ICT Division secretary (24 Dec 2026)',
            url: 'https://www.thedailystar.net/news/governance/news/abu-sayeed-md-kamruzzaman-appointed-ict-division-secretary-4368616',
            accessed: '2026-12-26',
            type: 'reputable-news'
          }
        ],
        sections: [
          {
            id: 'bangladesh',
            title: 'Bangladesh',
            items: [
              {
                id: 'bd-50th-bcs-final',
                text: 'On 15 December 2026, BPSC published the 50th BCS final result, provisionally recommending 1,879 candidates: 1,434 for cadre posts and 445 for non-cadre posts.',
                date: '2026-12-15',
                currentThrough: '2026-12-26',
                volatile: false,
                sourceIds: ['bpsc-50th-result', 'prothom-50th-result']
              },
              {
                id: 'bd-51st-special-written',
                text: 'The 51st BCS (Special) written MCQ examination for 5,000 health-cadre doctor posts was held on 11 December 2026 from 10:00 am to 12:00 noon at 25 centres in Dhaka.',
                date: '2026-12-11',
                currentThrough: '2026-12-26',
                volatile: false,
                sourceIds: ['bss-51st-bcs', 'prothom-51st-bcs']
              },
              {
                id: 'bd-ganges-expiry',
                text: 'The 30-year India–Bangladesh Ganges Water Sharing Treaty expired on 12 December 2026 without a successor; on 21 December Bangladesh sent a fifth letter inviting India to ministerial-level renewal talks before the next dry-season lean period starts on 1 January 2027.',
                date: '2026-12-21',
                currentThrough: '2026-12-26',
                volatile: true,
                sourceIds: ['dailystar-ganges-letter', 'dhakatribune-ganges-fifth-letter']
              }
            ]
          },
          {
            id: 'international',
            title: 'International',
            items: [
              {
                id: 'intl-g20-miami',
                text: 'G20 leaders adopted the Doral Declaration at the Miami summit on 15 December 2026, focusing on economic growth, energy security, innovation and trade; the declaration was endorsed by 19 G20 members and 17 guest countries.',
                date: '2026-12-15',
                currentThrough: '2026-12-26',
                volatile: false,
                sourceIds: ['whitehouse-doral']
              },
              {
                id: 'intl-ukraine-holiday-truce',
                text: 'Russia and Ukraine observed the first of three US-brokered 48-hour holiday ceasefires on 24–25 December 2026; both sides accused each other of violations but neither reported major strikes, with further truces set for New Year and Orthodox Christmas (6–7 January).',
                date: '2026-12-24',
                currentThrough: '2026-12-26',
                volatile: true,
                sourceIds: ['bbc-ceasefires', 'bbc-truce-status']
              }
            ]
          },
          {
            id: 'economy',
            title: 'Economy',
            items: [
              {
                id: 'econ-adb-fy27-forecast',
                text: 'The Asian Development Bank’s December 2026 Asian Development Outlook forecast Bangladesh’s FY2026-27 GDP growth at 3.5% (down from 4.0%) and inflation at 9.5% (up from 9.0%), citing weak private investment, energy constraints and moderating exports.',
                date: '2026-12-09',
                currentThrough: '2026-12-26',
                volatile: true,
                sourceIds: ['financialexpress-adb']
              },
              {
                id: 'econ-exports-remittances',
                text: 'The same ADB outlook noted Bangladesh’s merchandise exports rose 5.9% and remittance inflows rose 13% to US$11.5 billion during July–October of FY2027.',
                date: '2026-12-09',
                currentThrough: '2026-12-26',
                volatile: true,
                sourceIds: ['financialexpress-adb']
              }
            ]
          },
          {
            id: 'environment',
            title: 'Environment & climate',
            items: [
              {
                id: 'env-cop31-no-pact',
                text: 'COP31 in Antalya, Türkiye ended on 22 November 2026 without an overarching climate pact after disagreement over fossil-fuel language; talks ran two days overtime and attention shifted to COP32 in Addis Ababa, Ethiopia.',
                date: '2026-11-22',
                currentThrough: '2026-12-26',
                volatile: false,
                sourceIds: ['un-cop31']
              }
            ]
          },
          {
            id: 'science-tech',
            title: 'Science & technology',
            items: [
              {
                id: 'sci-roman-first-images',
                text: 'NASA released the first images from the Nancy Grace Roman Space Telescope on 7 December 2026: seven new views, with the largest containing more than 10 billion pixels and full science operations expected by 1 January 2027.',
                date: '2026-12-07',
                currentThrough: '2026-12-26',
                volatile: false,
                sourceIds: ['nasa-roman']
              },
              {
                id: 'sci-gaia-dr4',
                text: 'ESA released Gaia Data Release 4 on 2 December 2026, containing 1.5 trillion observations of 2.8 billion stars and other celestial objects, including 23 newly identified dormant black holes.',
                date: '2026-12-02',
                currentThrough: '2026-12-26',
                volatile: false,
                sourceIds: ['esa-gaia']
              }
            ]
          },
          {
            id: 'awards-sports-culture',
            title: 'Awards, sports & culture',
            items: [
              {
                id: 'award-nobel-medicine-peace',
                text: 'The 2026 Nobel Prize in Physiology or Medicine went to Karl Deisseroth, Peter Hegemann and Georg Nagel for discoveries concerning light-gated ion channels and optogenetics; the Peace Prize went to Navi Pillay for efforts to promote peace and international law.',
                date: '2026-12-10',
                currentThrough: '2026-12-26',
                volatile: false,
                sourceIds: ['nobel-2026']
              },
              {
                id: 'award-nobel-other',
                text: 'Other 2026 Nobel Prizes: Physics to Francis Halzen (IceCube high-energy neutrinos); Chemistry to Henri B. Kagan and Kenso Soai (non-linear effects and autocatalysis in asymmetric synthesis); Literature to Anne Carson; and Economics to Robert E. Hall and Michael Woodford.',
                date: '2026-12-10',
                currentThrough: '2026-12-26',
                volatile: false,
                sourceIds: ['nobel-2026']
              },
              {
                id: 'sport-verstappen-abu-dhabi',
                text: 'Max Verstappen (Red Bull) won the 2026 Formula 1 Abu Dhabi Grand Prix on 6 December, overtaking Oscar Piastri on the penultimate lap; Kimi Antonelli finished third.',
                date: '2026-12-06',
                currentThrough: '2026-12-26',
                volatile: false,
                sourceIds: ['fia-abu-dhabi']
              }
            ]
          },
          {
            id: 'appointments',
            title: 'Appointments',
            items: [
              {
                id: 'appt-un-ohrlls',
                text: 'UN Secretary-General António Guterres appointed Thilmeeza Hussain of the Maldives as High Representative for Least Developed Countries, Landlocked Developing Countries and Small Island Developing States on 22 December 2026; she succeeds Rabab Fatima of Bangladesh.',
                date: '2026-12-22',
                currentThrough: '2026-12-26',
                volatile: false,
                sourceIds: ['un-sga2458']
              },
              {
                id: 'appt-bd-ict-secretary',
                text: 'Bangladesh’s Ministry of Public Administration issued gazette notifications on 24 December 2026 appointing Abu Sayeed Md Kamruzzaman, then CEO (secretary) of the Bangladesh Public Procurement Authority, as secretary of the ICT Division; three other secretary-level officials were reassigned.',
                date: '2026-12-24',
                currentThrough: '2026-12-26',
                volatile: true,
                sourceIds: ['dailystar-ict-secretary']
              }
            ]
          }
        ],
        relatedCardIds: [
          'bd-industry-trade-01',
          'bd-economy-income-01',
          'geo-environment-river-01',
          'geo-climate-change-01',
          'intl-current-conflict-01',
          'intl-current-economy-01',
          'intl-current-climate-01',
          'intl-organizations-brics-01',
          'intl-organizations-un-01',
          'sci-modern-space-01',
          'ict-comp-field-01',
          'bd-achievements-culture-01'
        ],
        subjectIds: ['bangladesh', 'international', 'geography', 'science', 'ict'],
        quiz: [
          {
            id: 'dec26-q1',
            question: 'How many candidates did BPSC provisionally recommend in the 50th BCS final result published on 15 December 2026?',
            options: ['1,434 candidates', '1,879 candidates', '2,150 candidates', '6,165 candidates'],
            answer: 1,
            explanation: 'BPSC provisionally recommended 1,879 candidates: 1,434 for cadre posts and 445 for non-cadre posts. The 50th circular advertised 2,150 posts, and 6,165 candidates qualified for the viva voce.',
            factIds: ['bd-50th-bcs-final']
          },
          {
            id: 'dec26-q2',
            question: 'On which date was the 51st BCS (Special) written MCQ examination held?',
            options: ['25 November 2026', '7 December 2026', '11 December 2026', '15 December 2026'],
            answer: 2,
            explanation: 'The 51st BCS (Special) written MCQ examination for 5,000 doctor posts was held on Friday, 11 December 2026, from 10:00 am to 12:00 noon at 25 centres in Dhaka.',
            factIds: ['bd-51st-special-written']
          },
          {
            id: 'dec26-q3',
            question: 'What is the status of the 1996 India–Bangladesh Ganges Water Sharing Treaty as of 26 December 2026?',
            options: [
              'It was extended for another 30 years',
              'It expired on 12 December 2026 without a successor',
              'It was replaced by a new treaty on 21 December 2026',
              'It remains in force until the next dry season'
            ],
            answer: 1,
            explanation: 'The 30-year treaty expired on 12 December 2026 without a successor. Bangladesh’s fifth letter on 21 December invited India to ministerial talks; it did not conclude a replacement treaty.',
            factIds: ['bd-ganges-expiry']
          },
          {
            id: 'dec26-q4',
            question: 'Which declaration did G20 leaders adopt at the Miami summit in December 2026?',
            options: ['Doral Declaration', 'Antalya Pact', 'Carolina Declaration', 'Seoul Declaration'],
            answer: 0,
            explanation: 'G20 leaders adopted the Doral Declaration on 15 December 2026. It was endorsed by 19 G20 members and 17 guest countries.',
            factIds: ['intl-g20-miami']
          },
          {
            id: 'dec26-q5',
            question: 'The three US-brokered 48-hour holiday ceasefires announced for Russia and Ukraine covered Christmas, New Year and which other occasion?',
            options: [
              'Western Easter weekend in April',
              'Orthodox Christmas (7 January)',
              'Victory Day in early May 2027',
              'Independence Day in August 2027'
            ],
            answer: 1,
            explanation: 'The three 48-hour truces covered Christmas (24–25 December), New Year (31 December–1 January) and Orthodox Christmas (6–7 January).',
            factIds: ['intl-ukraine-holiday-truce']
          },
          {
            id: 'dec26-q6',
            question: 'According to the ADB’s December 2026 Asian Development Outlook, what did it forecast for Bangladesh’s FY2026-27 GDP growth and inflation?',
            options: ['GDP 3.5%; inflation 9.5%', 'GDP 4.0%; inflation 9.0%', 'GDP 5.9%; inflation 13.0%', 'GDP 3.7%; inflation 7.5%'],
            answer: 0,
            explanation: 'The ADB cut its FY2026-27 GDP growth forecast to 3.5% from 4.0% and raised its inflation forecast to 9.5% from 9.0%.',
            factIds: ['econ-adb-fy27-forecast']
          },
          {
            id: 'dec26-q7',
            question: 'Where is COP32, the next UN climate conference after COP31 ended without an overarching pact, due to be held?',
            options: ['Antalya, Türkiye', 'Dubai, United Arab Emirates', 'Addis Ababa, Ethiopia', 'Baku, Azerbaijan'],
            answer: 2,
            explanation: 'COP31 was held in Antalya, Türkiye and ended on 22 November 2026 without a climate pact; UN News reported that attention shifted to COP32 in Addis Ababa, Ethiopia.',
            factIds: ['env-cop31-no-pact']
          },
          {
            id: 'dec26-q8',
            question: 'Which NASA observatory released its first images on 7 December 2026, the largest containing more than 10 billion pixels?',
            options: ['Hubble Space Telescope', 'Roman Space Telescope', 'Euclid Space Telescope', 'Chandra X-ray Observatory'],
            answer: 1,
            explanation: 'NASA’s Nancy Grace Roman Space Telescope released seven first images on 7 December 2026; the largest contains more than 10 billion pixels.',
            factIds: ['sci-roman-first-images']
          }
        ]
      }
    ],
    futureMonths: {
      '2027-01': {
        checkFrom: '2027-02-01',
        checkWhen: 'From 1 February 2027, after January 2027 closes',
        whatToCheck: [
          'Verify January 2027 Bangladesh and international developments from official and reputable sources.',
          'Check bpsc.gov.bd for the 52nd BCS circular, application window, exam date and any marks or syllabus change.',
          'Publish only facts carrying a source name, URL and accessed date; flag volatile items for a pre-exam recheck.'
        ]
      },
      '2027-02': {
        checkFrom: '2027-03-01',
        checkWhen: 'From 1 March 2027, after February 2027 closes',
        whatToCheck: [
          'Verify February 2027 developments, especially the 52nd BCS application window and any official exam-date notice.',
          'Check the Budget session, economic indicators, climate and international meetings from primary sources.',
          'Recheck every volatile item from the December and January briefings before adding new facts.'
        ]
      },
      '2027-03': {
        checkFrom: '2027-03-01',
        checkWhen: 'On exam morning, 1 March 2027 (default target), before the paper',
        whatToCheck: [
          'Check BPSC exam-day instructions and any urgent official notice issued before the paper.',
          'Only events already published before the exam can be included; do not add speculation.',
          'Confirm the actual exam date and syllabus on bpsc.gov.bd before relying on this placeholder.'
        ]
      }
    },
    circularWatch: {
      status: 'not-yet-published',
      checkedOn: '2026-12-26',
      statusLine: '52nd BCS general circular not yet published as of 2026-12-26',
      summary: 'The official BPSC notices/circulars and PSC exam pages checked on 26 December 2026 did not list a 52nd BCS circular. Prothom Alo reported on 25 December that BPSC expected to publish it by the end of December, but no final decision on general or special BCS had been announced.',
      findings: [
        {
          id: 'circular',
          label: 'Circular',
          status: 'not-yet-published',
          detail: 'No 52nd BCS general circular appears on the BPSC notices/circulars or PSC exams pages checked on 26 December 2026; the BPSC site listed its last update on 24 December 2026. Prothom Alo reported on 25 December that BPSC expected publication by the end of December, but it is not yet published as of 26 December 2026.',
          checkedOn: '2026-12-26',
          sourceIds: ['bpsc-notification-circulars', 'bpsc-psc-exams', 'prothom-25-dec']
        },
        {
          id: 'exam-date',
          label: 'Exam date',
          status: 'not-announced',
          detail: 'No official preliminary or written exam date for the 52nd BCS has been announced in a published circular. The cockpit’s 1 March 2027 date remains a personal target default, not a BPSC announcement.',
          checkedOn: '2026-12-26',
          sourceIds: ['bpsc-notification-circulars', 'bpsc-psc-exams', 'prothom-25-dec']
        },
        {
          id: 'application-window',
          label: 'Application window',
          status: 'not-announced',
          detail: 'No official online application window, fee or deadline has been published for the 52nd BCS as of 26 December 2026. Apply only through the official instructions in the BPSC circular when it appears.',
          checkedOn: '2026-12-26',
          sourceIds: ['bpsc-notification-circulars', 'bpsc-psc-exams', 'prothom-25-dec']
        },
        {
          id: 'marks-syllabus',
          label: 'Marks & syllabus changes',
          status: 'no-change-announced',
          detail: 'No 52nd BCS circular or syllabus change has been published. This cockpit still maps the 50th BCS Preliminary Syllabus (BPSC, 9 December 2025; 200 MCQ marks, 120 minutes, 0.5 negative per wrong) until BPSC publishes the 52nd circular and any changed marks or syllabus.',
          checkedOn: '2026-12-26',
          sourceIds: ['bpsc-notification-circulars', 'bpsc-psc-exams', 'prothom-25-dec']
        },
        {
          id: 'reported-timeline',
          label: 'Reported timeline (not official)',
          status: 'reported-unconfirmed',
          detail: 'Prothom Alo reported on 9 December that the 52nd BCS was more likely to be a regular general BCS and that the Ministry of Public Administration had not yet sent the vacancy requisition. On 25 December BPSC’s public relations officer said the circular would be published by the end of December, while no final decision had been made on whether it would be general or special.',
          checkedOn: '2026-12-26',
          sourceIds: ['prothom-9-dec', 'prothom-25-dec']
        }
      ],
      whatToWatch: [
        'Official 52nd BCS circular on bpsc.gov.bd — check the notices/circulars and PSC exams pages regularly.',
        'Whether the 52nd BCS is a general or special examination, and the total number of posts with cadre and non-cadre breakdown.',
        'Eligibility rules, age-calculation reference date, qualification and experience requirements.',
        'Online application window, fee and payment deadlines, and Teletalk submission instructions.',
        'Preliminary exam date, marks distribution and any syllabus change from the 50th BCS syllabus used by this cockpit.',
        'Written and viva schedules or corrigenda published after the preliminary circular.'
      ],
      sources: [
        {
          id: 'bpsc-notification-circulars',
          name: 'Bangladesh Public Service Commission — Notices and circulars (official listing; last site update shown as 24 Dec 2026)',
          url: 'https://bpsc.gov.bd/pages/notification-circulars',
          accessed: '2026-12-26',
          type: 'official'
        },
        {
          id: 'bpsc-psc-exams',
          name: 'Bangladesh Public Service Commission — PSC exams / BCS notices (official listing)',
          url: 'https://bpsc.gov.bd/pages/psc-exams?filters=%7B%22exam_type%22%3A%20%22691995ee933eb65569ddc1ba%22%7D',
          accessed: '2026-12-26',
          type: 'official'
        },
        {
          id: 'prothom-25-dec',
          name: 'Prothom Alo — 52nd BCS circular to be published in December: General or special? (25 Dec 2026)',
          url: 'https://en.prothomalo.com/youth/employment/beuphu5grv',
          accessed: '2026-12-26',
          type: 'reputable-news'
        },
        {
          id: 'prothom-9-dec',
          name: 'Prothom Alo — 52nd BCS circular in December? What the PSC says (9 Dec 2026)',
          url: 'https://en.prothomalo.com/youth/employment/80nis8u3ei',
          accessed: '2026-12-26',
          type: 'reputable-news'
        }
      ],
      safetyNote: 'Personal study cockpit — not an official BPSC publication. Always confirm the 52nd BCS circular, exam date, application window, fees, marks and syllabus on bpsc.gov.bd before applying or making plans.'
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
