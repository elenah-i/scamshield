# ScamShield - Weeks 9 and 10

Working in this block:
- Bottom tabs and all six screens
- Check Message (feature 4), fully working and offline
- Sign up, log in, log out with Firebase Authentication, session kept after closing the app (feature 1)
- Home check, Report Scam and Scam Feed working on sample data (they switch to Firestore in weeks 11 and 12)

## Folder structure
```
App.js                      starts the app
src/theme.js                colours and sizes
src/firebase/config.js      Firebase setup (paste your config here)
src/context/AuthContext.js  sign up, log in, log out
src/navigation/             which screens show when
src/screens/                the six screens
src/components/             buttons, chips, badges, messages
src/services/reportsService.js   ALL report data. Only this file changes in weeks 11 and 12
src/utils/normalize.js      cleans numbers and links
src/utils/scanMessage.js    red flag scanner
src/data/redFlags.json      red flag rules (my own file)
src/data/sampleReports.js   demo data with fake numbers
```

## Test numbers (sample data)
- 0300 0000001 -> Likely scam (3 reports)
- 0300 0000002 -> Suspicious (1 report)
- 0300 9999999 -> No reports yet
- free-prize-claim-example.com -> Suspicious
