// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }

            this.showDataTable1 = [];
            this.numberDataTable1 = 0;
            this.showDataTable2 = [];
            this.numberDataTable2 = 0;
            this.showDataTable3 = [];

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getCustomer = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductData/GetCust'
                }).then(function successCallback(response) {
                    var optionCustomer = $('#selectCustomer').select2({ 'width': 'calc(100% - 62.98px)' });
                    var d = [];
                    d[0] = {
                        'val': '',
                        'text': '----- เลือกทั้งหมด -----'
                    }
                    for (var i = 0; i < response.data.length; i++) {
                        d[i + 1] = {
                            'val': response.data[i].accountId,
                            'text': response.data[i].accountId + ' - ' + response.data[i].accountName,
                        }
                    }
                    var i = 0;
                    $.each(d, function () {
                        optionCustomer.append($("<option />").val(d[i].val).text(d[i].text));
                        i++;
                    });
                    self.getDataTableStep1();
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
                });
            }

            this.getDataTableStep1 = function () {
                self.showDataTable1 = [];
                self.numberDataTable1 = 0;
                self.showDataTable2 = [];
                self.numberDataTable2 = 0;
                if ($('#selectCustomer').val() != '') {
                    document.getElementById("divLoading").style.display = "block";
                    var fDate = "/" + document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                    var tDate = "/" + document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                    $http({
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json',
                            'x-csrf-token': 'fetch'
                        },
                        url: linkAPI() + '/apiTLP/CustomerInvoice_SAP/Get_CustomerInvoice_Header/' + $('#selectCustomer').val() + fDate + tDate
                    }).then(function successCallback(response) {
                        var d = [];
                        if (response.data != null) {
                            for (var i = 0; i < response.data.length; i++) {
                                d = {
                                    'invoiceID': response.data[i].invoiceID,
                                    'accountName': response.data[i].accountName,
                                    'invoiceDate': self.returnDate(response.data[i].invoiceDate, 0),
                                    'dueDate': self.returnDate(response.data[i].dueDate, 0),
                                    'accountID': response.data[i].accountID,
                                    'show': false,
                                }
                                self.showDataTable2[i] = d;
                                self.showDataTable1[i] = Object.assign([], d);
                                self.showDataTable1[i].show = true;
                            }
                            self.numberDataTable1 = self.showDataTable1.length;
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
                    });
                } else {
                    document.getElementById("divLoading").style.display = "none";
                    setTimeout(function () { $scope.$apply(); }, 100);
                }
            }

            this.buttonClickSelectTable1 = function (n) {
                if (n == 'All') {
                    var i = 0;
                    var n = self.showDataTable1.length;
                    do {
                        self.showDataTable1[i].show = false;
                        self.showDataTable2[i].show = true;
                        i++;
                    } while (i < n)
                    self.numberDataTable1 = 0;
                    self.numberDataTable2 = self.showDataTable2.length;
                } else {
                    self.showDataTable1[n].show = false;
                    self.showDataTable2[n].show = true;
                    self.numberDataTable1--;
                    self.numberDataTable2++;
                }
            }

            this.buttonClickCancelTable2 = function (n) {
                if (n == 'All') {
                    var i = 0;
                    var n = self.showDataTable2.length;
                    do {
                        self.showDataTable1[i].show = true;
                        self.showDataTable2[i].show = false;
                        i++;
                    } while (i < n)
                    self.numberDataTable1 = self.showDataTable1.length;
                    self.numberDataTable2 = 0;
                } else {
                    self.showDataTable1[n].show = true;
                    self.showDataTable2[n].show = false;
                    self.numberDataTable1++;
                    self.numberDataTable2--;
                }

            }

            this.buttonClickCalculatePacking = function () {
                var d = [];
                var l = 0;
                for (var i = 0; i < self.showDataTable2.length; i++) {
                    if (self.showDataTable2[i].show == true) {
                        d[l] = {
                            'invoiceID': self.showDataTable2[i].invoiceID
                        }
                        l++;
                    }
                }
                self.getDataTableStep2(d);
            }

            this.getDataTableStep2 = function (n) {
                document.getElementById("divLoading").style.display = "block";
                var d = JSON.stringify(n);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CustomerInvoice_SAP/Cal_CustomerInvoice_PackingTag',
                    data: d,
                }).then(function successCallback(response) {
                    var data = [];
                    self.showDataTable3 = [];
                    var l = 1;
                    var idData = '';
                    var lineData = '';
                    var textData = '';
                    var max = [];
                    for (var i = 0; i < response.data.length; i++) {
                        if (idData != response.data[i].invoiceID || lineData != response.data[i].invoiceLineID || textData != response.data[i].productName) {
                            l = 1;
                            idData = response.data[i].invoiceID;
                            lineData = response.data[i].invoiceLineID;
                            textData = response.data[i].productName;
                            max = _.where(response.data, { invoiceID: idData, invoiceLineID: lineData, productName: textData });
                        }
                        data = {
                            'invoiceID': response.data[i].invoiceID,
                            'productName': response.data[i].productName,
                            'invoiceLineID': response.data[i].invoiceLineID,
                            'pageMax': self.returnNumber(max.length, 0),
                            'page': l,
                            'tagQty': self.returnNumber(response.data[i].tagQty,0),
                            'invoiceLineID': response.data[i].invoiceLineID,
                            'pack': response.data[i].pack,
                            'qty': response.data[i].qty,
                        }
                        self.showDataTable3[i] = data
                        l++;
                    }
                    document.getElementById('divStep1').style.display = 'none';
                    document.getElementById('divStep2').style.display = 'block';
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
                });
            }

            this.buttonClickDeleteTable3 = function (n) {
                self.showDataTable3.splice(n, 1);
                var allData = Object.assign([], self.showDataTable3);
                var data = [];
                self.showDataTable3 = [];
                var l = 1;
                var idData = '';
                var lineData = '';
                var textData = '';
                var max = [];
                for (var i = 0; i < allData.length; i++) {
                    if (idData != allData[i].invoiceID || lineData != allData[i].invoiceLineID || textData != allData[i].productName) {
                        l = 1;
                        idData = allData[i].invoiceID;
                        lineData = allData[i].invoiceLineID;
                        textData = allData[i].productName;
                        max = _.where(allData, { invoiceID: idData, invoiceLineID: lineData, productName: textData });
                    }
                    data = {
                        'invoiceID': allData[i].invoiceID,
                        'productName': allData[i].productName,
                        'invoiceLineID': allData[i].invoiceLineID,
                        'pageMax': self.returnNumber(max.length, 0),
                        'page': l,
                        'tagQty': self.returnNumber(allData[i].tagQty, 0),
                        'invoiceLineID': allData[i].invoiceLineID,
                        'pack': allData[i].pack,
                        'qty': allData[i].qty,
                    }
                    self.showDataTable3[i] = data
                    l++;
                }

            }

            this.buttonClickBackStep1 = function () {
                document.getElementById('divStep1').style.display = 'block';
                document.getElementById('divStep2').style.display = 'none';
            }

            this.buttonClickPrint = function () {
                document.getElementById("divLoading").style.display = "block";
                var r = [];
                for (var i = 0; i < self.showDataTable3.length; i++) {
                    r[i] = {
                        'invoiceID': self.showDataTable3[i].invoiceID,
                        'invoiceLineID': self.showDataTable3[i].invoiceLineID,
                        'pack': self.showDataTable3[i].pack,
                        'page': self.showDataTable3[i].page,
                        'productName': self.showDataTable3[i].productName,
                        'tagQty': self.returnNumber(self.showDataTable3[i].tagQty, 2),
                        'qty': self.showDataTable3[i].qty,
                    }
                }
                var d = JSON.stringify(r);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CustomerInvoice_SAP/Create_TMP_CustomerInvoice_PackingTag',
                    data: d,
                }).then(function successCallback(response) {
                    var n = response.data;
                    window.open('/viewsReport/R_PlanningsCustomerInvoice.html?' + n, '_blank');
                    document.getElementById('divStep1').style.display = 'block';
                    document.getElementById('divStep2').style.display = 'none';
                    var i = 0;
                    var n = self.showDataTable2.length;
                    do {
                        self.showDataTable1[i].show = true;
                        self.showDataTable2[i].show = false;
                        i++;
                    } while (i < n)
                    self.numberDataTable1 = self.showDataTable1.length;
                    self.numberDataTable2 = 0;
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
                });
            }

            this.blurQty = function (n, m) {
                if (n == '' || n == 0) {
                    n = 0;
                    self.showDataTable3[m].tagQty = n;

                }
            }

            this.changeQty = function (n, m) {
                if (n != '') {
                    n = self.returnNumber(n, 0);
                    if (n == 0) {
                        n = '';
                    }
                    self.showDataTable3[m].tagQty = n;
                }
            }

            this.returnDate = function (n, m) {
                var r = '';
                switch (m) {
                    case 0:// DD/MM/YYYY = 09/12/2021
                        r = new Date(n).toLocaleDateString('en-GB')
                        break;
                    case 1:// YYYY-MM-DD = 2021-12-09
                        var split = n;
                        var arratSplit = split.split('/');
                        r = arratSplit[2] + '-' + arratSplit[1] + '-' + arratSplit[0]
                        break;
                    case 2:// YYYY-MM-DD = 2021-12-09T00:00:00
                        var split = n;
                        var arratSplit = split.split('/');
                        r = arratSplit[2] + '-' + arratSplit[1] + '-' + arratSplit[0] + 'T00:00:00'
                        break;
                    case 3://  DD/MM/YY = 09/12/21
                        r = new Date(n).toLocaleDateString('en-GB', { day: "2-digit", month: "2-digit", year: "2-digit" })
                        break;
                }
                return r;
            }

            this.returnNumber = function (n, m) {
                var r = '';
                n = n.toString();
                n = n.replace(/[^0-9\.]+/g, '')
                switch (m) {
                    case 0://#,### string
                        n = parseFloat(n).toFixed(0);
                        r = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                        break;
                    case 1://#,###.## string
                        n = parseFloat(n).toFixed(2);
                        r = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                        break;
                    case 2://#### int
                        r = parseInt(n)
                        break;
                    case 3://####.## float
                        r = parseFloat(n)
                        break;
                    case 4://#,###.# string
                        n = parseFloat(n).toFixed(1);
                        r = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                        break;
                    case 5://#,###.#### string
                        n = parseFloat(n).toFixed(4);
                        r = n.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
                        break;
                    case 6://#,###.### string
                        n = parseFloat(n).toFixed(3);
                        r = n.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
                        break;
                }
                return r;
            }

            $('#inputFDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputFDate').on('change', '', function () {
                document.getElementById('divStep1').style.display = 'block';
                document.getElementById('divStep2').style.display = 'none';
                document.getElementById("inputSearch").value = '';
                $('#inputTDate').daterangepicker({
                    autoApply: true,
                    singleDatePicker: true,
                    showDropdowns: true,
                    minDate: document.getElementById('inputFDate').value,
                    locale: {
                        format: 'DD/MM/YYYY'
                    }
                });
                self.getDataTableStep1();
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#inputTDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                minDate: document.getElementById('inputFDate').value,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputTDate').on('change', '', function () {
                document.getElementById('divStep1').style.display = 'block';
                document.getElementById('divStep2').style.display = 'none';
                document.getElementById("inputSearch").value = '';
                self.getDataTableStep1();
            });

            $('#selectCustomer').on('change', '', function () {
                document.getElementById('divStep1').style.display = 'block';
                document.getElementById('divStep2').style.display = 'none';
                document.getElementById("inputSearch").value = '';
                self.getDataTableStep1();
            });

            $('#inputSearch').on('keyup', '', function () {
                var input, filter, table, tr, td, i, txtValue;
                input = document.getElementById("inputSearch");
                filter = input.value.toUpperCase();
                table = document.getElementById("table1");
                tr = table.getElementsByTagName("tr");
                for (i = 0; i < tr.length; i++) {
                    td = tr[i].getElementsByTagName("td")[1];
                    if (td) {
                        txtValue = td.textContent || td.innerText;
                        if (txtValue.toUpperCase().indexOf(filter) > -1) {
                            tr[i].style.display = "";
                        } else {
                            tr[i].style.display = "none";
                        }
                    }
                }
                //setTimeout(function () { $scope.$apply(); }, 0);
            });

            self.getCustomer();
        }]);