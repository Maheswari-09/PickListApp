sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox"
], function (Controller, JSONModel, MessageBox) {
    "use strict";

    return Controller.extend("com.project.project2.project2.controller.Detail", {

        onInit: function () {

            var oCalcModel = new JSONModel({
                buyQty: 0,
                subtotal: 0,
                discount: 0,
                tax: 0,
                finalTotal: 0
            });

            this.getView().setModel(oCalcModel, "calc");

            this.getOwnerComponent().getRouter()
                .getRoute("RouteDetail")
                .attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {

            var sId = oEvent.getParameter("arguments").productId;

            var aProducts = this.getOwnerComponent()
                .getModel()
                .getProperty("/products");

            var oProduct = aProducts.find(function (p) {
                return p.id == sId;   // important
            });

            this.getView().setModel(new JSONModel(oProduct));
        },

        onQuantityChange: function () {

            var oView = this.getView();
            var oCalc = oView.getModel("calc");
            var oProduct = oView.getModel().getData();

            var iQty = parseInt(oCalc.getProperty("/buyQty"), 10) || 0;
            var iPrice = parseFloat(oProduct.price) || 0;

            if (iQty <= 0) {
                oCalc.setProperty("/subtotal", 0);
                oCalc.setProperty("/discount", 0);
                oCalc.setProperty("/tax", 0);
                oCalc.setProperty("/finalTotal", 0);
                return;
            }

            var subtotal = iQty * iPrice;
            var discount = subtotal * 0.05;
            var taxable = subtotal - discount;
            var tax = taxable * 0.18;
            var finalTotal = taxable + tax;

            oCalc.setProperty("/subtotal", subtotal.toFixed(2));
            oCalc.setProperty("/discount", discount.toFixed(2));
            oCalc.setProperty("/tax", tax.toFixed(2));
            oCalc.setProperty("/finalTotal", finalTotal.toFixed(2));
        },

        onAddToCart: function () {

            var oView = this.getView();
            var oCalcModel = oView.getModel("calc");
            var oMainModel = this.getOwnerComponent().getModel();
            var oProduct = oView.getModel().getData();

            var iQty = parseInt(oCalcModel.getProperty("/buyQty"), 10) || 0;

            if (iQty <= 0) {
                MessageBox.warning("Please enter valid quantity.");
                return;
            }

            if (iQty > oProduct.quantity) {
                MessageBox.warning("Not enough stock available.");
                return;
            }

            var iPrice = parseFloat(oProduct.price);

            var subtotal = iQty * iPrice;
            var discount = subtotal * 0.05;
            var taxable = subtotal - discount;
            var tax = taxable * 0.18;
            var finalTotal = taxable + tax;

            // Reduce stock
            oProduct.quantity = oProduct.quantity - iQty;
            oView.getModel().refresh(true);

            // Save order
            var aOrders = oMainModel.getProperty("/orders") || [];

            aOrders.push({
                product: oProduct.name,
                quantity: iQty,
                total: finalTotal.toFixed(2),
                date: new Date().toLocaleString()
            });

            oMainModel.setProperty("/orders", aOrders);

            MessageBox.success(
                "Order Confirmed!\nTotal Amount: ₹ " + finalTotal.toFixed(2)
            );

            // Reset calculation
            oCalcModel.setData({
                buyQty: 0,
                subtotal: 0,
                discount: 0,
                tax: 0,
                finalTotal: 0
            });
        },

        onNavBack: function () {
            this.getOwnerComponent().getRouter().navTo("RouteMain");
        }

    });
});
