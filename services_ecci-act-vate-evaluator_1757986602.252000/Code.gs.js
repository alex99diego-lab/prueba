// --- Google Apps Script Backend for ECCI Actívate Evaluator ---

// --- INSTRUCTIONS ---
// 1. Open your Google Sheet.
// 2. Go to Extensions > Apps Script.
// 3. Delete the default code in `Code.gs` and PASTE THIS ENTIRE SCRIPT.
// 4. Set up your Google Sheet with two tabs: "Usuarios" and "Evaluaciones".
//    - "Usuarios" sheet:
//        - Column A: Username (e.g., "j.perez")
//        - Column B: Password (e.g., "secret123")
//        - Column C: Full Name (e.g., "Juan Perez")
//        - Column D: Role (e.g., "Jurado" or "Administrador")
//    - "Evaluaciones" sheet: Will be populated automatically. The script will create headers.
// 5. Click the "Deploy" button > "New deployment".
// 6. Select Type: "Web app".
// 7. In the configuration:
//    - Description: "ECCI Actívate Evaluator API"
//    - Execute as: "Me (your email)"
//    - Who has access: "Anyone" (This is important for the React app to be able to call it).
// 8. Click "Deploy".
// 9. AUTHORIZE the script permissions when prompted.
// 10. COPY the "Web app URL" provided.
// 11. PASTE this URL into the `APPS_SCRIPT_URL` constant in the `src/constants.ts` file in your React project.
// 12. You're done! Any future changes to this script require you to "Manage deployments", select your deployment, and create a new version.

const SPREADSHEET_ID = '19d-d0IpowOy5aqKSfV6U04anSNh72UKAdtlMjL-Hp1c';
const USUARIOS_SHEET_NAME = 'Usuarios';
const EVALUACIONES_SHEET_NAME = 'Evaluaciones';

const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
const usuariosSheet = ss.getSheetByName(USUARIOS_SHEET_NAME);
const evaluacionesSheet = ss.getSheetByName(EVALUACIONES_SHEET_NAME);

// This is the same list as in the frontend `constants.ts` file.
// Used here to map participant IDs to names for the metrics data.
const PARTICIPANTS_DATA = [
    { id: 2, name: 'LUIS ALFONSO AGATON' },
    { id: 3, name: 'Ramírez Juan Camilo' },
    { id: 4, name: 'Hugo Antonio Celemín Castro' },
    { id: 5, name: 'JUANA YADIRA MARTIN PERICO' },
    { id: 6, name: 'María Paula Lasso Gamboa' },
    { id: 7, name: 'Rojas Gutiérrez Diana Clemencia' },
    { id: 8, name: 'MARCANO GOMEZ ALEXANDRA DEL VALLE - VICTOR MANUEL GUTIERREZ' }
];

// Main function to handle POST requests from the React app
function doPost(e) {
  try {
    const { action, payload } = JSON.parse(e.postData.contents);
    let result;

    switch (action) {
      case 'login':
        result = handleLogin(payload.username, payload.password);
        break;
      case 'getDashboardData':
        result = getDashboardData(payload.judgeId);
        break;
      case 'saveEvaluation':
        result = saveEvaluation(payload.evaluation);
        break;
      case 'getMetricsData':
        result = handleGetMetricsData();
        break;
      case 'getAdminDashboardData':
        result = handleGetAdminDashboardData();
        break;
      default:
        throw new Error('Invalid action provided.');
    }
    
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', data: result }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    Logger.log(error);
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// --- Action Handlers ---

function handleLogin(username, password) {
  if (!usuariosSheet) throw new Error(`Sheet "${USUARIOS_SHEET_NAME}" not found.`);
  
  // Get data from columns A (username), B (password), C (full name), D (role)
  const userData = usuariosSheet.getRange('A2:D' + usuariosSheet.getLastRow()).getValues();
  
  for (let i = 0; i < userData.length; i++) {
    const row = userData[i];
    const sheetUsername = row[0];
    const sheetPassword = row[1];
    const sheetFullName = row[2];
    const sheetRole = row[3] || 'Jurado'; // Default to 'Jurado' if role is not specified

    // Check if both username and password match (case-insensitive for username)
    if (sheetUsername.toString().trim().toLowerCase() === username.trim().toLowerCase() && sheetPassword.toString().trim() === password.trim()) {
      return { id: sheetUsername, name: sheetFullName, role: sheetRole };
    }
  }

  return null;
}

function getDashboardData(judgeId) {
    const PARTICIPANTS = [
        { id: 1, name: 'Libardo Gómez Díaz', department: 'INGENIERÍA MECATRÓNICA', videoUrl: '' },
        { id: 2, name: 'LUIS ALFONSO AGATON', department: 'INGENIERÍA QUÍMICA', videoUrl: 'https://drive.google.com/file/d/1FzlpwvuKBgLiwtDLLClzpnS5lnBSsC2s/view?usp=sharing' },
        { id: 3, name: 'Ramírez Juan Camilo', department: 'PROFESIONAL LENGUAS MODERNAS', videoUrl: 'https://youtu.be/e9kgCufLJJw' },
        { id: 4, name: 'Hugo Antonio Celemín Castro', department: 'ENTRENAMIENTO DEPORTIVO', videoUrl: 'https://drive.google.com/file/d/1XBcRHuQeE-OvmQDrHCOqzpY1MZBEYNLQ/view?usp=sharing' },
        { id: 5, name: 'JUANA YADIRA MARTIN PERICO', department: 'INGENIERÍA BIOMÉDICA', videoUrl: 'https://drive.google.com/file/d/1fXu8wYmwMFnfyZGuDyOFPH_uhRT2gdXj/view?usp=sharing' },
        { id: 6, name: 'María Paula Lasso Gamboa', department: 'DIRECCION DE CIENCIAS BASICAS', videoUrl: 'https://drive.google.com/file/d/1mgF0dTxlL3WHQcPkIIS7CQTG3nsdNp0A/view?usp=sharing' },
        { id: 7, name: 'Rojas Gutiérrez Diana Clemencia', department: 'DIRECCION DE CIENCIAS BASICAS', videoUrl: 'https://youtu.be/2O9q_3uFF6s' },
        { id: 8, name: 'MARCANO GOMEZ ALEXANDRA DEL VALLE - VICTOR MANUEL GUTIERREZ', department: 'INGENIERÍA AMBIENTAL', videoUrl: 'https://drive.google.com/file/d/1Y0FhdB3i357GtwJT71uDMiFpGiluaYGp/view?usp=sharing' }
    ];

    const evaluations = getAllEvaluationsForJudge(judgeId);
    
    return PARTICIPANTS.map(p => {
        const evaluation = evaluations.find(ev => ev.participantId === p.id) || null;
        return { ...p, evaluation };
    });
}

function saveEvaluation(evaluation) {
  if (!evaluacionesSheet) throw new Error(`Sheet "${EVALUACIONES_SHEET_NAME}" not found.`);
  
  const headers = ['ParticipantID', 'JudgeID', 'TotalScore', 'LastUpdated', 'ScoresJSON'];
  initializeHeaders(evaluacionesSheet, headers);
  
  const data = evaluacionesSheet.getDataRange().getValues();
  const participantId = evaluation.participantId;
  const judgeId = evaluation.judgeId;

  let rowIndex = -1;
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == participantId && data[i][1] == judgeId) {
      rowIndex = i + 1;
      break;
    }
  }

  const newRowData = [
    participantId,
    judgeId,
    evaluation.totalScore,
    evaluation.lastUpdated,
    JSON.stringify(evaluation.scores)
  ];

  if (rowIndex > -1) {
    evaluacionesSheet.getRange(rowIndex, 1, 1, newRowData.length).setValues([newRowData]);
  } else {
    evaluacionesSheet.appendRow(newRowData);
  }
  
  return evaluation;
}

function handleGetMetricsData() {
  if (!evaluacionesSheet) return [];
  
  const allEvaluations = getAllEvaluations();
  if (allEvaluations.length === 0) return [];
  
  const evaluationsByParticipant = allEvaluations.reduce((acc, ev) => {
    if (!acc[ev.participantId]) {
      acc[ev.participantId] = [];
    }
    acc[ev.participantId].push(ev.totalScore);
    return acc;
  }, {});
  
  const metrics = Object.keys(evaluationsByParticipant).map(participantId => {
    const scores = evaluationsByParticipant[participantId];
    const sum = scores.reduce((a, b) => a + b, 0);
    const averageScore = sum / scores.length;
    const participantInfo = PARTICIPANTS_DATA.find(p => p.id == participantId);

    return {
      participantId: parseInt(participantId, 10),
      name: participantInfo ? participantInfo.name : `Participant ${participantId}`,
      averageScore: averageScore,
      evaluationCount: scores.length
    };
  });
  
  return metrics;
}

function handleGetAdminDashboardData() {
    // 1. Get all judges
    if (!usuariosSheet) throw new Error(`Sheet "${USUARIOS_SHEET_NAME}" not found.`);
    const usersData = usuariosSheet.getRange('A2:D' + usuariosSheet.getLastRow()).getValues();
    const judges = usersData
        .filter(row => row[3] === 'Jurado' && row[2]) // Filter for Role 'Jurado' and ensure name exists
        .map(row => ({ id: row[0], name: row[2] })); // { id: 'j.perez', name: 'Juan Perez' }

    // 2. Get all evaluation records (participantId, judgeId)
    const allEvaluations = getAllEvaluationRecords();

    // 3. Get all participants
    const PARTICIPANTS = [
        { id: 1, name: 'Libardo Gómez Díaz', department: 'INGENIERÍA MECATRÓNICA', videoUrl: '' },
        { id: 2, name: 'LUIS ALFONSO AGATON', department: 'INGENIERÍA QUÍMICA', videoUrl: 'https://drive.google.com/file/d/1FzlpwvuKBgLiwtDLLClzpnS5lnBSsC2s/view?usp=sharing' },
        { id: 3, name: 'Ramírez Juan Camilo', department: 'PROFESIONAL LENGUAS MODERNAS', videoUrl: 'https://youtu.be/e9kgCufLJJw' },
        { id: 4, name: 'Hugo Antonio Celemín Castro', department: 'ENTRENAMIENTO DEPORTIVO', videoUrl: 'https://drive.google.com/file/d/1XBcRHuQeE-OvmQDrHCOqzpY1MZBEYNLQ/view?usp=sharing' },
        { id: 5, name: 'JUANA YADIRA MARTIN PERICO', department: 'INGENIERÍA BIOMÉDICA', videoUrl: 'https://drive.google.com/file/d/1fXu8wYmwMFnfyZGuDyOFPH_uhRT2gdXj/view?usp=sharing' },
        { id: 6, name: 'María Paula Lasso Gamboa', department: 'DIRECCION DE CIENCIAS BASICAS', videoUrl: 'https://drive.google.com/file/d/1mgF0dTxlL3WHQcPkIIS7CQTG3nsdNp0A/view?usp=sharing' },
        { id: 7, name: 'Rojas Gutiérrez Diana Clemencia', department: 'DIRECCION DE CIENCIAS BASICAS', videoUrl: 'https://youtu.be/2O9q_3uFF6s' },
        { id: 8, name: 'MARCANO GOMEZ ALEXANDRA DEL VALLE - VICTOR MANUEL GUTIERREZ', department: 'INGENIERÍA AMBIENTAL', videoUrl: 'https://drive.google.com/file/d/1Y0FhdB3i357GtwJT71uDMiFpGiluaYGp/view?usp=sharing' }
    ];

    // 4. Process data
    const adminDashboardData = PARTICIPANTS.map(participant => {
        const evaluationStatus = judges.map(judge => {
            const hasEvaluated = allEvaluations.some(ev =>
                ev.participantId == participant.id && ev.judgeId == judge.id
            );
            return {
                judgeName: judge.name,
                hasEvaluated: hasEvaluated,
            };
        });

        return {
            ...participant,
            evaluationStatus: evaluationStatus,
        };
    });

    return adminDashboardData;
}


// --- Helper Functions ---

function initializeHeaders(sheet, headers) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
}

function getAllEvaluations() {
    if (!evaluacionesSheet || evaluacionesSheet.getLastRow() < 2) return [];
    
    const data = evaluacionesSheet.getDataRange().getValues();
    const headers = data.shift();
    
    const participantIdColIndex = headers.indexOf('ParticipantID');
    const totalScoreColIndex = headers.indexOf('TotalScore');
    
    return data.map(row => ({
      participantId: row[participantIdColIndex],
      totalScore: row[totalScoreColIndex]
    }));
}

function getAllEvaluationRecords() {
    if (!evaluacionesSheet || evaluacionesSheet.getLastRow() < 2) return [];
    
    const data = evaluacionesSheet.getDataRange().getValues();
    const headers = data.shift(); // Remove header
    
    const participantIdColIndex = headers.indexOf('ParticipantID');
    const judgeIdColIndex = headers.indexOf('JudgeID');

    if (participantIdColIndex === -1 || judgeIdColIndex === -1) {
      Logger.log('ParticipantID or JudgeID columns not found.');
      return [];
    }
    
    return data.map(row => ({
      participantId: row[participantIdColIndex],
      judgeId: row[judgeIdColIndex],
    }));
}

function getAllEvaluationsForJudge(judgeId) {
    if (!evaluacionesSheet || evaluacionesSheet.getLastRow() < 2) return [];
    
    const data = evaluacionesSheet.getDataRange().getValues();
    const headers = data[0];
    const judgeIdColIndex = headers.indexOf('JudgeID');
    const participantIdColIndex = headers.indexOf('ParticipantID');
    const totalScoreColIndex = headers.indexOf('TotalScore');
    const lastUpdatedColIndex = headers.indexOf('LastUpdated');
    const scoresJSONColIndex = headers.indexOf('ScoresJSON');
    
    if (judgeIdColIndex === -1) return [];

    const results = [];
    for (let i = 1; i < data.length; i++) {
        if (data[i][judgeIdColIndex] == judgeId) {
            try {
                 results.push({
                    participantId: data[i][participantIdColIndex],
                    judgeId: data[i][judgeIdColIndex],
                    totalScore: data[i][totalScoreColIndex],
                    lastUpdated: data[i][lastUpdatedColIndex],
                    scores: JSON.parse(data[i][scoresJSONColIndex])
                });
            } catch(e) {
                // Ignore rows with invalid JSON
            }
        }
    }
    return results;
}