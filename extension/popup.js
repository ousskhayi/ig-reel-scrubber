const defaults = { enabled: true, showTime: true, keys: true, step: 5 };

chrome.storage.sync.get(defaults, (s) => {
  for (const id of ["enabled", "showTime", "keys"]) {
    const el = document.getElementById(id);
    el.checked = s[id];
    el.addEventListener("change", () => chrome.storage.sync.set({ [id]: el.checked }));
  }
  const step = document.getElementById("step");
  step.value = String(s.step);
  step.addEventListener("change", () => chrome.storage.sync.set({ step: Number(step.value) }));
});
