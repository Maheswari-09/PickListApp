sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "com/project/project2/project2/model/models"
], function (UIComponent, JSONModel, models) {
    "use strict";

    return UIComponent.extend("com.project.project2.project2.Component", {

        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init: function () {

            // Call base component init
            UIComponent.prototype.init.apply(this, arguments);

            // Set device model
            this.setModel(models.createDeviceModel(), "device");

            // Optional: Global cart model (future use)
            var oCartModel = new JSONModel({
                cartItems: []
            });
            this.setModel(oCartModel, "cart");

            // Initialize router
            this.getRouter().initialize();
        }

    });
});