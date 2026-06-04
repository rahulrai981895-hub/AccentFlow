const app = document.querySelector("#app");
const usersKey = "accentflow-users-v3";
const sessionKey = "accentflow-current-user-v3";

const lessonLevels = ["Beginner", "Intermediate", "Advanced"];
const lessonXp = 100;
const challengeXp = 25;
let activeRecording = null;
let coachRecording = null;

const lessons = {
  american: {
    title: "American Accent",
    label: "American",
    voice: "en-US",
    colorClass: "american",
    note: "Relaxed rhythm, clear stress, and smooth everyday speech.",
    levels: {
      beginner: {
        title: "Beginner",
        focus: "Core sounds and daily phrases",
        items: [
          ["water", "wah-der", "Soften the middle t."],
          ["better", "beh-der", "Use a light, quick flap sound."],
          ["Can I get some water?", "can-eye get sum wah-der", "Connect can I smoothly."]
        ],
        shadow: "I am going to grab coffee before work."
      },
      intermediate: {
        title: "Intermediate",
        focus: "Connected speech and sentence stress",
        items: [
          ["What are you up to?", "whuh-der-yuh up to", "Blend what are you."],
          ["I should have called earlier.", "eye shuh-duv called er-lee-er", "Reduce should have."],
          ["That is pretty interesting.", "thad-iz pri-dee in-truh-sting", "Keep the rhythm moving."]
        ],
        shadow: "I should have called earlier, but traffic was terrible."
      },
      advanced: {
        title: "Advanced",
        focus: "Natural speed and expressive rhythm",
        items: [
          ["Honestly, I was surprised.", "ahn-est-lee eye wuz ser-prized", "Stress honestly and surprised."],
          ["Let me think about it.", "lemme think uh-bout it", "Use natural reduction."],
          ["It is not as easy as it looks.", "its nah-daz ee-zee az it looks", "Link not as and easy as."]
        ],
        shadow: "Honestly, I thought it would be easier than it looked."
      }
    }
  },
  british: {
    title: "British Accent",
    label: "British",
    voice: "en-GB",
    colorClass: "british",
    note: "Crisp consonants, tidy vowels, and polished phrase flow.",
    levels: {
      beginner: {
        title: "Beginner",
        focus: "Clear sounds and polite phrases",
        items: [
          ["water", "waw-ter", "Keep the t clean."],
          ["better", "beh-ter", "Pronounce both syllables neatly."],
          ["Could I have a cup of tea?", "could-eye hav a cup of tea", "Keep the phrase light and polite."]
        ],
        shadow: "Could I have a cup of tea before we begin?"
      },
      intermediate: {
        title: "Intermediate",
        focus: "Vowel shape and controlled rhythm",
        items: [
          ["rather", "rah-thuh", "Open the first vowel."],
          ["Would you mind repeating that?", "wood you mind ruh-pee-ting that", "Stress mind and repeating."],
          ["That is quite interesting.", "that is kwite in-truh-sting", "Keep quite crisp."]
        ],
        shadow: "Would you mind repeating that last sentence, please?"
      },
      advanced: {
        title: "Advanced",
        focus: "Fluent phrasing and confident delivery",
        items: [
          ["particularly", "puh-tik-yuh-luh-lee", "Keep the middle compact."],
          ["I would rather not say.", "eye wood rah-thuh not say", "Use calm, even stress."],
          ["It was absolutely brilliant.", "it wuz ab-suh-loot-lee bril-yunt", "Stress absolutely and brilliant."]
        ],
        shadow: "It was absolutely brilliant, though rather unexpected."
      }
    }
  }
};

const dailyPlan = [
  "Warm up with five clear words.",
  "Complete one accent lesson.",
  "Use Listen twice and repeat immediately.",
  "Shadow one full sentence at natural speed.",
  "Mark your practice complete."
];

const dailyChallenges = [
  {
    id: "listen-repeat",
    title: "Listen and Repeat",
    detail: "Listen to one target phrase and repeat it three times.",
    xp: challengeXp
  },
  {
    id: "shadow-sentence",
    title: "Shadow One Sentence",
    detail: "Copy the rhythm of one full American or British sentence.",
    xp: challengeXp
  },
  {
    id: "review-misses",
    title: "Review Tricky Words",
    detail: "Practice two words that felt difficult this week.",
    xp: challengeXp
  }
];

const sampleScoreHistory = [
  { label: "Mon", pronunciation: 68, fluency: 64, clarity: 70 },
  { label: "Tue", pronunciation: 71, fluency: 67, clarity: 73 },
  { label: "Wed", pronunciation: 74, fluency: 70, clarity: 76 },
  { label: "Thu", pronunciation: 78, fluency: 74, clarity: 80 },
  { label: "Fri", pronunciation: 82, fluency: 78, clarity: 84 },
  { label: "Sat", pronunciation: 85, fluency: 81, clarity: 88 },
  { label: "Sun", pronunciation: 88, fluency: 84, clarity: 91 }
];

const achievementBadges = [
  { id: "first-recording", title: "First Recording", detail: "Saved your first voice practice", icon: "mic", tier: "bronze" },
  { id: "five-sessions", title: "5 Sessions Completed", detail: "Built a steady practice habit", icon: "spark", tier: "silver" },
  { id: "ten-sessions", title: "10 Sessions Completed", detail: "Reached a serious practice rhythm", icon: "bolt", tier: "gold" },
  { id: "american-beginner", title: "American Accent Beginner", detail: "Completed the beginner American lesson", icon: "us", tier: "bronze" },
  { id: "british-beginner", title: "British Accent Beginner", detail: "Completed the beginner British lesson", icon: "uk", tier: "bronze" }
];

const recentActivityItems = [
  { time: "Today", title: "AI Coach pronunciation session", detail: "Practiced schedule, world, and thought", xp: "+25 XP" },
  { time: "Yesterday", title: "Daily challenge completed", detail: "Shadowed a beginner conversation phrase", xp: "+15 XP" },
  { time: "This week", title: "Clarity score improved", detail: "Moved from 84% to 91% on sample trend", xp: "+10 XP" }
];

const coachPhrases = [
  {
    id: "american-water",
    accent: "American",
    lang: "en-US",
    phrase: "Can I get some water?",
    tip: "Keep Can I connected and make water sound relaxed."
  },
  {
    id: "american-coffee",
    accent: "American",
    lang: "en-US",
    phrase: "I am going to grab coffee.",
    tip: "Let going to become smooth and stress grab coffee."
  },
  {
    id: "british-tea",
    accent: "British",
    lang: "en-GB",
    phrase: "Could I have a cup of tea?",
    tip: "Keep the t in tea clear and the phrase polite."
  },
  {
    id: "british-lovely",
    accent: "British",
    lang: "en-GB",
    phrase: "That is a lovely idea.",
    tip: "Keep lovely light and stress lovely idea."
  }
];

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function getUsers() {
  return readJson(usersKey, {});
}

function saveUsers(users) {
  return writeJson(usersKey, users);
}

function getCurrentEmail() {
  try {
    return localStorage.getItem(sessionKey);
  } catch {
    return null;
  }
}

function setCurrentEmail(email) {
  try {
    localStorage.setItem(sessionKey, email);
    return true;
  } catch {
    return false;
  }
}

function getCurrentUser() {
  const email = getCurrentEmail();
  if (!email) return null;

  const users = getUsers();
  if (!users[email]) return null;

  users[email] = normalizeUser(users[email]);
  saveUsers(users);
  return users[email];
}

function defaultUser(name, email, password) {
  return {
    name,
    email,
    password,
    joined: new Date().toISOString(),
    completedLessons: {},
    practiceSessions: 0,
    streak: 0,
    lastPracticeDate: "",
    dailyDone: {},
    xp: 0,
    challengeDone: {},
    recordings: {},
    coachSessions: []
  };
}

function normalizeUser(user) {
  return {
    ...user,
    completedLessons: user.completedLessons || {},
    practiceSessions: user.practiceSessions || 0,
    streak: user.streak || 0,
    lastPracticeDate: user.lastPracticeDate || "",
    dailyDone: user.dailyDone || {},
    xp: user.xp || 0,
    challengeDone: user.challengeDone || {},
    recordings: user.recordings || {},
    coachSessions: Array.isArray(user.coachSessions) ? user.coachSessions : []
  };
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayKey() {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return date.toISOString().slice(0, 10);
}

function updateCurrentUser(updater) {
  const email = getCurrentEmail();
  if (!email) return false;

  const users = getUsers();
  users[email] = updater(normalizeUser(users[email]));
  return saveUsers(users);
}

function lessonId(accent, level) {
  return `${accent}-${level}`;
}

function recordingKey(accent, level) {
  return `recording-${accent}-${level}`;
}

function getLessonRecording(accent, level) {
  const user = getCurrentUser();
  return user?.recordings?.[recordingKey(accent, level)] || null;
}

function completedCount(user = getCurrentUser()) {
  return user ? Object.values(user.completedLessons).filter(Boolean).length : 0;
}

function totalLessons() {
  return Object.keys(lessons).length * lessonLevels.length;
}

function userLevel(user = getCurrentUser()) {
  return Math.floor((user?.xp || 0) / 250) + 1;
}

function xpIntoLevel(user = getCurrentUser()) {
  return (user?.xp || 0) % 250;
}

function earnedBadges(user = getCurrentUser()) {
  if (!user) return [];

  const badges = [];
  if (completedCount(user) >= 1) badges.push(["First Lesson", "Complete your first lesson"]);
  if (completedCount(user) >= 3) badges.push(["Accent Explorer", "Complete three lessons"]);
  if (completedCount(user) >= totalLessons()) badges.push(["AccentFlow Pro", "Complete every lesson"]);
  if (user.streak >= 3) badges.push(["Streak Starter", "Practice three days in a row"]);
  if (user.practiceSessions >= 5) badges.push(["Practice Builder", "Finish five practice sessions"]);
  if ((user.xp || 0) >= 500) badges.push(["XP Climber", "Earn 500 XP"]);

  return badges;
}

function leaderboardRows() {
  return Object.values(getUsers())
    .map(normalizeUser)
    .sort((a, b) => (b.xp || 0) - (a.xp || 0))
    .slice(0, 10);
}

function userScoreHistory(user = getCurrentUser()) {
  const sessions = [...(user?.coachSessions || [])]
    .filter((session) => session?.scores || session?.pronunciationScore !== undefined)
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    .slice(-7);

  if (!sessions.length) return sampleScoreHistory;

  return sessions.map((session) => {
    const date = new Date(session.createdAt);
    const label = date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    return {
      label,
      pronunciation: session.scores?.pronunciation ?? session.pronunciationScore,
      fluency: session.scores?.fluency ?? session.fluencyScore,
      clarity: session.scores?.clarity ?? session.clarityScore
    };
  });
}

function averageScore(key, user = getCurrentUser()) {
  const scoreKey = `${key}Score`;
  const sessions = (user?.coachSessions || []).filter((session) => session?.scores?.[key] !== undefined || session?.[scoreKey] !== undefined);
  const source = sessions.length ? sessions.map((session) => ({
    [key]: session.scores?.[key] ?? session[scoreKey]
  })) : sampleScoreHistory;
  const total = source.reduce((sum, item) => sum + item[key], 0);
  return Math.round(total / source.length);
}

function chartPoints(key, history = sampleScoreHistory) {
  const width = 640;
  const height = 230;
  const paddingX = 28;
  const paddingY = 24;
  const minScore = 55;
  const maxScore = 95;
  const step = history.length > 1 ? (width - paddingX * 2) / (history.length - 1) : 0;

  return history.map((item, index) => {
    const x = history.length > 1 ? paddingX + index * step : width / 2;
    const normalized = (item[key] - minScore) / (maxScore - minScore);
    const y = height - paddingY - normalized * (height - paddingY * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
}

function chartPointData(key, history = sampleScoreHistory) {
  const width = 640;
  const height = 230;
  const paddingX = 28;
  const paddingY = 24;
  const minScore = 55;
  const maxScore = 95;
  const step = history.length > 1 ? (width - paddingX * 2) / (history.length - 1) : 0;

  return history.map((item, index) => {
    const x = history.length > 1 ? paddingX + index * step : width / 2;
    const normalized = (item[key] - minScore) / (maxScore - minScore);
    const y = height - paddingY - normalized * (height - paddingY * 2);
    return { x, y, label: item.label, score: item[key] };
  });
}

function chartPath(key, history = sampleScoreHistory) {
  const points = chartPointData(key, history);
  if (!points.length) return "";

  return points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x.toFixed(1)} ${point.y.toFixed(1)}`;

    const previous = points[index - 1];
    const controlX = ((previous.x + point.x) / 2).toFixed(1);
    return `${path} C ${controlX} ${previous.y.toFixed(1)}, ${controlX} ${point.y.toFixed(1)}, ${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
  }, "");
}

function chartMarkers(key, className, history = sampleScoreHistory) {
  return chartPointData(key, history).map((point) => `
    <circle class="chart-point ${className}" cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="5">
      <title>${point.label}: ${point.score}%</title>
    </circle>
  `).join("");
}

function formatActivityTime(dateValue) {
  const date = new Date(dateValue);
  const today = todayKey();
  const yesterday = yesterdayKey();
  const key = date.toISOString().slice(0, 10);

  if (key === today) return "Today";
  if (key === yesterday) return "Yesterday";
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function recentCoachActivity(user = getCurrentUser()) {
  const sessions = [...(user?.coachSessions || [])]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3);

  if (!sessions.length) return recentActivityItems;

  return sessions.map((session) => {
    const scores = {
      pronunciation: session.scores?.pronunciation ?? session.pronunciationScore ?? 0,
      fluency: session.scores?.fluency ?? session.fluencyScore ?? 0,
      clarity: session.scores?.clarity ?? session.clarityScore ?? 0
    };
    const average = Math.round(((scores.pronunciation || 0) + (scores.fluency || 0) + (scores.clarity || 0)) / 3);
    const words = session.wordsToImprove?.length ? ` Improve: ${session.wordsToImprove.join(", ")}.` : "";
    const said = session.spokenText ? `Said: "${session.spokenText}".${words}` : `No clear speech detected.${words}`;
    return {
      time: formatActivityTime(session.createdAt),
      title: `Recorded "${session.targetPhrase}"`,
      detail: said,
      xp: `${average}% avg`
    };
  });
}

function hasRecording(user) {
  return Object.values(user.recordings || {}).some((recording) => recording?.audio) || Boolean((user.coachSessions || []).length);
}

function isAchievementUnlocked(user, id) {
  const completed = user.completedLessons || {};

  if (id === "first-recording") return hasRecording(user);
  if (id === "five-sessions") return (user.practiceSessions || 0) >= 5;
  if (id === "ten-sessions") return (user.practiceSessions || 0) >= 10;
  if (id === "american-beginner") return Boolean(completed["american-beginner"]);
  if (id === "british-beginner") return Boolean(completed["british-beginner"]);

  return false;
}

function routeTo(route) {
  stopActiveRecording();
  stopCoachSession();
  if (window.location.hash === `#${route}`) {
    render();
    return;
  }
  window.location.hash = route;
  render();
}

function cleanHome() {
  stopActiveRecording();
  stopCoachSession();
  history.pushState(null, "", `${window.location.origin}${window.location.pathname}`);
  render();
}

function speak(text, voiceLang) {
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = voiceLang;
  utterance.rate = 0.84;
  window.speechSynthesis.speak(utterance);
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function setRecordingStatus(message) {
  const status = app.querySelector("[data-recording-status]");
  if (status) status.textContent = message;
}

function stopCoachSession() {
  if (!coachRecording) return;
  window.clearInterval(coachRecording.timer);
  try {
    coachRecording.recognition?.stop();
  } catch {
    // Speech recognition may already be stopped by the browser.
  }
  try {
    if (coachRecording.recorder?.state && coachRecording.recorder.state !== "inactive") {
      coachRecording.recorder.onstop = null;
      coachRecording.recorder.stop();
    }
  } catch {
    // MediaRecorder may already be inactive.
  }
  coachRecording.stream?.getTracks().forEach((track) => track.stop());
  coachRecording = null;
}

function stopActiveRecording() {
  if (!activeRecording) return;

  try {
    if (activeRecording.recognition) activeRecording.recognition.stop();
  } catch {
    // Recognition can already be stopped by the browser.
  }

  if (activeRecording.recorder?.state && activeRecording.recorder.state !== "inactive") {
    activeRecording.recorder.stop();
    return;
  }

  activeRecording.stream?.getTracks().forEach((track) => track.stop());
  activeRecording = null;
}

function updateRecordingButtons(isRecording) {
  const recordButton = app.querySelector("[data-record-lesson]");
  const stopButton = app.querySelector("[data-stop-lesson]");
  const playbackButton = app.querySelector("[data-play-lesson]");

  if (recordButton) recordButton.disabled = isRecording;
  if (stopButton) stopButton.disabled = !isRecording;
  if (playbackButton) playbackButton.disabled = isRecording || !playbackButton.dataset.hasRecording;
}

async function startLessonRecording(accent, level, targetPhrase, voiceLang) {
  if (activeRecording) {
    setRecordingStatus("A recording is already in progress. Tap Stop before starting again.");
    return;
  }

  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    setRecordingStatus("Recording is not supported in this browser. Try Chrome, Edge, or Safari on localhost.");
    return;
  }

  try {
    const routeAtStart = lessonId(accent, level);
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = SpeechRecognition ? new SpeechRecognition() : null;
    const chunks = [];
    const speech = {
      available: Boolean(recognition),
      transcript: "",
      error: ""
    };

    if (recognition) {
      recognition.lang = voiceLang;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onresult = (event) => {
        speech.transcript = event.results[0][0].transcript;
      };
      recognition.onerror = () => {
        speech.error = "Speech-to-text could not hear that clearly.";
      };
    }

    recorder.ondataavailable = (event) => {
      if (event.data.size) chunks.push(event.data);
    };

    recorder.onstop = async () => {
      const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
      const dataUrl = await blobToDataUrl(blob);
      const key = recordingKey(accent, level);
      const feedback = speech.transcript ? comparePronunciation(targetPhrase, speech.transcript) : null;

      const saved = updateCurrentUser((user) => {
        user.recordings[key] = {
          audio: dataUrl,
          type: blob.type,
          savedAt: new Date().toISOString(),
          target: targetPhrase,
          transcript: speech.transcript,
          feedback,
          speechAvailable: speech.available,
          speechError: speech.error
        };
        return user;
      });

      stream.getTracks().forEach((track) => track.stop());
      activeRecording = null;
      if (!saved) {
        if (window.location.hash.replace("#", "") === routeAtStart) {
          setRecordingStatus("Recording finished, but local storage is full. Playback and scoring were not saved.");
          updateRecordingButtons(false);
        }
        return;
      }

      if (window.location.hash.replace("#", "") === routeAtStart) {
        setRecordingStatus("Saved. Tap Playback to hear your pronunciation.");
        const playbackButton = app.querySelector("[data-play-lesson]");
        if (playbackButton) {
          playbackButton.dataset.hasRecording = "true";
          playbackButton.disabled = false;
        }
        updateRecordingButtons(false);
        renderRecordingFeedback(getLessonRecording(accent, level), targetPhrase);
      }
      recordPracticeSession();
    };

    activeRecording = { recorder, recognition, stream };
    recorder.start();
    if (recognition) recognition.start();
    setRecordingStatus("Recording... say the phrase clearly, then tap Stop. Speech-to-text is listening too.");
    updateRecordingButtons(true);
  } catch {
    setRecordingStatus("Microphone access was blocked or unavailable. Allow the microphone and try again.");
    updateRecordingButtons(false);
  }
}

function stopLessonRecording() {
  if (activeRecording?.recognition) {
    try {
      activeRecording.recognition.stop();
    } catch {
      // Recognition may already be stopped by the browser.
    }
  }

  if (activeRecording?.recorder && activeRecording.recorder.state !== "inactive") {
    activeRecording.recorder.stop();
    setRecordingStatus("Saving your recording...");
  }
}

function playLessonRecording(accent, level) {
  const recording = getLessonRecording(accent, level);

  if (!recording?.audio) {
    setRecordingStatus("No recording yet. Record your pronunciation first.");
    return;
  }

  const audio = new Audio(recording.audio);
  audio.play();
  setRecordingStatus("Playing your saved recording.");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function recordingFeedbackMarkup(recording, targetPhrase) {
  if (!recording) {
    return `
      <section class="pronunciation-score empty">
        <strong>Pronunciation score</strong>
        <p>Record your voice to see accuracy, missed words, and a short improvement tip.</p>
      </section>
    `;
  }

  if (!recording.speechAvailable) {
    return `
      <section class="pronunciation-score empty">
        <strong>Pronunciation score unavailable</strong>
        <p>Your recording was saved, but this browser does not support speech-to-text scoring.</p>
      </section>
    `;
  }

  if (!recording.transcript) {
    return `
      <section class="pronunciation-score empty">
        <strong>Pronunciation score unavailable</strong>
        <p>${escapeHtml(recording.speechError || "Speech-to-text could not detect the phrase. Try again slowly in a quiet space.")}</p>
      </section>
    `;
  }

  const feedback = recording.feedback || comparePronunciation(targetPhrase, recording.transcript);

  return `
    <section class="pronunciation-score">
      <div class="score-line">
        <strong>${feedback.score}% accuracy</strong>
        <span>I heard: "${escapeHtml(recording.transcript)}"</span>
      </div>
      <div class="word-feedback">
        ${feedback.words.map((item) => `
          <span class="${item.isMatch ? "word-ok" : "word-miss"}">${escapeHtml(item.word)}</span>
        `).join("")}
      </div>
      <p>${escapeHtml(feedback.advice)}</p>
    </section>
  `;
}

function renderRecordingFeedback(recording, targetPhrase) {
  const feedback = app.querySelector("[data-recording-feedback]");
  if (feedback) {
    feedback.innerHTML = recordingFeedbackMarkup(recording, targetPhrase);
  }
}

function applyPracticeSession(user) {
  const today = todayKey();
  const yesterday = yesterdayKey();

  if (user.lastPracticeDate !== today) {
    user.streak = user.lastPracticeDate === yesterday ? user.streak + 1 : 1;
    user.lastPracticeDate = today;
  }

  user.practiceSessions += 1;
  return user;
}

function recordPracticeSession() {
  updateCurrentUser((user) => applyPracticeSession(user));
}

function saveCoachSession(session) {
  return updateCurrentUser((user) => {
    user.coachSessions = [session, ...(user.coachSessions || [])].slice(0, 50);
    return applyPracticeSession(user);
  });
}

function normalizeWords(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, "")
    .split(/\s+/)
    .filter(Boolean);
}

function comparePronunciation(target, spoken) {
  const targetWords = normalizeWords(target);
  const spokenWords = normalizeWords(spoken);
  let matched = 0;
  let spokenIndex = 0;

  const words = targetWords.map((word) => {
    const heard = spokenWords[spokenIndex];
    const nextHeard = spokenWords[spokenIndex + 1];
    const isMatch = heard === word || nextHeard === word;

    if (isMatch) {
      matched += 1;
      spokenIndex += nextHeard === word ? 2 : 1;
    }

    return { word, isMatch };
  });

  const score = targetWords.length ? Math.round((matched / targetWords.length) * 100) : 0;
  const missed = words.filter((item) => !item.isMatch).map((item) => item.word);
  const advice = missed.length
    ? `Practice these words slowly: ${missed.join(", ")}. Then say the full phrase again with steady rhythm.`
    : "Great match. Now repeat it a little faster while keeping the same clear sounds.";

  return { score, words, missed, advice };
}

function coachSpeechAnalysis(target, spoken, durationSeconds = 0, confidence = 0) {
  const base = comparePronunciation(target, spoken);
  const targetWords = normalizeWords(target);
  const spokenWords = normalizeWords(spoken);
  const expectedSeconds = Math.max(2, targetWords.length * 0.62);
  const durationDiff = Math.abs(durationSeconds - expectedSeconds);
  const paceScore = Math.max(45, Math.round(100 - durationDiff * 13));
  const completionScore = base.score;
  const extraWordPenalty = Math.min(25, Math.max(0, spokenWords.length - targetWords.length) * 6);
  const confidenceScore = confidence ? Math.round(confidence * 100) : completionScore;
  const pronunciation = Math.max(0, Math.min(100, completionScore - extraWordPenalty));
  const fluency = spokenWords.length ? Math.max(0, Math.min(100, Math.round(paceScore * 0.45 + completionScore * 0.55))) : 0;
  const clarity = spokenWords.length ? Math.max(0, Math.min(100, Math.round(confidenceScore * 0.5 + completionScore * 0.5))) : 0;
  const rhythm = spokenWords.length ? Math.max(0, Math.min(100, Math.round(paceScore * 0.7 + completionScore * 0.3))) : 0;
  const stress = spokenWords.length ? Math.max(0, Math.min(100, Math.round(pronunciation * 0.55 + clarity * 0.45 - Math.min(12, base.missed.length * 4)))) : 0;
  const missed = base.missed;
  const extraWords = spokenWords.filter((word) => !targetWords.includes(word));
  const areaScores = [
    { key: "pronunciation", label: "Pronunciation", score: pronunciation },
    { key: "fluency", label: "Fluency", score: fluency },
    { key: "clarity", label: "Clarity", score: clarity },
    { key: "rhythm", label: "Speaking Rhythm", score: rhythm },
    { key: "stress", label: "Word Stress", score: stress }
  ];
  const strongestArea = [...areaScores].sort((a, b) => b.score - a.score)[0];
  const weakestArea = [...areaScores].sort((a, b) => a.score - b.score)[0];
  const topWords = [...new Set([...missed, ...extraWords, ...targetWords.filter((word) => word.length > 4)])].slice(0, 3);
  const practiceWords = topWords.length ? topWords : targetWords.slice(0, 3);
  const customPracticeSentence = practiceWords.length
    ? `I will say ${practiceWords.join(", ")} clearly with steady rhythm.`
    : target;

  let feedback = "Excellent match. Your words aligned with the target phrase, and the pacing was controlled. Repeat it once more at a natural conversation speed while keeping the same clear sounds.";
  if (!spokenWords.length) {
    feedback = "I could not detect speech from the recording. Check that microphone access is allowed, move closer to the microphone, and try again in a quiet space.";
  } else if (missed.length >= Math.ceil(targetWords.length / 2)) {
    feedback = `The recording missed several key words: ${missed.join(", ")}. Practice the phrase word by word first, then record the full sentence again with a slower pace.`;
  } else if (missed.length) {
    feedback = `Good attempt. Focus on ${missed.join(", ")} and make those words slightly slower and clearer before connecting the whole phrase.`;
  } else if (extraWords.length) {
    feedback = `Your target words were present, but extra words were detected: ${extraWords.join(", ")}. Try recording only the target phrase for a cleaner score.`;
  } else if (durationDiff > 1.8) {
    feedback = "The words matched well, but the timing sounded uneven. Try shadowing the Listen button once, then record with the same rhythm.";
  }

  return {
    ...base,
    spokenWords,
    extraWords,
    durationSeconds,
    scores: { pronunciation, fluency, clarity, rhythm, stress },
    areaScores,
    strongestArea,
    weakestArea,
    topWords,
    customPracticeSentence,
    feedback,
    engine: "browser-fallback"
  };
}

const aiCoachEngines = {
  async api() {
    return null;
  },
  async browserFallback({ targetPhrase, spokenText, durationSeconds, confidence }) {
    return coachSpeechAnalysis(targetPhrase, spokenText, durationSeconds, confidence);
  }
};

async function runAccentCoachAnalysis(input) {
  try {
    const apiResult = await aiCoachEngines.api(input);
    if (apiResult) return { ...apiResult, engine: apiResult.engine || "ai-api" };
  } catch {
    // Future API integrations should never block local coaching.
  }
  return aiCoachEngines.browserFallback(input);
}

function coachComparisonMarkup(analysis, expected, spoken) {
  return `
    <div class="coach-comparison">
      <div>
        <span>Expected phrase</span>
        <strong>${escapeHtml(expected)}</strong>
      </div>
      <div>
        <span>What you said</span>
        <strong>${spoken ? escapeHtml(spoken) : "No speech detected"}</strong>
      </div>
      <div class="coach-word-results" aria-label="Word comparison">
        ${analysis.words.map((item) => `
          <span class="${item.isMatch ? "word-ok" : "word-miss"}">${escapeHtml(item.word)}</span>
        `).join("")}
        ${analysis.extraWords.map((word) => `
          <span class="word-miss">${escapeHtml(word)}</span>
        `).join("")}
      </div>
    </div>
  `;
}

function microphoneHelpMessage(error) {
  if (error?.name === "NotAllowedError" || error?.name === "SecurityError") {
    return "Microphone access is blocked. Click the lock or site settings icon in your browser address bar, allow Microphone for this site, then reload AccentFlow and try again.";
  }
  if (error?.name === "NotFoundError") {
    return "No microphone was found. Connect a microphone or choose an input device in your browser settings, then try again.";
  }
  return "Could not start the microphone. Make sure this page is open on localhost or HTTPS, allow microphone access, and try again.";
}

function markLessonComplete(accent, level) {
  let earnedXp = false;

  updateCurrentUser((user) => {
    const id = lessonId(accent, level);
    if (!user.completedLessons[id]) {
      user.completedLessons[id] = true;
      user.xp += lessonXp;
      earnedXp = true;
    }
    return user;
  });

  if (earnedXp) {
    recordPracticeSession();
  }

  lessonView(accent, level);
}

function logout() {
  stopActiveRecording();
  stopCoachSession();
  try {
    localStorage.removeItem(sessionKey);
  } catch {
    // If storage is blocked, rendering home is still the safest fallback.
  }
  cleanHome();
}

function shell(content, options = {}) {
  const user = getCurrentUser();
  const backButton = options.back ? `<button class="ghost-button" type="button" data-home>Back Home</button>` : "";
  const dashboardButton = user ? `<button class="ghost-button" type="button" data-route="dashboard">Dashboard</button>` : "";
  const aboutButton = `<button class="ghost-button" type="button" data-route="about">About</button>`;
  const helpButton = `<button class="ghost-button" type="button" data-route="help">Help</button>`;
  const authArea = user
    ? `<span class="profile-pill">${user.name.slice(0, 1).toUpperCase()}</span><button class="ghost-button" type="button" data-logout>Logout</button>`
    : `<button class="ghost-button" type="button" data-route="login">Login</button>`;

  app.className = options.className || "app-shell";
  app.innerHTML = `
    <div class="page-frame">
      <header class="topbar">
        <button class="brand-button" type="button" data-home>AccentFlow</button>
        <nav class="top-actions" aria-label="Main navigation">
          ${backButton}
          ${dashboardButton}
          ${aboutButton}
          ${helpButton}
          ${authArea}
        </nav>
      </header>
      ${content}
    </div>
  `;

  bindGlobalActions();
}

function bindGlobalActions() {
  app.querySelectorAll("[data-route]").forEach((button) => {
    button.addEventListener("click", () => routeTo(button.dataset.route));
  });

  app.querySelectorAll("[data-home]").forEach((button) => {
    button.addEventListener("click", cleanHome);
  });

  app.querySelectorAll("[data-logout]").forEach((button) => {
    button.addEventListener("click", logout);
  });
}

function homeView() {
  const user = getCurrentUser();
  const completed = completedCount(user);

  shell(`
    <section class="home">
      <div class="hero-copy">
        <p class="eyebrow">Version 6</p>
        <h1>AccentFlow</h1>
        <p class="subtitle">Learn American and British accents step by step</p>
        <div class="quick-stats" aria-label="App features">
          <span>${totalLessons()} lessons</span>
          <span>${user ? `${user.xp || 0} XP` : "Profiles"}</span>
          <span>Voice recording</span>
        </div>
      </div>

      <section class="choice-panel" aria-labelledby="choose-title">
        <h2 id="choose-title">${user ? `Welcome, ${user.name}` : "Start your profile"}</h2>
        ${user ? loggedInHome() : guestHome()}
      </section>
    </section>
    ${launchLinksView()}
  `);
}

function launchLinksView() {
  return `
    <section class="launch-links" aria-label="Launch information">
      <button type="button" data-route="about">About</button>
      <button type="button" data-route="help">Help</button>
      <button type="button" data-route="privacy">Privacy</button>
      <button type="button" data-route="terms">Terms</button>
      <button type="button" data-route="contact">Contact</button>
    </section>
  `;
}

function guestHome() {
  return `
    <p class="panel-copy">Create a profile to save lesson progress, streaks, and daily practice sessions on this device.</p>
    <div class="accent-options">
      <button class="daily-button" type="button" data-route="signup">
        <span>
          <span class="accent-name">Sign Up</span>
          <span class="accent-note">Create your AccentFlow profile</span>
        </span>
        <span class="arrow" aria-hidden="true">></span>
      </button>
      <button class="light-option" type="button" data-route="login">Login</button>
    </div>
  `;
}

function loggedInHome() {
  return `
    <div class="accent-options">
      ${Object.entries(lessons).map(([accent, lesson]) => `
        <button class="accent-button ${lesson.colorClass}" type="button" data-route="${accent}">
          <span>
            <span class="accent-name">${lesson.title}</span>
            <span class="accent-note">${lesson.note}</span>
          </span>
          <span class="arrow" aria-hidden="true">></span>
        </button>
      `).join("")}
      <button class="daily-button" type="button" data-route="daily">
        <span>
          <span class="accent-name">Daily Practice</span>
          <span class="accent-note">Build your streak with a simple routine</span>
        </span>
        <span class="arrow" aria-hidden="true">></span>
      </button>
      <button class="coach-button" type="button" data-route="coach">
        <span>
          <span class="accent-name">AI Accent Coach</span>
          <span class="accent-note">Record your voice and get beginner-friendly feedback</span>
        </span>
        <span class="arrow" aria-hidden="true">></span>
      </button>
      <button class="light-option" type="button" data-route="challenges">Daily Challenges</button>
      <button class="light-option" type="button" data-route="leaderboard">Leaderboard</button>
    </div>
  `;
}

function authView(mode) {
  const isSignup = mode === "signup";

  shell(`
    <section class="auth-card">
      <p class="eyebrow">${isSignup ? "Create account" : "Welcome back"}</p>
      <h1>${isSignup ? "Sign Up" : "Login"}</h1>
      <form class="auth-form">
        ${isSignup ? `
          <label>
            <span>Name</span>
            <input name="name" autocomplete="name" required placeholder="Your name">
          </label>
        ` : ""}
        <label>
          <span>Email</span>
          <input name="email" type="email" autocomplete="email" required placeholder="you@example.com">
        </label>
        <label>
          <span>Password</span>
          <input name="password" type="password" autocomplete="${isSignup ? "new-password" : "current-password"}" required minlength="4" placeholder="At least 4 characters">
        </label>
        <p class="form-message" aria-live="polite"></p>
        <button class="primary-action" type="submit">${isSignup ? "Create Profile" : "Login"}</button>
      </form>
      <button class="text-link" type="button" data-route="${isSignup ? "login" : "signup"}">
        ${isSignup ? "Already have an account? Login" : "New here? Sign up"}
      </button>
    </section>
  `, { className: "app-shell auth-shell", back: true });

  app.querySelector(".auth-form").addEventListener("submit", (event) => {
    event.preventDefault();
    isSignup ? handleSignup(event.currentTarget) : handleLogin(event.currentTarget);
  });
}

function handleSignup(form) {
  const data = new FormData(form);
  const name = data.get("name").trim();
  const email = data.get("email").trim().toLowerCase();
  const password = data.get("password");
  const message = app.querySelector(".form-message");
  const users = getUsers();

  if (users[email]) {
    message.textContent = "An account with this email already exists.";
    return;
  }

  users[email] = defaultUser(name, email, password);
  if (!saveUsers(users) || !setCurrentEmail(email)) {
    message.textContent = "Could not save this profile. Local storage may be full or blocked.";
    return;
  }
  routeTo("dashboard");
}

function handleLogin(form) {
  const data = new FormData(form);
  const email = data.get("email").trim().toLowerCase();
  const password = data.get("password");
  const message = app.querySelector(".form-message");
  const user = getUsers()[email];

  if (!user || user.password !== password) {
    message.textContent = "Email or password does not match.";
    return;
  }

  if (!setCurrentEmail(email)) {
    message.textContent = "Could not start a session. Local storage may be blocked.";
    return;
  }
  routeTo("dashboard");
}

function requireUser() {
  if (getCurrentUser()) return true;
  routeTo("login");
  return false;
}

function dashboardView() {
  if (!requireUser()) return;
  const user = getCurrentUser();
  const scoreHistory = userScoreHistory(user);
  const activityItems = recentCoachActivity(user);
  const hasCoachSessions = Boolean((user.coachSessions || []).length);
  const pronunciationAverage = averageScore("pronunciation", user);
  const fluencyAverage = averageScore("fluency", user);
  const clarityAverage = averageScore("clarity", user);
  const unlockedBadges = achievementBadges.filter((badge) => isAchievementUnlocked(user, badge.id)).length;
  const level = userLevel(user);
  const levelXp = xpIntoLevel(user);
  const xpTarget = 250;
  const xpPercent = Math.min(100, Math.round((levelXp / xpTarget) * 100));

  shell(`
    <section class="dashboard ai-dashboard">
      <div class="dashboard-hero ai-dashboard-hero">
        <div>
          <p class="eyebrow">Progress Dashboard</p>
          <h1>${user.name}</h1>
          <p class="subtitle">${hasCoachSessions ? "Your AI-powered accent learning command center, built from your saved recording sessions." : "Your AI-powered accent learning command center. Sample trends appear until you complete your first recording."}</p>
          <div class="xp-system-card">
            <div>
              <span>Level ${level}</span>
              <strong>${levelXp} / ${xpTarget} XP</strong>
            </div>
            <div class="xp-progress" aria-label="XP progress toward next level">
              <span style="width: ${xpPercent}%"></span>
            </div>
            <em>${xpTarget - levelXp} XP to Level ${level + 1}</em>
          </div>
        </div>
        <div class="level-orb">
          <span>Level</span>
          <strong>${level}</strong>
          <em>${user.xp || 0} XP</em>
        </div>
      </div>

      <div class="metric-grid">
        <article class="metric-card streak-card">
          <span>Current Streak</span>
          <strong>${user.streak || 0}</strong>
          <em>days</em>
        </article>
        <article class="metric-card">
          <span>Total Sessions</span>
          <strong>${user.practiceSessions || 0}</strong>
          <em>sessions</em>
        </article>
        <article class="metric-card score-metric excellent">
          <div class="dashboard-ring excellent" style="--score: ${pronunciationAverage}; --ring-color: #2f9e6d">
            <strong>${pronunciationAverage}%</strong>
          </div>
          <span>Pronunciation Score</span>
          <em>Excellent trend</em>
        </article>
        <article class="metric-card score-metric good">
          <div class="dashboard-ring good" style="--score: ${fluencyAverage}; --ring-color: #d6a21e">
            <strong>${fluencyAverage}%</strong>
          </div>
          <span>Fluency Score</span>
          <em>Good trend</em>
        </article>
        <article class="metric-card score-metric excellent">
          <div class="dashboard-ring excellent" style="--score: ${clarityAverage}; --ring-color: #2f9e6d">
            <strong>${clarityAverage}%</strong>
          </div>
          <span>Clarity Score</span>
          <em>Excellent trend</em>
        </article>
      </div>

      <section class="analytics-panel">
        <div class="panel-heading-row">
          <div>
            <p class="lesson-kicker">Score improvement</p>
            <h3>${hasCoachSessions ? "Saved recording score trend" : "Weekly AI scoring trend"}</h3>
          </div>
          <span>${scoreHistory[0].label} to ${scoreHistory[scoreHistory.length - 1].label}</span>
        </div>

        <div class="chart-wrap">
          <svg class="score-chart" viewBox="0 0 640 230" role="img" aria-label="Score improvement over time">
            <defs>
              <linearGradient id="pronunciationGradient" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stop-color="#4f3f72" />
                <stop offset="100%" stop-color="#8d6bd1" />
              </linearGradient>
              <linearGradient id="fluencyGradient" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stop-color="#d6a21e" />
                <stop offset="100%" stop-color="#f3c75c" />
              </linearGradient>
              <linearGradient id="clarityGradient" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stop-color="#2f9e6d" />
                <stop offset="100%" stop-color="#6ee0a5" />
              </linearGradient>
            </defs>
            <g class="chart-grid">
              <line x1="28" y1="38" x2="612" y2="38" />
              <line x1="28" y1="85" x2="612" y2="85" />
              <line x1="28" y1="132" x2="612" y2="132" />
              <line x1="28" y1="179" x2="612" y2="179" />
            </g>
            <path class="chart-line pronunciation-line" d="${chartPath("pronunciation", scoreHistory)}" />
            <path class="chart-line fluency-line" d="${chartPath("fluency", scoreHistory)}" />
            <path class="chart-line clarity-line" d="${chartPath("clarity", scoreHistory)}" />
            <g class="chart-points">
              ${chartMarkers("pronunciation", "pronunciation-point", scoreHistory)}
              ${chartMarkers("fluency", "fluency-point", scoreHistory)}
              ${chartMarkers("clarity", "clarity-point", scoreHistory)}
            </g>
            <g class="chart-labels">
              ${scoreHistory.map((item, index) => {
                const x = scoreHistory.length > 1 ? 28 + index * ((640 - 56) / (scoreHistory.length - 1)) : 320;
                return `<text x="${x.toFixed(1)}" y="218">${item.label}</text>`;
              }).join("")}
            </g>
          </svg>
        </div>

        <div class="chart-legend">
          <span class="pronunciation-dot">Pronunciation</span>
          <span class="fluency-dot">Fluency</span>
          <span class="clarity-dot">Clarity</span>
        </div>
      </section>

      <section class="achievements-panel">
        <div class="panel-heading-row">
          <div>
            <p class="lesson-kicker">Achievements</p>
            <h3>${unlockedBadges} of ${achievementBadges.length} badges unlocked</h3>
          </div>
          <span>Portfolio-ready milestones</span>
        </div>
        <div class="achievement-grid">
          ${achievementBadges.map((badge) => {
            const unlocked = isAchievementUnlocked(user, badge.id);
            return `
              <article class="achievement-card ${unlocked ? `unlocked ${badge.tier}` : "locked"}">
                <div class="achievement-icon ${badge.icon}"></div>
                <span>${unlocked ? badge.tier : "Locked"}</span>
                <strong>${badge.title}</strong>
                <em>${badge.detail}</em>
              </article>
            `;
          }).join("")}
        </div>
      </section>

      <section class="dashboard-lower-grid">
        <article class="daily-challenge-card">
          <p class="lesson-kicker">Daily Challenge</p>
          <h3>Shadow one complete phrase</h3>
          <p>Record a clean take, replay it, and compare your pronunciation to the target phrase.</p>
          <div class="challenge-reward">
            <span>Today</span>
            <strong>+${challengeXp} XP</strong>
          </div>
          <button class="primary-action" type="button" data-route="challenges">Start Challenge</button>
        </article>

        <article class="activity-panel">
          <div class="panel-heading-row compact">
            <div>
              <p class="lesson-kicker">Recent Activity</p>
              <h3>Learning timeline</h3>
            </div>
          </div>
          <div class="activity-timeline">
            ${activityItems.map((item) => `
              <div class="activity-item">
                <span>${item.time}</span>
                <div>
                  <strong>${escapeHtml(item.title)}</strong>
                  <p>${escapeHtml(item.detail)}</p>
                </div>
                <em>${escapeHtml(item.xp)}</em>
              </div>
            `).join("")}
          </div>
        </article>
      </section>

      <section class="dashboard-actions">
        <button class="primary-action" type="button" data-route="coach">Open AI Accent Coach</button>
        <button class="coach-inline" type="button" data-route="challenges">Daily Challenges</button>
        <button class="light-option" type="button" data-route="leaderboard">View Leaderboard</button>
      </section>
    </section>
  `, { className: "app-shell lesson" });
}

function accentView(accent) {
  if (!requireUser()) return;
  const lesson = lessons[accent] || lessons.american;
  const user = getCurrentUser();

  shell(`
    <section class="lesson-panel">
      <div class="lesson-top">
        <div>
          <p class="lesson-kicker">${lesson.label} path</p>
          <h2>${lesson.title}</h2>
          <p class="lesson-intro">${lesson.note}</p>
        </div>
      </div>

      <div class="level-grid">
        ${lessonLevels.map((level) => {
          const levelKey = level.toLowerCase();
          const complete = user.completedLessons[lessonId(accent, levelKey)];
          return `
            <button class="level-card" type="button" data-route="${accent}-${levelKey}">
              <span>${complete ? "Completed" : "Lesson"}</span>
              <strong>${level}</strong>
              <em>${lesson.levels[levelKey].focus}</em>
            </button>
          `;
        }).join("")}
      </div>
    </section>
  `, { className: "app-shell lesson", back: true });
}

function lessonView(accent, level) {
  if (!requireUser()) return;
  const accentData = lessons[accent] || lessons.american;
  const levelData = accentData.levels[level] || accentData.levels.beginner;
  const isComplete = Boolean(getCurrentUser().completedLessons[lessonId(accent, level)]);
  const savedRecording = getLessonRecording(accent, level);

  shell(`
    <section class="lesson-panel">
      <div class="lesson-top">
        <div>
          <p class="lesson-kicker">${accentData.label} ${levelData.title}</p>
          <h2>${levelData.focus}</h2>
          <p class="lesson-intro">Practice pronunciation, common phrases, and shadowing. Use Listen, repeat aloud, then mark the lesson complete.</p>
        </div>
      </div>

      <div class="practice-stack">
        <section class="lesson-section">
          <h3>Practice Examples</h3>
          <ul class="lesson-list">
            ${levelData.items.map(([word, example, hint]) => `
              <li>
                <div>
                  <span class="word">${word}</span>
                  <span class="example">${example}</span>
                  <span class="hint">${hint}</span>
                </div>
                <button class="listen-button" type="button" data-say="${word}" data-lang="${accentData.voice}">Listen</button>
              </li>
            `).join("")}
          </ul>
        </section>

        <section class="audio-section compact-audio">
          <div>
            <p class="lesson-kicker">Shadowing practice</p>
            <h3>Listen and copy the rhythm</h3>
          </div>
          <div class="audio-grid">
            <button class="audio-card" type="button" data-say="${levelData.shadow}" data-lang="${accentData.voice}">
              <span>${accentData.label}</span>
              <strong>${levelData.shadow}</strong>
              <em>Listen</em>
            </button>
          </div>
        </section>

        <section class="recording-section">
          <div>
            <p class="lesson-kicker">Voice recording practice</p>
            <h3>Listen, record, replay</h3>
            <p class="recording-target">Target phrase: <strong>${levelData.shadow}</strong></p>
          </div>
          <div class="recording-steps">
            <button class="listen-button" type="button" data-say="${levelData.shadow}" data-lang="${accentData.voice}">Listen</button>
            <button class="record-action" type="button" data-record-lesson>Record</button>
            <button class="stop-action" type="button" data-stop-lesson disabled>Stop</button>
            <button class="playback-action" type="button" data-play-lesson data-has-recording="${savedRecording ? "true" : ""}" ${savedRecording ? "" : "disabled"}>Playback</button>
          </div>
          <p class="recording-status" data-recording-status>
            ${savedRecording ? "Saved recording ready. Tap Playback to review it." : "No recording yet. Listen first, then record your pronunciation."}
          </p>
          <div data-recording-feedback>
            ${recordingFeedbackMarkup(savedRecording, levelData.shadow)}
          </div>
        </section>

        <button class="coach-inline" type="button" data-coach-phrase="${levelData.shadow}" data-coach-lang="${accentData.voice}">
          Coach this phrase
        </button>

        <button class="primary-action" type="button" data-complete="${accent}-${level}">
          ${isComplete ? "Lesson Completed" : "Mark Lesson Complete"}
        </button>
      </div>
    </section>
  `, { className: "app-shell lesson", back: true });

  app.querySelectorAll("[data-say]").forEach((button) => {
    button.addEventListener("click", () => {
      speak(button.dataset.say, button.dataset.lang);
      recordPracticeSession();
    });
  });

  app.querySelector("[data-complete]").addEventListener("click", () => markLessonComplete(accent, level));

  app.querySelector("[data-record-lesson]").addEventListener("click", () => startLessonRecording(accent, level, levelData.shadow, accentData.voice));
  app.querySelector("[data-stop-lesson]").addEventListener("click", stopLessonRecording);
  app.querySelector("[data-play-lesson]").addEventListener("click", () => playLessonRecording(accent, level));

  app.querySelector("[data-coach-phrase]").addEventListener("click", (event) => {
    const phrase = encodeURIComponent(event.currentTarget.dataset.coachPhrase);
    const lang = encodeURIComponent(event.currentTarget.dataset.coachLang);
    routeTo(`coach?phrase=${phrase}&lang=${lang}`);
  });
}

function selectedCoachPhrase(route) {
  const query = route.split("?")[1] || "";
  const params = new URLSearchParams(query);
  const customPhrase = params.get("phrase");
  const customLang = params.get("lang");

  if (customPhrase) {
    return {
      id: "custom",
      accent: customLang === "en-GB" ? "British" : "American",
      lang: customLang || "en-US",
      phrase: customPhrase,
      tip: "Listen once, record once, then repeat the words that need work."
    };
  }

  return coachPhrases[0];
}

function coachView(route = "coach") {
  if (!requireUser()) return;
  const selected = selectedCoachPhrase(route);

  shell(`
    <section class="lesson-panel coach-panel coach-studio">
      <div class="coach-hero">
        <p class="lesson-kicker">AI Accent Coach</p>
        <h2>Practice your accent</h2>
        <p>Listen to the target phrase, record your voice, then get browser speech-to-text scoring based on what you actually said.</p>
      </div>

      <div class="coach-studio-grid">
        <section class="coach-mic-card">
          <button class="mic-orb" type="button" data-coach-start aria-label="Start recording">
            <span></span>
          </button>
          <p class="coach-status">Ready when you are. Tap Start Recording and say the phrase clearly.</p>
          <div class="duration-display" aria-label="Recording duration">
            <span data-coach-duration>00:00</span>
          </div>
          <div class="coach-control-row">
            <button class="record-action" type="button" data-coach-start>Start Recording</button>
            <button class="stop-action" type="button" data-coach-stop disabled>Stop Recording</button>
          </div>
        </section>

        <section class="target-card">
          <span>${selected.accent} target phrase</span>
          <strong data-target-phrase>${selected.phrase}</strong>
          <p>${selected.tip}</p>
          <button class="listen-button" type="button" data-say="${selected.phrase}" data-lang="${selected.lang}">Listen</button>
        </section>
      </div>

      <section class="lesson-section">
        <h3>Choose a practice phrase</h3>
        <div class="phrase-grid">
          ${coachPhrases.map((item) => `
            <button class="phrase-chip ${item.phrase === selected.phrase ? "active" : ""}" type="button" data-route="coach?phrase=${encodeURIComponent(item.phrase)}&lang=${item.lang}">
              ${item.accent}: ${item.phrase}
            </button>
          `).join("")}
        </div>
      </section>

      <section class="coach-scoreboard" aria-live="polite">
        <article class="coach-score-card" data-score-card="pronunciation">
          <div class="score-gauge gauge-empty" data-gauge-pronunciation style="--score: 0; --gauge-color: #9aa3b2;">
            <strong data-score-pronunciation>--</strong>
          </div>
          <span>Pronunciation Score</span>
          <em data-label-pronunciation>Waiting</em>
        </article>
        <article class="coach-score-card" data-score-card="fluency">
          <div class="score-gauge gauge-empty" data-gauge-fluency style="--score: 0; --gauge-color: #9aa3b2;">
            <strong data-score-fluency>--</strong>
          </div>
          <span>Fluency Score</span>
          <em data-label-fluency>Waiting</em>
        </article>
        <article class="coach-score-card" data-score-card="clarity">
          <div class="score-gauge gauge-empty" data-gauge-clarity style="--score: 0; --gauge-color: #9aa3b2;">
            <strong data-score-clarity>--</strong>
          </div>
          <span>Clarity Score</span>
          <em data-label-clarity>Waiting</em>
        </article>
      </section>

      <section class="coach-insights-grid" aria-live="polite">
        <article class="coach-feedback-card coach-comparison-card">
          <h3>Phrase Comparison</h3>
          <div data-coach-comparison>
            <p>Record a phrase to compare your spoken words with the target phrase.</p>
          </div>
        </article>

        <article class="coach-feedback-card">
          <h3>Words To Improve</h3>
          <ul class="words-to-improve" data-words-improve>
            <li>Record a phrase to get word suggestions.</li>
          </ul>
        </article>

        <article class="coach-feedback-card ai-feedback-panel">
          <h3>AI Feedback</h3>
          <p data-coach-feedback>Record a phrase to see detailed coaching feedback here.</p>
        </article>
      </section>

      <section class="coach-analysis-grid" aria-live="polite">
        <article class="coach-feedback-card">
          <h3>Accent Profile</h3>
          <div class="coach-area-grid" data-coach-areas>
            <span>Pronunciation</span>
            <span>Fluency</span>
            <span>Clarity</span>
            <span>Rhythm</span>
            <span>Stress</span>
          </div>
        </article>

        <article class="coach-feedback-card">
          <h3>Strongest Area</h3>
          <p data-strongest-area>Record a phrase to find your strongest area.</p>
        </article>

        <article class="coach-feedback-card">
          <h3>Weakest Area</h3>
          <p data-weakest-area>Record a phrase to find what needs the most attention.</p>
        </article>

        <article class="coach-feedback-card practice-sentence-card">
          <h3>Generated Practice Sentence</h3>
          <p data-generated-sentence>Record first, then AccentFlow will create a sentence from your mistakes.</p>
        </article>
      </section>

      <section class="practice-again-wrap">
        <button class="primary-action" type="button" data-practice-again>Practice Again</button>
      </section>
    </section>
  `, { className: "app-shell lesson", back: true });

  app.querySelectorAll("[data-say]").forEach((button) => {
    button.addEventListener("click", () => speak(button.dataset.say, button.dataset.lang));
  });

  app.querySelectorAll("[data-coach-start]").forEach((button) => {
    button.addEventListener("click", () => startCoachRecording(selected));
  });
  app.querySelector("[data-coach-stop]").addEventListener("click", stopCoachRecording);
  app.querySelector("[data-practice-again]").addEventListener("click", handleCoachPracticeAgain);
}

async function startCoachRecording(selected) {
  const status = app.querySelector(".coach-status");
  if (coachRecording) {
    status.textContent = "Recording is already running. Tap Stop Recording when you are done.";
    return;
  }

  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    status.textContent = "Recording is not supported in this browser. Open AccentFlow in Chrome, Edge, or Safari on localhost or HTTPS.";
    return;
  }

  let stream;
  try {
    status.textContent = "Requesting microphone permission...";
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (error) {
    status.textContent = microphoneHelpMessage(error);
    return;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    stream.getTracks().forEach((track) => track.stop());
    status.textContent = "Microphone access works, but speech recognition is not supported in this browser. Try Chrome or Edge for pronunciation scoring.";
    return;
  }

  let recorder;
  try {
    recorder = new MediaRecorder(stream);
  } catch {
    stream.getTracks().forEach((track) => track.stop());
    status.textContent = "Your browser allowed the microphone but could not create an audio recorder. Try Chrome, Edge, or Safari on localhost or HTTPS.";
    return;
  }

  const recognition = new SpeechRecognition();
  const session = {
    startedAt: Date.now(),
    phrase: selected.phrase,
    lang: selected.lang,
    stream,
    recorder,
    recognition,
    chunks: [],
    transcript: "",
    confidence: 0,
    speechError: "",
    finished: false,
    timer: window.setInterval(updateCoachDuration, 250)
  };

  recognition.lang = selected.lang;
  recognition.interimResults = false;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const result = event.results[0]?.[0];
    session.transcript = result?.transcript || "";
    session.confidence = result?.confidence || 0;
  };

  recognition.onerror = (event) => {
    session.speechError = event.error === "not-allowed"
      ? "Speech recognition was blocked. Allow microphone access in your browser site settings and try again."
      : "Speech recognition could not clearly detect the phrase. Try again slowly in a quiet space.";
  };

  recorder.ondataavailable = (event) => {
    if (event.data?.size) session.chunks.push(event.data);
  };

  recorder.onstop = () => finishCoachRecording(session);

  coachRecording = session;

  app.querySelectorAll("[data-coach-start]").forEach((button) => {
    button.disabled = true;
  });
  app.querySelector("[data-coach-stop]").disabled = false;
  app.querySelector(".mic-orb").classList.add("recording");
  status.textContent = "Recording... speak naturally and finish the whole phrase.";
  updateCoachDuration();

  try {
    recorder.start();
    recognition.start();
  } catch (error) {
    window.clearInterval(session.timer);
    stream.getTracks().forEach((track) => track.stop());
    coachRecording = null;
    app.querySelectorAll("[data-coach-start]").forEach((button) => {
      button.disabled = false;
    });
    app.querySelector("[data-coach-stop]").disabled = true;
    app.querySelector(".mic-orb").classList.remove("recording");
    status.textContent = "Could not start recording. Allow microphone access, close other apps using the microphone, and try again.";
    try {
      recorder.onstop = null;
      if (recorder.state && recorder.state !== "inactive") recorder.stop();
    } catch {
      // Recorder may not have started.
    }
  }
}

function updateCoachDuration() {
  if (!coachRecording) return;
  const elapsed = Math.floor((Date.now() - coachRecording.startedAt) / 1000);
  const minutes = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const seconds = String(elapsed % 60).padStart(2, "0");
  const duration = app.querySelector("[data-coach-duration]");
  if (duration) duration.textContent = `${minutes}:${seconds}`;
}

function stopCoachRecording() {
  if (!coachRecording) return;
  const session = coachRecording;

  window.clearInterval(session.timer);
  updateCoachDuration();
  app.querySelectorAll("[data-coach-start]").forEach((button) => {
    button.disabled = false;
  });
  app.querySelector("[data-coach-stop]").disabled = true;
  app.querySelector(".mic-orb").classList.remove("recording");
  app.querySelector(".coach-status").textContent = "Recording complete. Analyzing your speech...";

  try {
    session.recognition.stop();
  } catch {
    // Recognition can end by itself after speech is detected.
  }

  if (session.recorder.state && session.recorder.state !== "inactive") {
    session.recorder.stop();
  } else {
    finishCoachRecording(session);
  }
}

async function finishCoachRecording(session) {
  if (!session || session.finished) return;
  session.finished = true;
  window.clearInterval(session.timer);
  session.stream?.getTracks().forEach((track) => track.stop());

  const durationSeconds = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));
  const transcript = session.transcript.trim();
  const analysis = await runAccentCoachAnalysis({
    targetPhrase: session.phrase,
    spokenText: transcript,
    durationSeconds,
    confidence: session.confidence,
    audioChunks: session.chunks,
    lang: session.lang
  });
  const wordsToImprove = analysis.topWords?.length ? analysis.topWords : (analysis.missed.length ? analysis.missed : analysis.extraWords);
  const saved = saveCoachSession({
    id: `coach-${Date.now()}`,
    targetPhrase: session.phrase,
    spokenText: transcript,
    pronunciationScore: analysis.scores.pronunciation,
    fluencyScore: analysis.scores.fluency,
    clarityScore: analysis.scores.clarity,
    scores: {
      pronunciation: analysis.scores.pronunciation,
      fluency: analysis.scores.fluency,
      clarity: analysis.scores.clarity,
      rhythm: analysis.scores.rhythm,
      stress: analysis.scores.stress
    },
    wordsToImprove,
    strongestArea: analysis.strongestArea,
    weakestArea: analysis.weakestArea,
    customPracticeSentence: analysis.customPracticeSentence,
    analysisEngine: analysis.engine,
    feedback: session.speechError && !transcript ? session.speechError : analysis.feedback,
    createdAt: new Date().toISOString()
  });

  setCoachGauge("pronunciation", analysis.scores.pronunciation);
  setCoachGauge("fluency", analysis.scores.fluency);
  setCoachGauge("clarity", analysis.scores.clarity);

  const comparison = app.querySelector("[data-coach-comparison]");
  if (comparison) {
    comparison.innerHTML = coachComparisonMarkup(analysis, session.phrase, transcript);
  }

  const words = app.querySelector("[data-words-improve]");
  if (words) {
    words.innerHTML = wordsToImprove.length
      ? wordsToImprove.map((word) => `<li>${escapeHtml(word)}</li>`).join("")
      : "<li>No missed words detected</li>";
  }

  const feedback = app.querySelector("[data-coach-feedback]");
  if (feedback) {
    feedback.textContent = session.speechError && !transcript ? session.speechError : analysis.feedback;
  }

  renderCoachAdvancedInsights(analysis, session.lang);

  const status = app.querySelector(".coach-status");
  if (status) {
    status.textContent = !saved
      ? "Analysis complete, but the session could not be saved. Local storage may be blocked or full."
      : transcript
      ? "Analysis complete. Review the words below and practice again when ready."
      : "No clear speech was detected. Check microphone access and try again.";
  }

  coachRecording = null;
}

function coachLevel(score) {
  if (score >= 85) return { label: "Excellent", color: "#2f9e6d", className: "excellent" };
  if (score >= 70) return { label: "Good", color: "#d6a21e", className: "good" };
  return { label: "Needs Improvement", color: "#d9534f", className: "needs-improvement" };
}

function setCoachGauge(type, score) {
  const level = coachLevel(score);
  const gauge = app.querySelector(`[data-gauge-${type}]`);
  const scoreText = app.querySelector(`[data-score-${type}]`);
  const label = app.querySelector(`[data-label-${type}]`);
  const card = app.querySelector(`[data-score-card="${type}"]`);

  if (gauge) {
    gauge.classList.remove("gauge-empty", "excellent", "good", "needs-improvement");
    gauge.classList.add(level.className);
    gauge.style.setProperty("--score", score);
    gauge.style.setProperty("--gauge-color", level.color);
  }
  if (scoreText) scoreText.textContent = `${score}%`;
  if (label) label.textContent = level.label;
  if (card) {
    card.classList.remove("excellent", "good", "needs-improvement");
    card.classList.add(level.className);
  }
}

function renderCoachAdvancedInsights(analysis, lang = "en-US") {
  const areas = app.querySelector("[data-coach-areas]");
  if (areas) {
    areas.innerHTML = analysis.areaScores.map((area) => {
      const level = coachLevel(area.score);
      return `
        <div class="coach-area-pill ${level.className}">
          <span>${area.label}</span>
          <strong>${area.score}%</strong>
        </div>
      `;
    }).join("");
  }

  const strongest = app.querySelector("[data-strongest-area]");
  if (strongest) {
    strongest.textContent = `${analysis.strongestArea.label} is your strongest area at ${analysis.strongestArea.score}%. Keep using that same control while you practice harder words.`;
  }

  const weakest = app.querySelector("[data-weakest-area]");
  if (weakest) {
    weakest.textContent = `${analysis.weakestArea.label} needs the most attention at ${analysis.weakestArea.score}%. Slow down, listen once, and repeat with deliberate word stress.`;
  }

  const generated = app.querySelector("[data-generated-sentence]");
  if (generated) {
    generated.textContent = analysis.customPracticeSentence;
  }

  const practiceButton = app.querySelector("[data-practice-again]");
  if (practiceButton) {
    practiceButton.dataset.generatedPhrase = analysis.customPracticeSentence;
    practiceButton.dataset.generatedLang = lang;
    practiceButton.textContent = "Practice Again With Generated Sentence";
  }
}

function handleCoachPracticeAgain() {
  const button = app.querySelector("[data-practice-again]");
  const generatedPhrase = button?.dataset.generatedPhrase;
  const generatedLang = button?.dataset.generatedLang || "en-US";

  if (generatedPhrase) {
    routeTo(`coach?phrase=${encodeURIComponent(generatedPhrase)}&lang=${encodeURIComponent(generatedLang)}`);
    return;
  }

  resetCoachPractice();
}

function resetCoachPractice() {
  stopCoachSession();
  app.querySelectorAll("[data-coach-start]").forEach((button) => {
    button.disabled = false;
  });
  app.querySelector("[data-coach-stop]").disabled = true;
  app.querySelector(".mic-orb").classList.remove("recording");
  app.querySelector("[data-coach-duration]").textContent = "00:00";
  app.querySelector(".coach-status").textContent = "Ready when you are. Tap Start Recording and say the phrase clearly.";
  ["pronunciation", "fluency", "clarity"].forEach((type) => {
    const gauge = app.querySelector(`[data-gauge-${type}]`);
    const scoreText = app.querySelector(`[data-score-${type}]`);
    const label = app.querySelector(`[data-label-${type}]`);
    const card = app.querySelector(`[data-score-card="${type}"]`);
    if (gauge) {
      gauge.classList.remove("excellent", "good", "needs-improvement");
      gauge.classList.add("gauge-empty");
      gauge.style.setProperty("--score", 0);
      gauge.style.setProperty("--gauge-color", "#9aa3b2");
    }
    if (scoreText) scoreText.textContent = "--";
    if (label) label.textContent = "Waiting";
    if (card) card.classList.remove("excellent", "good", "needs-improvement");
  });
  app.querySelector("[data-words-improve]").innerHTML = "<li>Record a phrase to get word suggestions.</li>";
  app.querySelector("[data-coach-comparison]").innerHTML = "<p>Record a phrase to compare your spoken words with the target phrase.</p>";
  app.querySelector("[data-coach-feedback]").textContent = "Record a phrase to see detailed coaching feedback here.";
  app.querySelector("[data-coach-areas]").innerHTML = `
    <span>Pronunciation</span>
    <span>Fluency</span>
    <span>Clarity</span>
    <span>Rhythm</span>
    <span>Stress</span>
  `;
  app.querySelector("[data-strongest-area]").textContent = "Record a phrase to find your strongest area.";
  app.querySelector("[data-weakest-area]").textContent = "Record a phrase to find what needs the most attention.";
  app.querySelector("[data-generated-sentence]").textContent = "Record first, then AccentFlow will create a sentence from your mistakes.";
  const practiceButton = app.querySelector("[data-practice-again]");
  if (practiceButton) {
    delete practiceButton.dataset.generatedPhrase;
    delete practiceButton.dataset.generatedLang;
    practiceButton.textContent = "Practice Again";
  }
}

function dailyView() {
  if (!requireUser()) return;
  const user = getCurrentUser();
  const today = todayKey();
  const complete = Boolean(user.dailyDone[today]);

  shell(`
    <section class="lesson-panel">
      <div class="lesson-top">
        <div>
          <p class="lesson-kicker">Daily practice</p>
          <h2>Today in 10 minutes</h2>
          <p class="lesson-intro">Finish one routine to increase your streak and practice session count.</p>
        </div>
      </div>

      <div class="daily-layout">
        <section class="lesson-section">
          <h3>Practice Plan</h3>
          <ol class="daily-list">
            ${dailyPlan.map((item) => `<li><span class="hint">${item}</span></li>`).join("")}
          </ol>
        </section>

        <section class="audio-section compact-audio">
          <div>
            <p class="lesson-kicker">Quick shadowing</p>
            <h3>Pick one accent</h3>
          </div>
          <div class="audio-grid">
            <button class="audio-card" type="button" data-say="Can I get some water?" data-lang="en-US">
              <span>American</span>
              <strong>Can I get some water?</strong>
              <em>Listen</em>
            </button>
            <button class="audio-card" type="button" data-say="Could I have a cup of tea?" data-lang="en-GB">
              <span>British</span>
              <strong>Could I have a cup of tea?</strong>
              <em>Listen</em>
            </button>
          </div>
        </section>

        <button class="primary-action" type="button" data-daily-complete>
          ${complete ? "Daily Practice Complete" : "Complete Daily Practice"}
        </button>
      </div>
    </section>
  `, { className: "app-shell lesson", back: true });

  app.querySelectorAll("[data-say]").forEach((button) => {
    button.addEventListener("click", () => speak(button.dataset.say, button.dataset.lang));
  });

  app.querySelector("[data-daily-complete]").addEventListener("click", () => {
    updateCurrentUser((current) => {
      current.dailyDone[today] = true;
      return current;
    });
    recordPracticeSession();
    dailyView();
  });
}

function challengeKey(id) {
  return `${todayKey()}-${id}`;
}

function completeChallenge(id) {
  let earned = false;

  updateCurrentUser((user) => {
    const key = challengeKey(id);
    if (!user.challengeDone[key]) {
      user.challengeDone[key] = true;
      user.xp += challengeXp;
      earned = true;
    }
    return user;
  });

  if (earned) {
    recordPracticeSession();
  }

  challengesView();
}

function challengesView() {
  if (!requireUser()) return;
  const user = getCurrentUser();

  shell(`
    <section class="lesson-panel">
      <div class="lesson-top">
        <div>
          <p class="lesson-kicker">Daily challenges</p>
          <h2>Earn bonus XP</h2>
          <p class="lesson-intro">Small beginner-friendly tasks that keep practice moving. Complete each challenge once per day.</p>
        </div>
      </div>

      <div class="challenge-grid">
        ${dailyChallenges.map((challenge) => {
          const done = Boolean(user.challengeDone[challengeKey(challenge.id)]);
          return `
            <article class="challenge-card">
              <span>${challenge.xp} XP</span>
              <strong>${challenge.title}</strong>
              <p>${challenge.detail}</p>
              <button class="${done ? "light-option" : "primary-action"}" type="button" data-challenge="${challenge.id}">
                ${done ? "Completed Today" : "Complete Challenge"}
              </button>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `, { className: "app-shell lesson", back: true });

  app.querySelectorAll("[data-challenge]").forEach((button) => {
    button.addEventListener("click", () => completeChallenge(button.dataset.challenge));
  });
}

function leaderboardView() {
  if (!requireUser()) return;
  const rows = leaderboardRows();
  const currentEmail = getCurrentEmail();

  shell(`
    <section class="lesson-panel">
      <div class="lesson-top">
        <div>
          <p class="lesson-kicker">Leaderboard</p>
          <h2>Top learners</h2>
          <p class="lesson-intro">A local leaderboard for profiles on this device, ranked by XP.</p>
        </div>
      </div>

      <div class="leaderboard-list">
        ${rows.map((user, index) => `
          <article class="leader-row ${user.email === currentEmail ? "current" : ""}">
            <span>#${index + 1}</span>
            <strong>${user.name}</strong>
            <em>Level ${userLevel(user)} · ${user.xp || 0} XP</em>
          </article>
        `).join("")}
      </div>
    </section>
  `, { className: "app-shell lesson", back: true });
}

function infoPageView(type) {
  const pages = {
    about: {
      kicker: "About",
      title: "AccentFlow helps you practice with confidence",
      intro: "AccentFlow is a simple accent practice app for learners who want structured American and British pronunciation practice.",
      sections: [
        ["What it does", "AccentFlow includes step-by-step lessons, listening practice, voice recording, pronunciation feedback, daily practice, and progress tracking."],
        ["Who it is for", "The app is designed for beginner-friendly practice, but it also includes intermediate and advanced lesson paths for continued growth."],
        ["How to use it", "Choose an accent, listen to a phrase, record your pronunciation, replay your voice, and use the feedback to improve one phrase at a time."]
      ]
    },
    help: {
      kicker: "Help",
      title: "Simple help for getting started",
      intro: "Here are quick answers for common setup and practice questions.",
      sections: [
        ["Recording voice", "Use the Record button on a lesson page, allow microphone access, speak the target phrase, then tap Stop. Playback appears after the recording is saved."],
        ["Pronunciation scores", "Speech-to-text scoring depends on browser support. If your browser does not support it, your audio recording can still be saved and replayed."],
        ["Saving progress", "Profiles, XP, streaks, and recordings are saved locally on this device. Clearing browser data may remove them."],
        ["Best results", "Practice in a quiet space, hold the phone close enough to hear your voice clearly, and repeat short phrases slowly before increasing speed."]
      ]
    },
    privacy: {
      kicker: "Privacy Policy",
      title: "Privacy Policy",
      intro: "AccentFlow is built as a local-first practice app. This simple policy explains what is stored and how it is used.",
      sections: [
        ["Information stored", "The app stores profile details, lesson progress, XP, streaks, daily challenge status, and saved lesson recordings in your browser local storage."],
        ["Voice and microphone", "Voice recordings are created only when you press Record and allow microphone access. Recordings are stored locally in your browser for playback."],
        ["Speech-to-text", "Pronunciation scoring uses browser speech recognition when available. Browser speech recognition may be processed by the browser provider depending on your device and browser."],
        ["Data sharing", "This app does not include a backend account server and does not intentionally send your profile, progress, or saved recordings to AccentFlow servers."],
        ["Your control", "You can remove local app data by clearing this site’s browser storage. If browser storage is full or blocked, some saving features may not work."]
      ]
    },
    terms: {
      kicker: "Terms of Use",
      title: "Terms of Use",
      intro: "By using AccentFlow, you agree to use it as a learning and practice tool.",
      sections: [
        ["Educational use", "AccentFlow provides pronunciation practice and feedback for learning purposes. It does not guarantee accent mastery or professional language outcomes."],
        ["Local profiles", "Profiles are local demo accounts on this device. They are not secure server accounts and should not use sensitive passwords."],
        ["Voice features", "Recording and speech recognition depend on browser and device support. You are responsible for allowing or denying microphone permission."],
        ["Appropriate use", "Use the app only for your own lawful practice. Do not attempt to misuse, copy, or disrupt the app."],
        ["Changes", "AccentFlow may be updated over time to improve stability, usability, and learning content."]
      ]
    },
    contact: {
      kicker: "Contact Us",
      title: "Contact Us",
      intro: "Questions, feedback, or launch notes can be sent through the contact options below.",
      sections: [
        ["Product feedback", "For lesson ideas, usability feedback, or bug reports, contact the AccentFlow team at support@accentflow.app."],
        ["Privacy questions", "For privacy-related questions, contact privacy@accentflow.app."],
        ["What to include", "Please include your browser, device type, and a short description of what happened if you are reporting a bug."]
      ]
    }
  };
  const page = pages[type] || pages.about;

  shell(`
    <section class="lesson-panel info-page">
      <div class="lesson-top">
        <div>
          <p class="lesson-kicker">${page.kicker}</p>
          <h2>${page.title}</h2>
          <p class="lesson-intro">${page.intro}</p>
        </div>
      </div>

      <div class="info-stack">
        ${page.sections.map(([title, copy]) => `
          <article class="info-card">
            <h3>${title}</h3>
            <p>${copy}</p>
          </article>
        `).join("")}
      </div>

      <section class="launch-links inline-links" aria-label="Related pages">
        <button type="button" data-route="about">About</button>
        <button type="button" data-route="help">Help</button>
        <button type="button" data-route="privacy">Privacy</button>
        <button type="button" data-route="terms">Terms</button>
        <button type="button" data-route="contact">Contact</button>
      </section>
    </section>
  `, { className: "app-shell lesson", back: true });
}

function render() {
  const route = window.location.hash.replace("#", "");
  const lessonMatch = route.match(/^(american|british)-(beginner|intermediate|advanced)$/);
  const infoRoutes = ["about", "help", "privacy", "terms", "contact"];

  if (route === "signup" || route === "login") return authView(route);
  if (infoRoutes.includes(route)) return infoPageView(route);
  if (route === "dashboard") return dashboardView();
  if (route === "american" || route === "british") return accentView(route);
  if (lessonMatch) return lessonView(lessonMatch[1], lessonMatch[2]);
  if (route === "daily") return dailyView();
  if (route === "challenges") return challengesView();
  if (route === "leaderboard") return leaderboardView();
  if (route.startsWith("coach")) return coachView(route);

  homeView();
}

window.addEventListener("hashchange", render);
render();
