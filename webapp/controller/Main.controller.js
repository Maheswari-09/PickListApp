sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("com.project.project2.project2.controller.Main", {

        onInit: function () {

            var oData = {
                products: [
                    { id: "1", name: "Rice", quantity: 100, price: 50, warehouse: "Hyderabad", supplier: "KR Traders" },
                    { id: "2", name: "Wheat Flour", quantity: 80, price: 40, warehouse: "Chennai", supplier: "Annapurna Mills" },
                    { id: "3", name: "Sugar", quantity: 120, price: 45, warehouse: "Mumbai", supplier: "Sweet Suppliers" },
                    { id: "4", name: "Salt", quantity: 150, price: 20, warehouse: "Delhi", supplier: "Tata Salt Ltd" },
                    { id: "5", name: "Cooking Oil", quantity: 60, price: 150, warehouse: "Bangalore", supplier: "Fortune Oils" },
                    { id: "6", name: "Milk", quantity: 90, price: 30, warehouse: "Hyderabad", supplier: "Heritage Dairy" },
                    { id: "7", name: "Eggs", quantity: 200, price: 6, warehouse: "Vijayawada", supplier: "Fresh Farms" },
                    { id: "8", name: "Tea Powder", quantity: 70, price: 120, warehouse: "Assam", supplier: "Tata Tea" },
                    { id: "9", name: "Coffee Powder", quantity: 65, price: 180, warehouse: "Coorg", supplier: "Bru Coffee" },
                    { id: "10", name: "Pepper", quantity: 50, price: 250, warehouse: "Kerala", supplier: "Spice Garden" }
                ]
            };

            var oModel = new JSONModel(oData);
            this.getOwnerComponent().setModel(oModel);
        },

        onSelectProduct: function (oEvent) {

            var sKey = oEvent.getSource().getSelectedKey();

            if (!sKey) {
                return;
            }

            this.getOwnerComponent().getRouter().navTo("RouteDetail", {
                productId: sKey
            });
        },

        // ✅ ADD THIS FUNCTION HERE
        onViewOrders: function () {
            this.getOwnerComponent().getRouter().navTo("RouteOrders");
        }

    });
});
