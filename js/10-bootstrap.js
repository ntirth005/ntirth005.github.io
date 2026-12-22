/* =======================================================================
   10. BOOTSTRAP ON WINDOW LOAD
   ======================================================================= */
window.onload = function () {
  if (typeof getPreferredTheme === "function" && typeof applyThemeMode === "function") {
    applyThemeMode(getPreferredTheme());
  }
  renderOverview();
  init3DTilt();
};
