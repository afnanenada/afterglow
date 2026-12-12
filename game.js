/* AFTERGLOW — lightweight offline visual-novel engine. */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const title = $("titleScreen"), game = $("gameScreen"), ending = $("endingScreen");
  const scene = $("scene"), character = $("character"), choices = $("choiceList");
  const dialogue = $("dialogueText"), nextButton = $("nextButton");
  const SAVE_KEY = "afterglow-save-v2";
  const expressions = {
    neutral: "ahmed_neutral.png", smiling: "ahmed_gentle_smile.png",
    surprised: "ahmed_surprised.png", confused: "ahmed_confused.png",
    annoyed: "ahmed_annoyed.png", embarrassed: "ahmed_embarrassed.png",
    reflective: "ahmed_neutral.png"
  };
  const state = { chapter: 0, index: 0, traits: { warm: 0, playful: 0, reflective: 0, curious: 0, calm: 0 }, flags: [], history: [], pendingChoice: false, waitingAfterChoice: false, auto: false };
  let toastTimer = 0;

  function toast(message) {
    const el = $("toast"); el.textContent = message; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 1900);
  }
  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify({ chapter: state.chapter, index: state.index, traits: state.traits, flags: state.flags, history: state.history })); } catch (_) { /* file:// storage can be disabled */ }
    updateContinueButton();
  }
  function readSave() {
    try { const raw = localStorage.getItem(SAVE_KEY); if (!raw) return null; const data = JSON.parse(raw); if (!data || !Array.isArray(data.flags) || !Number.isInteger(data.chapter) || !Number.isInteger(data.index)) return null; return data; } catch (_) { return null; }
  }
  function updateContinueButton() { const b = $("continueGame"); if (b) b.disabled = !readSave(); }
  function resetState() {
    state.chapter = 0; state.index = 0; state.traits = { warm: 0, playful: 0, reflective: 0, curious: 0, calm: 0 };
    state.flags = []; state.history = []; state.pendingChoice = false; state.waitingAfterChoice = false; state.auto = false;
  }
  function begin() {
    resetState(); try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
    title.classList.add("hidden"); ending.classList.add("hidden"); game.classList.remove("hidden");
    loadChapter(true);
  }
  function continueStory() {
    const data = readSave(); if (!data) return begin();
    resetState(); state.chapter = Math.min(data.chapter, AFTERGLOW_STORY.length - 1); state.index = Math.max(0, data.index);
    state.traits = Object.assign(state.traits, data.traits || {}); state.flags = data.flags || []; state.history = data.history || [];
    title.classList.add("hidden"); ending.classList.add("hidden"); game.classList.remove("hidden"); loadChapter(false);
  }
  function loadChapter(showCard) {
    const chapter = AFTERGLOW_STORY[state.chapter];
    scene.style.backgroundImage = `url("${chapter.bg}")`;
    $("chapterLabel").textContent = chapter.chapter;
    $("sceneCaption").textContent = chapter.subtitle;
    state.pendingChoice = false;
    if (showCard) {
      const card = $("chapterCard"); $("chapterCardNo").textContent = chapter.number;
      $("chapterCardTitle").textContent = chapter.title; $("chapterCardSub").textContent = chapter.subtitle.toUpperCase();
      card.classList.remove("hidden");
      setTimeout(() => card.classList.add("hidden"), 1450);
    }
    render();
  }
  function chooseVariant(line) {
    if (!line.variants) return line.text;
    for (const variant of line.variants) if (state.flags.includes(variant.if)) return variant.text;
    return line.text;
  }
  function setExpression(expression) {
    const filename = expressions[expression] || expressions.neutral;
    const src = `assets/characters/ahmed/${filename}`;
    if (character.getAttribute("src") === src) return;
    character.classList.add("changing");
    setTimeout(() => { character.src = src; character.onload = () => character.classList.remove("changing"); }, 110);
  }
  function addHistory(speaker, text) {
    state.history.push({ speaker, text });
    if (state.history.length > 250) state.history.shift();
  }
  function render() {
    const chapter = AFTERGLOW_STORY[state.chapter];
    if (state.index >= chapter.lines.length) { finishChapter(); return; }
    const line = chapter.lines[state.index];
    choices.innerHTML = "";
    state.pendingChoice = line.type === "choice";
    $("speaker").textContent = line.type === "narration" ? "NARRATION" : "Ahmed";
    if (line.type === "choice") {
      dialogue.textContent = line.prompt;
      setExpression("confused");
      nextButton.classList.add("hidden");
      line.options.forEach((item, index) => {
        const button = document.createElement("button"); button.className = "choice"; button.type = "button";
        button.textContent = item.label; button.setAttribute("aria-label", `Choice ${index + 1}: ${item.label}`);
        button.addEventListener("click", () => selectChoice(item)); choices.appendChild(button);
      });
    } else {
      const actualText = chooseVariant(line);
      dialogue.textContent = line.text;
      setExpression(line.type === "narration" ? "neutral" : line.expr);
      nextButton.classList.remove("hidden");
      addHistory(line.type === "narration" ? "NARRATION" : "Ahmed", actualText);
      // A selected conditional variant is shown when the player advances to it.
      dialogue.textContent = actualText;
    }
    const total = AFTERGLOW_STORY.reduce((sum, c) => sum + c.lines.length, 0);
    const done = AFTERGLOW_STORY.slice(0, state.chapter).reduce((sum, c) => sum + c.lines.length, 0) + state.index;
    $("progress").textContent = `${String(state.chapter + 1).padStart(2, "0")} · ${String(state.index + 1).padStart(2, "0")}`;
    $("progressFill").style.width = `${Math.min(100, done / total * 100)}%`;
    save();
  }
  function selectChoice(item) {
    Object.entries(item.traits || {}).forEach(([key, value]) => { state.traits[key] = (state.traits[key] || 0) + value; });
    if (item.flag && !state.flags.includes(item.flag)) state.flags.push(item.flag);
    addHistory("YOUR CHOICE", item.label); addHistory("Ahmed", item.reply);
    choices.innerHTML = ""; dialogue.textContent = item.reply; $("speaker").textContent = "Ahmed";
    setExpression(/thank|nice|glad|happy|good|hope|appreciate|together|like/i.test(item.reply) ? "smiling" : /wow|what\?|really|serious/i.test(item.reply) ? "surprised" : /joke|ha|impressive|challenge|dignity/i.test(item.reply) ? "smiling" : "neutral");
    state.pendingChoice = false; state.index += 1; state.waitingAfterChoice = true; nextButton.classList.remove("hidden"); nextButton.focus(); save();
  }
  function advance() {
    if (state.pendingChoice) return;
    if (state.waitingAfterChoice) { state.waitingAfterChoice = false; render(); return; }
    state.index += 1; render();
  }
  function finishChapter() {
    if (state.chapter < AFTERGLOW_STORY.length - 1) {
      scene.classList.add("scene-fade");
      setTimeout(() => { state.chapter += 1; state.index = 0; scene.classList.remove("scene-fade"); loadChapter(true); }, 500);
    } else finishGame();
  }
  function endingData() {
    const t = state.traits;
    if (t.playful >= t.warm && t.playful >= t.reflective) return {
      id: "unexpected", eyebrow: "ENDING 02 · THE UNEXPECTED CONVERSATION", title: "The Unexpected<br><em>Conversation.</em>",
      text: "You know what? I still can't quite figure you out. One minute you're teasing me, the next you're asking something I have to think about for a while. Honestly, I think that's what makes talking to you fun. I hope you keep a little room for the unexpected. See you around."
    };
    if (t.reflective >= t.warm) return {
      id: "quiet", eyebrow: "ENDING 03 · A QUIET MEMORY", title: "A Quiet<br><em>Memory.</em>",
      text: "Not every conversation needs a thousand words. Sometimes a few honest answers are enough. I think I'll remember the pauses as much as the things you said. The moments when neither of us had to rush to fill the silence. I'll remember this one."
    };
    return {
      id: "familiar", eyebrow: "ENDING 01 · A FAMILIAR FACE", title: "A Familiar<br><em>Face.</em>",
      text: "I think I've gotten used to seeing you here. To the way you answer, the things you notice, and the little turns our conversations take. Maybe that's a good thing. Afnan gave this story a beginning, but you helped make it feel familiar. Until next time."
    };
  }
  function finishGame() {
    game.classList.add("hidden"); ending.classList.remove("hidden");
    const result = endingData(); $("endingEyebrow").textContent = result.eyebrow;
    $("endingTitle").innerHTML = result.title; $("endingText").textContent = result.text;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify({ chapter: 2, index: AFTERGLOW_STORY[2].lines.length, traits: state.traits, flags: state.flags, history: state.history, complete: true, ending: result.id })); } catch (_) {}
    updateContinueButton();
  }
  function returnToMenu() { game.classList.add("hidden"); ending.classList.add("hidden"); title.classList.remove("hidden"); updateContinueButton(); }
  function openHistory() {
    const list = $("historyList"); list.innerHTML = "";
    state.history.forEach(entry => { const row = document.createElement("div"); row.className = "history-entry"; const who = document.createElement("b"); who.textContent = entry.speaker; const words = document.createElement("p"); words.textContent = entry.text; row.append(who, words); list.appendChild(row); });
    $("historyModal").classList.remove("hidden");
  }
  function closeHistory() { $("historyModal").classList.add("hidden"); }
  function restart() { if (window.confirm("Restart AFTERGLOW from the beginning? Your current choices will be cleared.")) begin(); }

  $("newGame").addEventListener("click", begin);
  $("continueGame").addEventListener("click", continueStory);
  nextButton.addEventListener("click", advance);
  $("menuButton").addEventListener("click", returnToMenu);
  $("restartTop").addEventListener("click", restart);
  $("playAgain").addEventListener("click", begin);
  $("endingMenu").addEventListener("click", returnToMenu);
  $("logButton").addEventListener("click", openHistory);
  $("historyButton").addEventListener("click", openHistory);
  $("closeHistory").addEventListener("click", closeHistory);
  $("historyModal").addEventListener("click", event => { if (event.target === $("historyModal")) closeHistory(); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeHistory();
    if ((event.key === " " || event.key === "Enter") && !game.classList.contains("hidden") && !$("historyModal").classList.contains("hidden")) return;
    if ((event.key === " " || event.key === "Enter") && !game.classList.contains("hidden") && !state.pendingChoice) { event.preventDefault(); advance(); }
  });
  updateContinueButton();
})();
