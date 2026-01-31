// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var item = [];

            this.modalMessageR = "";
            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };
            this.item = [];

            this.dataShow = {
                'domexp': '',//10
                'cust': '',//0
                'wo': '',//4
                'partNo': '',//1
                'partName': '',//2
                'qty': '',//5
                'line': '',//7
                'seq': '',//8
                'po': '',//6
                'shop': '',//9
                'productDetail': '',//3
            }

            this.getDataTable = function () {
                if (document.getElementById('inputPartName').value != '') {
                    $http({
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json',
                            'x-csrf-token': 'fetch'
                        },
                        url: linkAPI() + '/apiTLP/CustomerPackingTag_RePrint/GetCustItem/' + document.getElementById('inputPartName').value,
                    }).then(function successCallback(response) {
                        self.item = [];
                        item = [];

                        self.dataShow = {
                            'domexp': '',//dom,exp
                            'cust': '',//cust
                            'wo': '',//wo
                            'partNo': '',//Part No
                            'partName': '',//Part Name
                            'qty': '',//qty
                            'line': '',//line
                            'seq': '',//seq
                            'po': '',//po
                            'shop': '',//shop
                            'productDetail': '',
                        }

                        self.item = response.data;
                        item = response.data;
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
                    })
                } else {
                    self.item = [];
                    item = [];

                    self.dataShow = {
                        'domexp': '',//dom,exp
                        'cust': '',//cust
                        'wo': '',//wo
                        'partNo': '',//Part No
                        'partName': '',//Part Name
                        'qty': '',//qty
                        'line': '',//line
                        'seq': '',//seq
                        'po': '',//po
                        'shop': '',//shop
                        'productDetail': '',
                    }

                    document.getElementById("inputWO").disabled = true;
                    document.getElementById("inputQty").disabled = true;
                    document.getElementById("inputLine").disabled = true;
                    document.getElementById("inputSeq").disabled = true;
                    document.getElementById("inputPO").disabled = true;
                    document.getElementById("inputShop").disabled = true;

                    document.getElementById("inputWO").value = "";
                    document.getElementById("inputQty").value = "";
                    document.getElementById("inputLine").value = "";
                    document.getElementById("inputSeq").value = "";
                    document.getElementById("inputPO").value = "";
                    document.getElementById("inputShop").value = "";

                    document.getElementById("buttonPrint").style.display = "none";
                }
            }

            this.clickGetData = function (n) {
                self.dataShow.cust = n.productCust;
                self.dataShow.partNo = n.productId;
                self.dataShow.partName = n.productName;
                self.dataShow.productDetail = n.productDetail;
                document.getElementById('inputPartName').value = n.productName;
                document.getElementById("buttonPrint").style.display = "block"
                document.getElementById("inputWO").disabled = false;
                document.getElementById("inputQty").disabled = false;
                document.getElementById("inputLine").disabled = false;
                document.getElementById("inputSeq").disabled = false;
                document.getElementById("inputPO").disabled = false;
                document.getElementById("inputShop").disabled = false;
                self.item = [];
            }

            this.clickPostData = function () {
                self.dataShow.wo = document.getElementById("inputWO").value;
                self.dataShow.qty = document.getElementById("inputQty").value;
                self.dataShow.po = document.getElementById("inputPO").value;
                self.dataShow.line = document.getElementById("inputLine").value;
                self.dataShow.seq = document.getElementById("inputSeq").value;
                self.dataShow.shop = document.getElementById("inputShop").value;
                self.dataShow.domexp = document.getElementById("DE").value;
                var r = '';
                
                if (document.getElementById("inputWO").value == "") {
                    r = "กรุณาใส่WO";
                }

                if (document.getElementById("inputQty").value == "") {
                    r = "กรุณาใส่จำนวน";
                }

                if (document.getElementById("inputLine").value == "") {
                    r = "กรุณาใส่ Line";
                }

                if (r == '') {
                    $('#modalSave').modal('show');
                } else {
                    $('#modalMessage').modal('show');
                    self.modalMessageR = r;
                }
            }

            this.clickSaveData = function () {
                $('#modalSave').modal('hide');
                var data = [];
                data[0] = self.dataShow.cust;
                data[1] = self.dataShow.partNo;
                data[2] = self.dataShow.partName;
                data[3] = self.dataShow.productDetail;
                data[4] = self.dataShow.wo;
                data[5] = self.dataShow.qty;
                data[6] = self.dataShow.po;
                data[7] = self.dataShow.line;
                data[8] = self.dataShow.seq;
                data[9] = self.dataShow.shop;
                data[10] = self.dataShow.domexp;

                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/CustomerPackingTag_RePrint/CalSelectRePackingTag'
                }).then(function (response) {
                    self.item = [];
                    item = [];

                    self.dataShow = {
                        'domexp': '',//dom,exp
                        'cust': '',//cust
                        'wo': '',//wo
                        'partNo': '',//Part No
                        'partName': '',//Part Name
                        'qty': '',//qty
                        'line': '',//line
                        'seq': '',//seq
                        'po': '',//po
                        'shop': '',//shop
                        'productDetail': '',
                    }

                    document.getElementById("inputWO").disabled = true;
                    document.getElementById("inputQty").disabled = true;
                    document.getElementById("inputLine").disabled = true;
                    document.getElementById("inputSeq").disabled = true;
                    document.getElementById("inputPO").disabled = true;
                    document.getElementById("inputShop").disabled = true;

                    document.getElementById("inputWO").value = "";
                    document.getElementById("inputQty").value = "";
                    document.getElementById("inputLine").value = "";
                    document.getElementById("inputSeq").value = "";
                    document.getElementById("inputPO").value = "";
                    document.getElementById("inputShop").value = "";
                    document.getElementById("inputPartName").value = "";

                    

                    document.getElementById("buttonPrint").style.display = "none";
                    window.open('/viewsReport/R_PlanningsRePrint.html?' + response.data, '_blank');
                    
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
                });
            }

            this.getURL = function () {
                var string = window.location.search.replace('?', '');
                if (string != '') {
                    var n = Base64.decode(string);
                    n = JSON.parse(n);
                    self.dataShow.cust = n.cust;
                    self.dataShow.partNo = n.partNo;
                    self.dataShow.partName = n.partName;
                    self.dataShow.productDetail = n.productDetail;
                    document.getElementById('inputPartName').value = n.partName;
                    document.getElementById("buttonPrint").style.display = "block"
                    document.getElementById("inputWO").disabled = false;
                    document.getElementById("inputQty").disabled = false;
                    document.getElementById("inputLine").disabled = false;
                    document.getElementById("inputSeq").disabled = false;
                    document.getElementById("inputPO").disabled = false;
                    document.getElementById("inputShop").disabled = false;
                    self.item = [];
                }
            }

            self.getURL();
        }]);