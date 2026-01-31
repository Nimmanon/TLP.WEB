// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input type="text" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").DataTable({
                "initComplete": function () {
                    this.api().columns().every(function () {
                        var that = this;
                        $('input', this.footer()).on('keyup change clear', function () {
                            if (that.search() !== this.value) {
                                that
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    });
                },
                "buttons": [
                    {
                        'text': 'Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.getFileExcel1();
                        }
                    }
                ],
                "autoWidth": false,
                "pageLength": 25,
                "order": [[1, "asc"]],
                "columnDefs": [
                    { 'targets': [0], 'orderable': false, },
                    { "targets": [0], "width": "12%", },
                    { "targets": [1], "width": "10%", },
                    { "targets": [2], "width": "16%", },
                    { "targets": [3], "width": "42%", },
                    { "targets": [4], "width": "10%", },
                    { "targets": [5], "width": "10%", },
                    { "targets": [6], "visible": false },
                ],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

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
                        'text': '----- กรุณาเลือกลูกค้า -----'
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
                    self.getDataTable1();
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

            this.getDataTable1 = function () {
                if ($('#selectCustomer').val() != '') {
                    document.getElementById("divLoading").style.display = "block";
                    $http({
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json',
                            'x-csrf-token': 'fetch'
                        },
                        url: linkAPI() + '/apiTLP/ProductData/GetProduct/' + $('#selectCustomer').val()
                    }).then(function successCallback(response) {
                        table1.clear().draw();
                        var dataTable1 = [];
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = self.returnDataTable1(response.data[i], i, 0);
                            col[1] = response.data[i].productId;
                            col[2] = response.data[i].productDetail;
                            col[3] = response.data[i].productName;
                            col[4] = response.data[i].productWeight;
                            col[5] = response.data[i].weightScale;
                            col[6] = JSON.stringify(response.data[i]);
                            dataTable1[i] = col;
                        }
                        table1.rows.add(dataTable1).draw();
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
            }

            this.reData = function (n) {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/DUMPDATA_SAP/ProductData/' + n,
                }).then(function successCallback(response) {
                    self.getDataTable1();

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

            this.clickReData = function () {
                document.getElementById('inputProductID').value = '';
                document.getElementById('inputProductID').focus();
                $('#modalReData').modal('show');
            }

            this.clickReDataOK = function () {
                $('#modalReData').modal('hide');
                self.reData(document.getElementById('inputProductID').value);
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button type="button" class="btn btn-info mr-2" style="padding: 0px 5px">Print</button><button type="button" class="btn btn-success mr-2" style="padding: 0px 5px">ReData</button><button type="button" class="btn btn-primary mr-2" style="padding: 0px 5px">Image</button>';
                        break
                }
                return r;
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 5;
                var maxRow = 1;
                var dataHeader = [
                    [
                        "Product ID",
                        "Product Detail",
                        "Product Name",
                        "Product Weight",
                        "Weight Scale",
                    ],
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table1.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 0);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 50 },
                    { wch: 15 },
                    { wch: 12 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'Product_Data_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.headerExcelData = function (_data, _null, _r, _c, _n) {
                var alignmentStyle1 = {
                    vertical: 'center',
                    horizontal: 'center',
                }//ตรงกลางช่อง 
                var fontStyle1 = {
                    bold: 'true'
                }//ตัวหนา
                var borderStyle1 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "thin", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบ
                var borderStyle2 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "medium", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบล่างหนา
                //-----
                var data = [];
                //-----
                switch (_n) {
                    //case 1: break;
                    default:
                        for (var i = 0; i < _r; i++) {
                            var r = [];
                            var j = 0;
                            for (var l = 0; l < _c; l++) {
                                var n = false;
                                if (_null[i].length != 0) {
                                    n = _.contains(_null[i], l);
                                }
                                if (n) {
                                    if (i == (_r - 1)) {
                                        r[l] = { v: "", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle2, } };
                                    } else {
                                        r[l] = { v: "", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
                                    }
                                } else {
                                    if (i == (_r - 1)) {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle2, } };
                                    } else {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
                                    }
                                    j++
                                }
                            }
                            data[i] = r
                        }
                }
                //-----
                return data;
            }

            this.bodyExcelData = function (_data, _n) {
                var alignmentStyle1 = {
                    vertical: 'center',
                    horizontal: 'center',
                }//ตรงกลางช่อง
                var alignmentStyle2 = {
                    vertical: 'center',
                    horizontal: 'left',
                }//ตรงกลางซ้าย
                var alignmentStyle3 = {
                    vertical: 'center',
                    horizontal: 'right',
                }//ตรงกลางขวา
                var borderStyle1 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "thin", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบ
                //-----
                var data = [];
                //-----
                switch (_n) {
                    case 0:
                        for (var i = 0; i < _data.length; i++) {
                            var jsonData = JSON.parse(_data[i][6]);
                            data[i] = [
                                { v: jsonData.productId, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.returnExcel1(jsonData.productDetail,0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: jsonData.productName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: returnNumber(jsonData.productWeight, 3), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.000000\;\-\#,##0.000000\;\" \-\"" },
                                { v: jsonData.weightScale, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel1Sheets1
                }
                //-----
                return data;
            }

            this.returnExcel1 = function (data,type) {
                var data1;
                switch (type) {
                    case 0:
                        if (data == null) {
                            data1 = ""
                        } else {
                            data1 = data
                        }
                        break;
                }
                return data1;
            }

            function s2ab(s) {
                var buf = new ArrayBuffer(s.length);
                var view = new Uint8Array(buf);
                for (var i = 0; i < s.length; i++) view[i] = s.charCodeAt(i) & 0xFF;
                return buf;
            }

            $('#selectCustomer').on('select2:select', function (e) {
                table1.clear().draw();
                self.getDataTable1()
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button.btn-info', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var n = Base64.encode(data[6]);
                window.open('/viewsReport/R_MarketingProductBomDetail.html?' + n, '_blank');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button.btn-success', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.reData(data[1]);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button.btn-primary', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var n = data[1]
                window.open('/QualityAssurance_Forms_/InspectionImage?' + n, '_blank');;
            });

            self.getCustomer();
        }]);