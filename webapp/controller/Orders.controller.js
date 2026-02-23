sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("com.project.project2.project2.controller.Orders", {

        // 🔙 Back Navigation
        onNavBack: function () {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("RouteMain");   // Change route name if needed
        },

        // 🗑 Delete Order
        onDeleteOrder: function (oEvent) {

            var that = this;

            MessageBox.confirm("Are you sure you want to delete this order?", {
                onClose: function (oAction) {

                    if (oAction === "OK") {

                        // Get clicked item
                        var oItem = oEvent.getSource().getParent().getParent();
                        var oContext = oItem.getBindingContext();
                        var sPath = oContext.getPath();

                        // Example path: /orders/2
                        var iIndex = parseInt(sPath.split("/")[2]);

                        var oModel = that.getView().getModel();
                        var aOrders = oModel.getProperty("/orders");

                        // Remove selected order
                        aOrders.splice(iIndex, 1);

                        // Update model
                        oModel.setProperty("/orders", aOrders);

                        MessageToast.show("Order deleted successfully!");
                    }
                }
            });
        }

    });
});
