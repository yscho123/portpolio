(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");
  var navLinks = nav ? nav.querySelectorAll("a[href^='#']") : [];
  var yearEl = document.getElementById("year");
  var form = document.getElementById("contact-form");
  var statusEl = document.getElementById("form-status");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setMenuOpen(open) {
    if (!header || !toggle) return;
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (toggle && header) {
    toggle.addEventListener("click", function () {
      setMenuOpen(!header.classList.contains("is-open"));
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 767px)").matches) {
        setMenuOpen(false);
      }
    });
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 767) {
      setMenuOpen(false);
    }
  });

  function clearFieldErrors() {
    if (!form) return;
    form.querySelectorAll(".field-error").forEach(function (el) {
      el.textContent = "";
    });
    form.querySelectorAll(".form-row.is-invalid").forEach(function (row) {
      row.classList.remove("is-invalid");
    });
    if (statusEl) {
      statusEl.textContent = "";
      statusEl.classList.remove("is-error");
    }
  }

  function showFieldError(fieldId, message) {
    var row = form.querySelector("#" + fieldId).closest(".form-row");
    var err = document.getElementById(fieldId + "-error");
    if (row) row.classList.add("is-invalid");
    if (err) err.textContent = message;
  }

  function validate() {
    clearFieldErrors();
    var ok = true;
    var name = form.querySelector("#name");
    var email = form.querySelector("#email");
    var message = form.querySelector("#message");

    if (!name.value.trim()) {
      showFieldError("name", "이름을 입력해 주세요.");
      ok = false;
    }

    var emailVal = email.value.trim();
    if (!emailVal) {
      showFieldError("email", "이메일을 입력해 주세요.");
      ok = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      showFieldError("email", "올바른 이메일 형식이 아닙니다.");
      ok = false;
    }

    if (!message.value.trim()) {
      showFieldError("message", "메시지를 입력해 주세요.");
      ok = false;
    }

    return ok;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) {
        if (statusEl) {
          statusEl.textContent = "입력 내용을 확인해 주세요.";
          statusEl.classList.add("is-error");
        }
        return;
      }

      var submitBtn = form.querySelector(".btn-submit");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "전송 중…";
      }

      window.setTimeout(function () {
        form.reset();
        clearFieldErrors();
        if (statusEl) {
          statusEl.classList.remove("is-error");
          statusEl.textContent =
            "전송되었습니다. (데모: 실제 서버 연동 시 여기서 API를 호출하면 됩니다.)";
        }
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "보내기";
        }
      }, 650);
    });
  }
})();
