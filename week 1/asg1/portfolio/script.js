document.addEventListener("DOMContentLoaded", () => {
  const projectFolders = document.querySelectorAll(".project-folder");
  const projectPopups = document.querySelectorAll(".project-popup");
  const closeButtons = document.querySelectorAll(".popup-close");

  function openPopup(popup) {
    if (!popup) return;
    projectPopups.forEach((item) => item.classList.remove("active"));
    popup.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closePopup(popup) {
    if (!popup) return;
    popup.classList.remove("active");
    const hasOpenPopup = document.querySelector(".project-popup.active");
    if (!hasOpenPopup) {
      document.body.style.overflow = "";
    }
  }

  projectFolders.forEach((folder) => {
    const triggerOpen = () => {
      const popupId = folder.dataset.popup;
      const popup = document.getElementById(popupId);
      openPopup(popup);
    };

    folder.addEventListener("click", triggerOpen);
    folder.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerOpen();
      }
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const popup = button.closest(".project-popup");
      closePopup(popup);
    });
  });

  projectPopups.forEach((popup) => {
    popup.addEventListener("click", (e) => {
      if (e.target === popup) {
        closePopup(popup);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      projectPopups.forEach((popup) => {
        if (popup.classList.contains("active")) {
          closePopup(popup);
        }
      });
    }
  });
});
