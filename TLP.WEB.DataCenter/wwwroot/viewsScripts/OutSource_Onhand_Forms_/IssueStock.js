//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var l = 0;
            var storeData = [];
            var storeInport = '';
            var issueStockAcc = new Audio('../audio/IssueStockAcc.mp3');
            var issueStockNotAcc = new Audio('../audio/IssueStockNotAcc.mp3');
            var notData = new Audio('../audio/NotData.mp3');
            var listData = [];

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
                    if (storeInport == document.getElementById("inputText").value) {
                        $http({
                            method: 'PUT',
                            headers: {
                                'Content-Type': 'application/json',
                                'Accept': 'application/json',
                                'x-csrf-token': 'fetch'
                            },
                            url: linkAPI() + '/apiTLP/OS_StockOnhand/Issue/' + document.getElementById("inputText").value,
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
                            if (response.status == 200) {
                                issueStockAcc.play();
                            }
                            document.getElementById("divLoading").style.display = "none";
                        }, function (response) {
                            if (response.status == 400) {
                                self.modalMessage.method = response.config.method;
                                self.modalMessage.url = response.config.method;
                                self.modalMessage.status = response.status;
                                self.modalMessage.statusText = response.statusText;
                                self.modalMessage.xhrStatus = response.xhrStatus;
                                self.modalMessage.data = response.data;
                                issueStockNotAcc.play();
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
                        $http({
                            method: 'GET',
                            headers: {
                                'Content-Type': 'application/json',
                                'Accept': 'application/json',
                                'x-csrf-token': 'fetch'
                            },
                            url: linkAPI() + '/apiTLP/OS_StockOnhand/Issue/' + document.getElementById("inputText").value,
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
                            };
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
                                listData[listData.length] = storeInport;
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
                    }
                }
            }

            this.buttonClickPrint = function () {
                if (listData.length != 0) {
                    //var listData = ['20211000014-1', '20211000014-2', '	20211000023-1', '20211000027-1', '20211000034-1','20211000034-2'];
                    var d = {
                        'type': 2,
                        'data': listData,
                    }
                    //var m = JSON.stringify(listData)
                    var m = JSON.stringify(d)
                    var d = Base64.encode(m);
                    self.dataTable2 = [];
                    listData = [];
                    l = 0;
                    storeData = [];
                    storeInport = '';
                    window.open('/viewsReport/R_IssueStock.html?' + d, '_blank');
                }
            }

            document.getElementById("inputText").focus();
            document.getElementById("divLoading").style.display = "none";
        }]);

