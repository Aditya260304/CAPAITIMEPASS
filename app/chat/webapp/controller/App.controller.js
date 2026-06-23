sap.ui.define(["sap/ui/core/mvc/Controller"], function (Controller) {
  "use strict";

  return Controller.extend("my.agent.chat.controller.App", {
    onSend: async function () {
      const oInput = this.byId("userInput");
      const oText = this.byId("responseText");
      const sValue = oInput.getValue().trim();

      if (!sValue) {
        oText.setText("Please type something first.");
        return;
      }

      oText.setText("Thinking...");

      try {
        const sUrl = "/odata/v4/ai/chat";
        const oResponse = await fetch(sUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ input: sValue })
        });

        const oData = await oResponse.json();
        oText.setText(oData.value || "No response received.");
      } catch (e) {
        oText.setText("Error: " + e.message);
      }
    }
  });
});