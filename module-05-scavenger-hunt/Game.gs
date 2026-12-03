// Helper: Checks if the caller is in the TEACHER_EMAILS Script Property
function assertTeacher_() {
  if (!isTeacherUser()) {
    throw new Error('This action is only for the teacher.');
  }
}

// Helper: Gets or creates the Teams and Answers tabs, and returns all three sheets
function getSheets_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const cluesSheet = ss.getSheetByName('Clues');
  if (!cluesSheet) {
    throw new Error('Missing "Clues" tab in the Google Sheet.');
  }

  let teamsSheet = ss.getSheetByName('Teams');
  if (!teamsSheet) {
    teamsSheet = ss.insertSheet('Teams');
    teamsSheet.appendRow(['Team Name', 'Score', 'Clue Index', 'Hint Used', 'Finished At']);
  }

  let answersSheet = ss.getSheetByName('Answers');
  if (!answersSheet) {
    answersSheet = ss.insertSheet('Answers');
    answersSheet.appendRow(['Timestamp', 'Team Name', 'Clue #', 'Guess', 'Result']);
  }

  return { cluesSheet, teamsSheet, answersSheet };
}

// Helper: Reads all clues from the "Clues" tab
// Expected columns: A = #, B = Clue, C = Code word, D = Points, E = Hint
function getAllClues_(cluesSheet) {
  const data = cluesSheet.getDataRange().getValues();
  const clues = [];
  // Start at row 1 (skipping header row 0)
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    if (String(row[1]).trim() === '') continue; // Skip blank rows
    clues.push({
      number: row[0] || i,
      clue: String(row[1]),
      codeWord: String(row[2]),
      points: Number(row[3]) || 0,
      hint: String(row[4] || 'No hint available for this clue.')
    });
  }
  return clues;
}

// Helper: Checks if the game is currently running or paused (defaults to running)
function isGameRunning_() {
  const props = PropertiesService.getScriptProperties();
  return props.getProperty('GAME_RUNNING') !== 'false';
}

// Helper: Builds the safe state object sent to Player.html (never includes code words)
function buildPlayerState_(teamRow, clues) {
  const teamName = String(teamRow[0]);
  const score = Number(teamRow[1]) || 0;
  const clueIndex = Number(teamRow[2]) || 0; // 0-based index into clues array
  const hintUsed = teamRow[3] === true || String(teamRow[3]).toUpperCase() === 'TRUE';
  const finishedAt = teamRow[4] ? String(teamRow[4]) : '';
  const totalClues = clues.length;
  const isFinished = clueIndex >= totalClues || finishedAt !== '';

  const state = {
    teamName: teamName,
    score: score,
    clueIndex: clueIndex,
    totalClues: totalClues,
    hintUsed: hintUsed,
    isFinished: isFinished,
    isRunning: isGameRunning_()
  };

  if (!isFinished && clues[clueIndex]) {
    state.clueNumber = clueIndex + 1;
    state.clueText = clues[clueIndex].clue;
    state.points = clues[clueIndex].points;
    // Only send the hint text if this team has already unlocked it
    state.hintText = hintUsed ? clues[clueIndex].hint : '';
  }

  return state;
}

// Called when a student joins or reloads the page
function joinOrSyncTeam(rawTeamName) {
  const cleanName = String(rawTeamName || '').trim();
  if (!cleanName) {
    throw new Error('Please enter a team name.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const { cluesSheet, teamsSheet } = getSheets_();
    const clues = getAllClues_(cluesSheet);
    if (clues.length === 0) {
      throw new Error('The teacher has not added any clues yet.');
    }

    const teamsData = teamsSheet.getDataRange().getValues();
    let foundRow = null;

    // Look for an existing team (ignoring capitalization)
    for (let i = 1; i < teamsData.length; i++) {
      if (String(teamsData[i][0]).trim().toLowerCase() === cleanName.toLowerCase()) {
        foundRow = teamsData[i];
        break;
      }
    }

    // If not found, create a new row for this team
    if (!foundRow) {
      foundRow = [cleanName, 0, 0, false, ''];
      teamsSheet.appendRow(foundRow);
    }

    return buildPlayerState_(foundRow, clues);
  } finally {
    lock.releaseLock();
  }
}

// Called when a student submits a code word guess
function submitAnswer(teamName, rawGuess) {
  if (!isGameRunning_()) {
    throw new Error('The game is currently paused by the teacher.');
  }

  const cleanGuess = String(rawGuess || '').replace(/\s+/g, '').toLowerCase();
  if (!cleanGuess) {
    throw new Error('Please type a code word first.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const { cluesSheet, teamsSheet, answersSheet } = getSheets_();
    const clues = getAllClues_(cluesSheet);
    const teamsData = teamsSheet.getDataRange().getValues();

    let rowIndex = -1;
    for (let i = 1; i < teamsData.length; i++) {
      if (String(teamsData[i][0]).trim().toLowerCase() === String(teamName).trim().toLowerCase()) {
        rowIndex = i;
        break;
      }
    }

    if (rowIndex === -1) {
      throw new Error('Team not found. Please reload and join again.');
    }

    const teamRow = teamsData[rowIndex];
    const clueIndex = Number(teamRow[2]) || 0;

    if (clueIndex >= clues.length) {
      return { correct: true, message: 'Already finished!', state: buildPlayerState_(teamRow, clues) };
    }

    const currentClue = clues[clueIndex];
    const expectedCode = currentClue.codeWord.replace(/\s+/g, '').toLowerCase();
    const isCorrect = cleanGuess === expectedCode;

    // Log every guess in the Answers tab
    answersSheet.appendRow([
      new Date(),
      teamRow[0],
      clueIndex + 1,
      String(rawGuess).trim(),
      isCorrect ? 'RIGHT' : 'TRY AGAIN'
    ]);

    if (isCorrect) {
      const newScore = (Number(teamRow[1]) || 0) + currentClue.points;
      const nextClueIndex = clueIndex + 1;
      const finishedAt = nextClueIndex >= clues.length ? new Date().toLocaleTimeString() : '';

      const updatedRow = [teamRow[0], newScore, nextClueIndex, false, finishedAt];
      teamsSheet.getRange(rowIndex + 1, 1, 1, 5).setValues([updatedRow]);

      return {
        correct: true,
        message: 'Right!',
        state: buildPlayerState_(updatedRow, clues)
      };
    } else {
      return {
        correct: false,
        message: 'Try again.',
        state: buildPlayerState_(teamRow, clues)
      };
    }
  } finally {
    lock.releaseLock();
  }
}

// Called when a student clicks the Hint button (-2 points, once per clue)
function useHint(teamName) {
  if (!isGameRunning_()) {
    throw new Error('The game is currently paused by the teacher.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const { cluesSheet, teamsSheet } = getSheets_();
    const clues = getAllClues_(cluesSheet);
    const teamsData = teamsSheet.getDataRange().getValues();

    let rowIndex = -1;
    for (let i = 1; i < teamsData.length; i++) {
      if (String(teamsData[i][0]).trim().toLowerCase() === String(teamName).trim().toLowerCase()) {
        rowIndex = i;
        break;
      }
    }

    if (rowIndex === -1) {
      throw new Error('Team not found.');
    }

    const teamRow = teamsData[rowIndex];
    const clueIndex = Number(teamRow[2]) || 0;
    const alreadyUsed = teamRow[3] === true || String(teamRow[3]).toUpperCase() === 'TRUE';

    if (clueIndex >= clues.length) {
      return buildPlayerState_(teamRow, clues);
    }

    if (!alreadyUsed) {
      const newScore = (Number(teamRow[1]) || 0) - 2;
      const updatedRow = [teamRow[0], newScore, clueIndex, true, teamRow[4]];
      teamsSheet.getRange(rowIndex + 1, 1, 1, 5).setValues([updatedRow]);
      return buildPlayerState_(updatedRow, clues);
    }

    return buildPlayerState_(teamRow, clues);
  } finally {
    lock.releaseLock();
  }
}

// ============================================================================
// TEACHER HOST FUNCTIONS (All verify TEACHER_EMAILS first)
// ============================================================================

function getHostDashboard() {
  assertTeacher_();

  const { cluesSheet, teamsSheet } = getSheets_();
  const clues = getAllClues_(cluesSheet);
  const teamsData = teamsSheet.getDataRange().getValues();
  const teams = [];

  for (let i = 1; i < teamsData.length; i++) {
    const row = teamsData[i];
    if (String(row[0]).trim() === '') continue;
    teams.push({
      name: String(row[0]),
      score: Number(row[1]) || 0,
      clueIndex: Number(row[2]) || 0,
      finishedAt: row[4] ? String(row[4]) : ''
    });
  }

  teams.sort((a, b) => b.score - a.score);

  return {
    isRunning: isGameRunning_(),
    totalClues: clues.length,
    teams: teams
  };
}

function toggleGameStatus() {
  assertTeacher_();

  const props = PropertiesService.getScriptProperties();
  const nextState = !isGameRunning_();
  props.setProperty('GAME_RUNNING', String(nextState));
  return getHostDashboard();
}

function resetGameData() {
  assertTeacher_();

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const { teamsSheet, answersSheet } = getSheets_();

    if (teamsSheet.getLastRow() > 1) {
      teamsSheet.getRange(2, 1, teamsSheet.getLastRow() - 1, 5).clearContent();
    }
    if (answersSheet.getLastRow() > 1) {
      answersSheet.getRange(2, 1, answersSheet.getLastRow() - 1, 5).clearContent();
    }

    return getHostDashboard();
  } finally {
    lock.releaseLock();
  }
}