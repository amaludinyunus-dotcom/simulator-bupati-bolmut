/* =====================================================================
   Simulator Pemkab Bolaang Mongondow Utara
   Application Bootstrap
   ===================================================================== */
(function () {
  function boot() {
    if (window.BolmutSim && BolmutSim.UI && typeof BolmutSim.UI.init === "function") {
      BolmutSim.UI.init();
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
