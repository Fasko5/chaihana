(() => {
  "use strict";

  const toast = document.querySelector("[data-demo-toast]");
  const buttons = document.querySelectorAll("[data-demo-action]");
  if (!toast || !buttons.length) return;

  const messages = {
    route: "Это демо-версия. В полной версии кнопка откроет маршрут в 2ГИС.",
    call: "Это демо-версия. В полной версии кнопка позвонит в чайхану.",
  };

  let hideTimer = 0;
  let removeTimer = 0;

  const hideToast = () => {
    window.clearTimeout(hideTimer);
    window.clearTimeout(removeTimer);
    toast.classList.remove("is-visible");
    removeTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 240);
  };

  const showToast = (text) => {
    window.clearTimeout(hideTimer);
    window.clearTimeout(removeTimer);
    toast.textContent = text;
    toast.hidden = false;
    window.requestAnimationFrame(() => {
      toast.classList.add("is-visible");
    });
    hideTimer = window.setTimeout(hideToast, 3600);
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      showToast(messages[button.dataset.demoAction] || "Это демо-версия сайта.");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !toast.hidden) hideToast();
  });
})();
