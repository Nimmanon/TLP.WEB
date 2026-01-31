//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {

            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var string = window.location.search.replace('?', '');
            var array1 = Base64.decode(string);
            var array2 = JSON.parse(array1);
            var dataApi1 = [];
            var checkbox1 = false;
            let controller1 = new AbortController();
            let signal1 = controller1.signal;

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2, 3, 6, 7, 11], i);
                if (r) {
                    switch (i) {
                        case 11:
                            $(this).html('<div class="icheck-primary my-0"><input type="checkbox" style="width:0px" id="checkbox1"><label for="checkbox1">มากกว่า0</label></div>');
                            break;
                        default:
                            $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:150px" />');
                    }
                    if (i == 11) {
                        $('#checkbox1', this).on('change', function () {
                            checkbox1 = this.checked;
                            $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                if (settings.sTableId === 'table1') {
                                    var data1 = data[11];
                                    if (data1 !== undefined) {
                                        var jsonText = "";
                                        if (data1 == "-") {
                                            jsonText = 0
                                        } else {
                                            jsonText = returnNumber(data1, 3);
                                        }
                                        if (checkbox1) {
                                            if (jsonText > 0) {
                                                return true;
                                            } else {
                                                return false;
                                            }
                                        } else {
                                            return true;
                                        }
                                    }
                                } else {
                                    return true;
                                }
                            });
                            table1.draw();
                        });
                    } else {
                        $('input.search', this).on('keyup change clear', function () {
                            if (table1.column(i).search() !== this.value) {
                                table1
                                    .column(i)
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    }
                }
            });

            var table1 = $("#table1").DataTable({
                "createdRow": function (row, data) {
                    for (var i = 0; i < data.length; i++) {
                        $('td', row).eq(i).css("background-color", "#f2f0f5");
                        if (data[0] == "Stock") {
                            var r = _.contains([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], i);
                            if (r) {
                                $('td', row).eq(i).css("background-color", "#dce6f0");
                            }
                        }

                        if (data[0] == "Forecasts") {
                            var r = _.contains([0, 1, 2, 3, 4, 5, 6, 7], i);
                            if (r) {
                                $('td', row).eq(i).css("background-color", "#fff6d9");
                            }
                        }

                        if (data[0] == "Confirms") {
                            var r = _.contains([0, 1, 2, 3, 4, 5, 6, 7], i);
                            if (r) {
                                $('td', row).eq(i).css("background-color", "#d8e4bc");
                            }
                        }

                        if (returnNumber(data[11], 3) < 0) {
                            $('td', row).eq(11).css("background-color", "#ffc8ce");
                        }
                    }
                },
                "fixedHeader": true,
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.show1 = "";

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.checkRunApi = function () {
                if (array2.api) {
                    self.getDataApi1();
                } else {
                    self.getDataApi2();
                }
            }

            this.getDataApi1 = function () {
                fetch(linkAPI() + '/apiTLP/BalanceRM_View/BalanceMatSplitProductType_ByProductId?HeaderId=' + array2.HeaderId + '&ProductId=' + array2.ProductId + '&UnitId=' + array2.UnitId, {
                    method: 'get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal1,
                }).then((response) => response.json())
                    .then((data) => {
                        dataApi1 = [];
                        dataApi1 = data;
                        self.show1 = array2.ProductId + " - " + array2.ProductName;
                        document.getElementById('timeUP1').value = returnDate(new Date(), 4);
                        setTimeout(function () { $scope.$apply(); }, 10);
                        self.dataTable1();
                        timeloop1 = setTimeout(function () {
                            self.getDataApi1();
                        }, 60 * 1000);
                        document.getElementById("divLoading").style.display = "none";
                    }).catch(function (err) {
                        console.log(err);
                        document.getElementById("divLoading").style.display = "none";
                    });
            }

            this.getDataApi2 = function () {
                fetch(linkAPI() + '/apiTLP/BalanceRM_View/BalanceMatSumProductType_ByProductId?HeaderId=' + array2.HeaderId + '&ProductId=' + array2.ProductId + '&UnitId=' + array2.UnitId, {
                    method: 'get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal1,
                }).then((response) => response.json())
                    .then((data) => {
                        dataApi1 = [];
                        dataApi1 = data;
                        self.show1 = array2.ProductId + " - " + array2.ProductName;
                        document.getElementById('timeUP1').value = returnDate(new Date(), 4);
                        setTimeout(function () { $scope.$apply(); }, 10);
                        self.dataTable1();
                        timeloop1 = setTimeout(function () {
                            self.getDataApi2();
                        }, 60 * 1000);
                        document.getElementById("divLoading").style.display = "none";
                    }).catch(function (err) {
                        console.log(err);
                        document.getElementById("divLoading").style.display = "none";
                    });
            }

            this.dataTable1 = function () {
                var info1 = table1.page.info();
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataApi1.length; i++) {
                    var col = [];
                    col[0] = dataApi1[i].docType;
                    col[1] = dataApi1[i].keyReference;
                    col[2] = dataApi1[i].docId;
                    col[3] = dataApi1[i].productName;
                    col[4] = returnDate(dataApi1[i].actionDate, 4);
                    col[5] = returnDate(dataApi1[i].estDate, 4);
                    col[6] = dataApi1[i].periodWeek;
                    col[7] = dataApi1[i].unitName;
                    col[8] = self.returnFormatTable1(dataApi1[i].broughtForward, '', 0);
                    col[9] = self.returnFormatTable1(dataApi1[i].in, '', 0);
                    col[10] = self.returnFormatTable1(dataApi1[i].out, '', 0);
                    col[11] = self.returnFormatTable1(dataApi1[i].balance, '', 0);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw(false);
                var info2 = table1.page.info();
                if (info1.page > (info2.pages - 1)) {
                    table1.page(info2.pages - 1).draw(false);
                } else {
                    table1.page(info1.page).draw(false);
                }
            }

            this.clickRefreshAPI1 = function () {
                document.getElementById("divLoading").style.display = "block";
                clearTimeout(timeloop1);
                controller1.abort();
                controller1 = new AbortController();
                signal1 = controller1.signal;
                self.checkRunApi();
            }

            this.returnFormatTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (returnNumber(data, 3) != 0) {
                            r = returnNumber(data, 1);
                        } else {
                            r = "-";
                        }
                        break;
                }
                return r;
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 12;
                var maxRow = 2;
                var dataHeader = [
                    [self.show1],
                    ['Doc Type', 'Key Reference', 'Doc Id', 'Product Name', 'Action Date', 'Est Date', 'Period Week', 'Unit Name', 'Brought Forward', 'In', 'Out', 'Balance']
                ];
                var dataNullHeader = [
                    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table1.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 0);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var merge = [
                    //row1
                    { s: { r: 0, c: 0 }, e: { r: 0, c: 11 } },//A1:O1
                ];
                sheet["!merges"] = merge;
                var wscols = [//number 9, Text 50
                    { wch: 9 },
                    { wch: 14 },
                    { wch: 9 },
                    { wch: 50 },
                    { wch: 18 },
                    { wch: 18 },
                    { wch: 13 },
                    { wch: 10 },
                    { wch: 16 },
                    { wch: 9 },
                    { wch: 9 },
                    { wch: 11 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'BalanceTransaction_' + returnDate(new Date(), 8);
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
                var styleCss1 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    }
                }

                var styleCss2 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'left',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    }
                }

                var styleCss3 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'right',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    }
                }
                //-----
                var data = [];
                //-----
                switch (_n) {
                    case 0:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: self.bodyExcelIf(_data[i][0], 0), t: "s", s: styleCss1, },
                                { v: self.bodyExcelIf(_data[i][1], 0), t: "s", s: styleCss1, },
                                { v: self.bodyExcelIf(_data[i][2], 0), t: "s", s: styleCss1, },
                                { v: self.bodyExcelIf(_data[i][3], 0), t: "s", s: styleCss2, },
                                { v: self.bodyExcelIf(_data[i][4], 2), t: self.bodyExcelIf(_data[i][4], 3), s: styleCss1, z: "dd/mm/yyyy hh:mm:ss" },
                                { v: self.bodyExcelIf(_data[i][5], 2), t: self.bodyExcelIf(_data[i][5], 3), s: styleCss1, z: "dd/mm/yyyy hh:mm:ss" },
                                { v: self.bodyExcelIf(_data[i][6], 0), t: "s", s: styleCss1, },
                                { v: self.bodyExcelIf(_data[i][7], 0), t: "s", s: styleCss1, },
                                { v: self.bodyExcelIf(_data[i][8], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' },
                                { v: self.bodyExcelIf(_data[i][9], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' },
                                { v: self.bodyExcelIf(_data[i][10], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' },
                                { v: self.bodyExcelIf(_data[i][11], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' },
                            ]
                        }
                        break;//Excel1Sheets1
                }
                //-----
                return data;
            }

            this.bodyExcelIf = function (_data, _n) {
                var data;
                //-----
                switch (_n) {
                    case 0:
                        if (_data != null) {
                            data = _data;
                        } else {
                            data = "";
                        }
                        break;//if ? _data : ""
                    case 1:
                        if (_data == "-") {
                            data = 0;
                        } else {
                            data = returnNumber(_data, 2);
                        }
                        break;//if ? _data : ""
                    case 2:
                        if (_data != "") {
                            var data1 = new Date(returnDate(_data, 11));//เอาเวลา
                            data1.setSeconds(data1.getSeconds() - 4);
                            data = new Date(data1).toISOString();
                        } else {
                            data = "";
                        }
                        break;//show วันที่ ไม่มีเวลา
                    case 3:
                        if (_data != "") {
                            data = "d";
                        } else {
                            data = "n";
                        }
                        break;//show วันที่ ไม่มีเวลา
                    //case : break;
                }
                //-----
                return data;
            }

            function s2ab(s) {
                var buf = new ArrayBuffer(s.length);
                var view = new Uint8Array(buf);
                for (var i = 0; i < s.length; i++) view[i] = s.charCodeAt(i) & 0xFF;
                return buf;
            }

            self.checkRunApi();

        }]);

