(function () {
  const locale = location.pathname.startsWith("/hk") ? "hk" : "en";
  const normalized = (element) => (element?.textContent || "").replace(/\s+/g, " ").trim();
  const desktopPointer = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 769px)");
  const authAction = /(登錄|登录|登入|註冊|注册|log\s*in|sign\s*in|sign\s*up|register)/i;
  const loginDestination = /\/(?:auth\/)?login(?:[/?#]|$)/i;
  const gatedAction = /^(實時排行榜|实时排行榜|Live Rankings)$/;
  const socialDestination = /(?:^|\.)(?:instagram\.com|linkedin\.com|x\.com|twitter\.com|t\.me|telegram\.me|discord\.com|discord\.gg|github\.com)$/i;

  const style = document.createElement("style");
  style.textContent = `
    @media (hover: hover) and (pointer: fine) and (min-width: 769px) {
      [data-tqx-login-gated="true"],
      [data-tqx-login-gated="true"] *,
      [data-tqx-social-gated="true"],
      [data-tqx-social-gated="true"] * {
        cursor: not-allowed !important;
      }
    }
  `;
  document.head.appendChild(style);

  function isLoginGated(control) {
    if (!control || authAction.test(normalized(control))) return false;
    const href = control.getAttribute?.("href") || "";
    return loginDestination.test(href) || gatedAction.test(normalized(control));
  }

  function isSocialLink(control) {
    const href = control?.getAttribute?.("href");
    if (!href) return false;
    try {
      return socialDestination.test(new URL(href, location.href).hostname);
    } catch {
      return false;
    }
  }

  function syncDesktopLoginGates() {
    document.querySelectorAll("a, button, [role='button']").forEach((control) => {
      if (desktopPointer.matches && isSocialLink(control)) {
        control.dataset.tqxSocialGated = "true";
        control.setAttribute("aria-disabled", "true");
      } else if (control.dataset.tqxSocialGated === "true") {
        delete control.dataset.tqxSocialGated;
        control.removeAttribute("aria-disabled");
      }
      if (desktopPointer.matches && isLoginGated(control)) {
        control.dataset.tqxLoginGated = "true";
        control.setAttribute("aria-disabled", "true");
      } else if (control.dataset.tqxLoginGated === "true") {
        delete control.dataset.tqxLoginGated;
        control.removeAttribute("aria-disabled");
      }
    });
  }

  function go(path) {
    location.assign(path);
  }

  document.addEventListener("click", function (event) {
    const control = event.target.closest?.("a, button, [role='button']");
    if (!control) return;
    if (isSocialLink(control)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!desktopPointer.matches) go(`/${locale}/auth/login/`);
      return;
    }
    if (desktopPointer.matches && isLoginGated(control)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    const text = normalized(control);
    const href = control.getAttribute?.("href") || "";

    if (/^(Qube|QUBE|進入 QUBE|进入 QUBE|Enter QUBE)$/.test(text)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      go("/agent_quant/");
      return;
    }

    if (/^(加入 GATC|立即加入|前往參賽|前往参赛|Join GATC|Join Now|Enter Competition)$/i.test(text)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      go(`/${locale}/user-center?tab=dashboard`);
      return;
    }

    if (/^(當前方案|当前方案|立即訂閱|立即订阅|Current Plan|Subscribe Now)$/.test(text)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      go("/quantflow/new-pay");
      return;
    }

    if (/^(創建 Agent|创建 Agent|Create Agent)/.test(text)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      go("/quantflow/workflow/editor");
      return;
    }

    if (/^(提交參賽|提交参赛|Submit Entry)/.test(text)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      go("/quantflow/creator/list");
      return;
    }

    if (/^(賬戶設置|账户设置|Account Settings)/.test(text)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      go("/quantflow/workflow/created");
      return;
    }

    if (/^(實時排行榜|实时排行榜|Live Rankings)$/.test(text) || /\/competition\?currentPage=2/.test(href)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      go(`/${locale}/auth/login/`);
    }
  }, true);

  function enablePlanButtons() {
    document.querySelectorAll("button[disabled]").forEach((button) => {
      if (/^(當前方案|当前方案|Current Plan)$/.test(normalized(button))) {
        const computed = getComputedStyle(button);
        const link = document.createElement("a");
        link.className = button.className;
        link.href = "/quantflow/new-pay";
        link.textContent = normalized(button);
        link.setAttribute("role", "button");
        link.setAttribute("aria-label", `${normalized(button)} - 查看訂閱管理`);
        for (const property of [
          "display", "align-items", "justify-content", "width", "height", "min-width", "min-height",
          "padding", "box-sizing", "border", "border-radius", "background", "color", "font", "font-size",
          "font-weight", "line-height", "letter-spacing", "text-align", "opacity", "cursor"
        ]) link.style.setProperty(property, computed.getPropertyValue(property));
        link.style.setProperty("text-decoration", "none");
        button.replaceWith(link);
      }
    });
    document.querySelectorAll("a[href*='/competition?currentPage=2']").forEach((link) => {
      link.href = `/${locale}/auth/login/`;
    });
    syncDesktopLoginGates();
  }

  enablePlanButtons();
  new MutationObserver(enablePlanButtons).observe(document.documentElement, { childList: true, subtree: true });
  desktopPointer.addEventListener?.("change", syncDesktopLoginGates);
})();
