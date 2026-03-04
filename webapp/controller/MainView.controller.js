
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel" // 1. Importar la librería aquí
], (Controller, JSONModel) => { 
    "use strict";

    return Controller.extend("invoicejavier.invoices.controller.MainView", {
        onInit: function() {
          /*  const oJSONModel = new sap.ui.model.json.oJSONModel();*/
            const oJSONModel = new JSONModel();
            const oView = this.getView();
            oJSONModel.loadData("./model/SelectionScreenMenu.json");
            oView.setModel(oJSONModel, "selectionScreen");

        }
    });
});