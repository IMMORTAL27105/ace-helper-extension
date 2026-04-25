chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg.type === "INJECT_HELPERS") {
    chrome.scripting.executeScript({
      target: { tabId: sender.tab.id, allFrames: true },
      world: "MAIN",
      func: () => {
        window.getProblemStatement = function () {
          const el = document.querySelector(".ui-card-content");
          if (!el) {
            console.log("❌ Problem statement not found");
            return "";
          }
          console.log("📄 Problem Statement:\n", el.innerText);
          return el.innerText;
        };

     window.injectToAce = function (code) {
        const wait = setInterval(() => {
            // 1️⃣ Wait for Ace
            if (!window.ace) return;

            const aceEl = document.querySelector(".ace_editor");
            if (!aceEl) return;

            const editor = ace.edit(aceEl);
            const session = editor.session;
            if (!session) return;

            // 2️⃣ Update Ace (visual)
            editor.setReadOnly(false);
            session.doc.setValue(code);
            editor.clearSelection();

            // 3️⃣ Update hidden textarea (THIS IS THE KEY)
            const textarea = document.querySelector(
            'textarea[name="prompt-textarea"], textarea, textarea.ui-inputtextarea'
            );

            if (textarea) {
            textarea.value = code;

            textarea.dispatchEvent(new Event("input", { bubbles: true }));
            textarea.dispatchEvent(new Event("change", { bubbles: true }));
            }

            clearInterval(wait);

            console.log("✅ Code injected into Ace + hidden textarea (Skillrack-ready)");
        }, 200);
        };
      },    
    });
  }
});
