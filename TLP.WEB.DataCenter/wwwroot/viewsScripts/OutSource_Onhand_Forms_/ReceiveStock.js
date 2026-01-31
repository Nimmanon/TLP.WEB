//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var storeInport = '';
            var l = 0;
            var storeData = [];
            var receiveStockAcc = new Audio('../audio/ReceiveStockAcc.mp3');
            var receiveStockNotAcc = new Audio('../audio/ReceiveStockNotAcc.mp3');
            var notData = new Audio('../audio/NotData.mp3');

            this.dataTable2 = []

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.dataTable1 = {
                "zone": "",
                "shortName": "",
                "statusName": "",
                "docLineTypeName": "",
                "docId": "",
                "purchaseOrderId": "",
                "ext_ProductionOrder": "",
                "itemId": "",
                "itemDescription": "",
                "sendToLine": "",
                "itemCust": "",
                "page": "",
                "location": "",
                "sumLastPage": "",
                "qty": "",
                "deliveryDate": "",
                "receiveDate": "",
                "issueDate": "",
            }

            this.keyPressGetDataTable2 = function (event) {
                if (event.charCode == 13) {
                    document.getElementById("divLoading").style.display = "block";
                    if (storeInport == document.getElementById("inputText").value && document.getElementById("inputText").value != '') {
                        $http({
                            method: 'PUT',
                            headers: {
                                'Content-Type': 'application/json',
                                'Accept': 'application/json',
                                'x-csrf-token': 'fetch'
                            },
                            url: linkAPI() + '/apiTLP/OS_StockOnhand/Receive/' + document.getElementById("inputText").value,
                        }).then(function successCallback(response) {
                            self.dataTable2[l] = storeData;
                            l++;
                            self.dataTable1 = {
                                "zone": "",
                                "shortName": "",
                                "statusName": "",
                                "docLineTypeName": "",
                                "docId": "",
                                "purchaseOrderId": "",
                                "ext_ProductionOrder": "",
                                "itemId": "",
                                "itemDescription": "",
                                "sendToLine": "",
                                "itemCust": "",
                                "page": "",
                                "location": "",
                                "sumLastPage": "",
                                "qty": "",
                                "deliveryDate": "",
                                "receiveDate": "",
                                "issueDate": "",
                            };
                            storeData = [];
                            storeInport = '';
                            document.getElementById("inputText").value = "";
                            document.getElementById("inputText").focus();
                            document.getElementById("divLoading").style.display = "none";
                            if (response.status == 200) {
                                receiveStockAcc.play();
                            }
                        }, function (response) {
                            if (response.status == 400) {
                                self.modalMessage.method = response.config.method;
                                self.modalMessage.url = response.config.method;
                                self.modalMessage.status = response.status;
                                self.modalMessage.statusText = response.statusText;
                                self.modalMessage.xhrStatus = response.xhrStatus;
                                self.modalMessage.data = response.data;
                                receiveStockNotAcc.play();
                                document.getElementById("inputText").value = "";
                                document.getElementById("inputText").focus();
                                $('#modalWarning').modal('show');
                            } else {
                                self.modalMessage.method = response.config.method;
                                self.modalMessage.url = response.config.method;
                                self.modalMessage.status = response.status;
                                self.modalMessage.statusText = response.statusText;
                                self.modalMessage.xhrStatus = response.xhrStatus;
                                self.modalMessage.data = response.data;
                                $('#modalError').modal('show');
                            }
                            document.getElementById("divLoading").style.display = "none";
                        })
                    } else {
                        if (document.getElementById("inputText").value != '') {
                            $http({
                                method: 'GET',
                                headers: {
                                    'Content-Type': 'application/json',
                                    'Accept': 'application/json',
                                    'x-csrf-token': 'fetch'
                                },
                                url: linkAPI() + '/apiTLP/OS_StockOnhand/Receive/' + document.getElementById("inputText").value,
                            }).then(function successCallback(response) {
                                self.dataTable1 = {
                                    "zone": "",
                                    "shortName": "",
                                    "statusName": "",
                                    "docLineTypeName": "",
                                    "docId": "",
                                    "purchaseOrderId": "",
                                    "ext_ProductionOrder": "",
                                    "itemId": "",
                                    "itemDescription": "",
                                    "sendToLine": "",
                                    "itemCust": "",
                                    "page": "",
                                    "location": "",
                                    "sumLastPage": "",
                                    "qty": "",
                                    "deliveryDate": "",
                                    "receiveDate": "",
                                    "issueDate": "",
                                }
                                storeData = [];
                                storeInport = '';
                                if (response.data.length != 0) {
                                    storeInport = document.getElementById("inputText").value;
                                    storeData = response.data[0];
                                    self.dataTable1.zone = response.data[0].zone;
                                    self.dataTable1.shortName = response.data[0].shortName;
                                    self.dataTable1.statusName = response.data[0].statusName;
                                    self.dataTable1.docLineTypeName = response.data[0].docLineTypeName;
                                    self.dataTable1.docId = response.data[0].docId;
                                    self.dataTable1.purchaseOrderId = response.data[0].purchaseOrderId;
                                    self.dataTable1.ext_ProductionOrder = response.data[0].ext_ProductionOrder;
                                    self.dataTable1.itemId = response.data[0].itemId;
                                    self.dataTable1.itemDescription = response.data[0].itemDescription;
                                    self.dataTable1.sendToLine = response.data[0].sendToLine;
                                    self.dataTable1.itemCust = response.data[0].itemCust;
                                    self.dataTable1.page = response.data[0].page;
                                    self.dataTable1.location = response.data[0].location;
                                    self.dataTable1.sumLastPage = response.data[0].sumLastPage;
                                    self.dataTable1.qty = returnNumber(response.data[0].qty, 0);
                                    self.dataTable1.deliveryDate = returnDate(response.data[0].deliveryDate, 4);
                                    self.dataTable1.receiveDate = returnDate(response.data[0].receiveDate, 4);
                                    self.dataTable1.issueDate = returnDate(response.data[0].issueDate, 4);
                                } else {
                                    notData.play();
                                }
                                document.getElementById("inputText").value = "";
                                document.getElementById("inputText").focus();
                                document.getElementById("divLoading").style.display = "none";
                            }, function (response) {
                                if (response.status == 400) {
                                    self.modalMessage.method = response.config.method;
                                    self.modalMessage.url = response.config.method;
                                    self.modalMessage.status = response.status;
                                    self.modalMessage.statusText = response.statusText;
                                    self.modalMessage.xhrStatus = response.xhrStatus;
                                    self.modalMessage.data = response.data;
                                    $('#modalWarning').modal('show');
                                } else {
                                    self.modalMessage.method = response.config.method;
                                    self.modalMessage.url = response.config.method;
                                    self.modalMessage.status = response.status;
                                    self.modalMessage.statusText = response.statusText;
                                    self.modalMessage.xhrStatus = response.xhrStatus;
                                    self.modalMessage.data = response.data;
                                    $('#modalError').modal('show');
                                }
                                document.getElementById("divLoading").style.display = "none";
                            })
                        } else {
                            document.getElementById("divLoading").style.display = "none";
                        }
                    }
                }
            }

            document.getElementById("inputText").focus();

            document.getElementById("divLoading").style.display = "none";

        }]);

