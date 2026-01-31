//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var dataApi1 = [];
            var sendDataReport = ['', ''];//string = '', number = null,[] = array
            var startDate = new Date();
            startDate = startDate.setDate(startDate.getDate() - 1);

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([1,3], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: fit-content;"  />');
                    $('input.search', this).on('keyup change clear', function () {
                        if (table1.column(i).search() !== this.value) {
                            table1
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
                r = _.contains([0], i);
                if (r) {
                    $(this).html('<button class="btn p-0"><i class="fa fa-circle-plus text-success" style="font-size: 20px;"></i></button>');
                }
            });

            var table1 = $("#table1").DataTable({
                "buttons": [
                    {
                        'text': '<i class="fa-solid fa-file-excel"></i> Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel1();
                            }, 100);
                        }
                    }, {
                        'text': '<i class="fa-solid fa-print"></i> Report',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.clickReport();
                        }
                    },
                ],
                "columnDefs": [
                    { 'targets': [7], "visible": false },
                ],
                "ordering": false,
                "orderCellsTop": true,
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickGetDataApi1 = function () {
                self.getDataApi1();
            }

            this.getDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var fDate = document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var line = '-'
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrder_WorkingLog/EmployeeWorkingTimeDaily?WorkDate=' + fDate + '&Line=' + line,
                }).then(function successCallback(response) {
                    sendDataReport = ['', ''];
                    sendDataReport = [fDate, line];
                    dataApi1 = [];
                    dataApi1 = _.sortBy(response.data, 'employeeID');
                    self.dataTable1();
                    document.getElementById("divLoading").style.display = "none";
                }, function (response) {
                    console.log(response);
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

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataApi1.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable1('', '', 0);
                    col[1] = dataApi1[i].employeeID;
                    col[2] = self.returnDataTable1(dataApi1[i], '', 3);
                    col[3] = self.returnDataTable1(dataApi1[i].transDetail, '', 2);
                    col[4] = self.returnDataTable1(dataApi1[i].totalWorkTime, '', 1);
                    col[5] = self.returnDataTable1(dataApi1[i].totalConfirmQty, '', 1);
                    col[6] = self.returnDataTable1(dataApi1[i].countTrans, '', 1);
                    col[7] = JSON.stringify(dataApi1[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.clickReport = function () {
                //R_EmployeeWorkingTimeDaily
                var m = JSON.stringify(sendDataReport)
                var n = Base64.encode(m);
                window.open('/viewsReport/R_EmployeeWorkingTimeDaily.html?' + n, '_blank');
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button class="btn p-0"><i class="fa fa-circle-plus text-success" style="font-size: 20px;"></i></button>';
                        break;
                    case 1:
                        if (data != 0) {
                            r = returnNumber(data, 0);
                        } else if (data == 0) {
                            r = "-";
                        }
                        break;
                    case 2:
                        r = returnNumber(_.reduce(_.pluck(data, 'planTime'), function (memo, num) { return memo + num; }, 0), 0);
                        break;
                    case 3:
                        if (data.transDetail[0].line != null) {
                            r = data.transDetail[0].line
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data != 0) {
                            r = returnNumber(data, 0);
                        } else if (data == 0) {
                            r = "-";
                        }
                        break;
                    case 1:
                        r = returnNumber(data, 1);
                        break;
                    case 2:
                        if (data != null) {
                            r = data
                        }
                        break;
                }
                return r;
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 12;
                var maxRow = 1;
                var dataHeader = [
                    ['Employee ID', 'Line', 'Order ID', 'Order Name', 'Operation ID', 'Resource ID', 'Start Date Time', 'End Date Time', 'Plan Time(นาที)', 'Work Time(นาที)', 'Work Time(%)', 'Trans Confirm Qty'],
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table1.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 0);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 12 },
                    { wch: 5 },
                    { wch: 8 },
                    { wch: 50 },
                    { wch: 12 },
                    { wch: 11 },
                    { wch: 18 },
                    { wch: 18 },
                    { wch: 15 },
                    { wch: 16 },
                    { wch: 14 },
                    { wch: 17 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'EmployeeWorkingTimeDaily_' + returnDate(new Date(), 8);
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
                var fontStyle1 = {
                    bold: 'true'
                }//ตัวหนา
                var fontStyle2 = {
                    color: {
                        rgb: "FFFFFF"
                    }
                }//ตัวอักษรสีขาว #FFFFFF
                var fillStyle1 = {
                    fgColor: {
                        rgb: "FF0000"
                    }
                }//ตัวพื้นหลังสีแดง #FF0000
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
                            var data1 = JSON.parse(_data[i][7]);
                            for (var l = 0; l < data1.transDetail.length; l++) {
                                data[data.length] = [
                                    { v: self.bodyExcelIf(data1.transDetail[l].employeeID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.transDetail[l].line, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.transDetail[l].productionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.transDetail[l].productText, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.transDetail[l].operationID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.transDetail[l].resourceID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.transDetail[l].startDateTime, 1), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1, }, z: "dd/mm/yyyy hh:mm:ss" },
                                    { v: self.bodyExcelIf(data1.transDetail[l].endDateTime, 1), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1, }, z: "dd/mm/yyyy hh:mm:ss" },
                                    { v: self.bodyExcelIf(data1.transDetail[l].planTime, 3), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\-" },
                                    { v: self.bodyExcelIf(data1.transDetail[l].workTime, 2), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0\;\-\#,##0\;\-" },
                                    { v: self.bodyExcelIf(data1.transDetail[l].per_WorkTime, 2), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0\;\-\#,##0\;\-" },
                                    { v: self.bodyExcelIf(data1.transDetail[l].transConfirmQty, 2), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0\;\-\#,##0\;\-" },
                                ]
                            }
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
                        if (_data != "") {
                            var data1 = new Date(_data)
                            data1 = data1.setSeconds(data1.getSeconds() - 4);
                            data = new Date(data1).toISOString();
                        }
                        break;
                    case 2:
                        data = returnNumber(_data, 2);
                        break;
                    case 3:
                        data = returnNumber(_data, 3);
                        break;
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

            $('#inputFDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                startDate: returnDate(startDate, 0),
                maxDate: returnDate(startDate, 0),
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#table1 thead').on('click', 'tr:nth-of-type(2) th:nth-of-type(1)  button i', function () {
                var td1 = $(this)
                var td2 = table1.data();

                if (td1[0].classList[1] == 'fa-circle-plus') {
                    td1[0].className = "fa fa-circle-minus text-danger";
                    if (td2.length != 0) {
                        for (var i = 0; i < td2.length; i++) {
                            var row = table1.row(i);
                            table1.row(i).nodes().to$()[0].classList.remove('info');
                            table1.rows(i).every(function (rowIdx, tableLoop, rowLoop) {
                                var d = this.data();
                                d[0] = '<button class="btn p-0"><i class="fa fa-circle-minus text-danger" style="font-size: 20px;"></i></button>';
                                this.data(d);
                                var data2 = JSON.parse(td2[i][7])
                                row.child(formatTable1(data2.transDetail), ['bg-lightgrey']).show();
                            })
                        }
                    }
                } else {
                    td1[0].className = "fa fa-circle-plus text-success";
                    if (td2.length != 0) {
                        for (var i = 0; i < td2.length; i++) {
                            var row = table1.row(i);
                            table1.row(i).nodes().to$()[0].classList.remove('info');
                            table1.rows(i).every(function (rowIdx, tableLoop, rowLoop) {
                                var d = this.data();
                                d[0] = '<button class="btn p-0"><i class="fa fa-circle-plus text-success" style="font-size: 20px;"></i></button>';
                                this.data(d);
                                row.child.hide();
                            })
                        }
                    }
                }
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[7]);

                var td = $(this)
                td[0].className = "";
                var row = table1.row(td.closest('tr'));
                if (row.child.isShown()) {
                    row.child.hide();
                    td[0].className = "fa fa-circle-plus text-success";
                } else {
                    row.child(formatTable1(data2.transDetail), ['bg-lightgrey']).show();
                    td[0].className = "fa fa-circle-minus text-danger";
                }
            });

            function formatTable1(data) {
                var r = '<div class="row m-2"><div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">';
                r += '<table id="table2" class="table table-bordered table-hover mb-0"><thead><tr>';
                r += '<th>Employee ID</th>';
                r += '<th>Line</th>';
                r += '<th>Order ID</th>';
                r += '<th>Order Name</th>';
                r += '<th>Operation ID</th>';
                r += '<th>Resource ID</th>';
                r += '<th>Start Date Time</th>';
                r += '<th>End Date Time</th>';
                r += '<th>Plan Time (นาที)</th>';
                r += '<th>Work Time (นาที)</th>';
                r += '<th>Work Time(%)</th>';
                r += '<th>Trans Confirm Qty</th>';
                r += '</tr></thead><body>';

                for (var i = 0; i < data.length; i++) {
                    r += '<tr>';
                    r += '<td>' + data[i].employeeID + '</td>';
                    r += '<td>' + self.returnDataTable2(data[i].line, '', 2); + '</td>';
                    r += '<td style="color: #000000;">' + data[i].productionOrderID + '</td>';
                    r += '<td style="color: #000000;">' + data[i].productText + '</td>';
                    r += '<td>' + data[i].operationID + '</td>';
                    r += '<td>' + data[i].resourceID + '</td>';
                    r += '<td>' + returnDate(data[i].startDateTime, 4); + '</td>';
                    r += '<td>' + returnDate(data[i].endDateTime, 4); + '</td>';
                    r += '<td>' + self.returnDataTable2(data[i].planTime, '', 0); + '</td>';
                    r += '<td style="color: #28a745;">' + self.returnDataTable2(data[i].workTime, '', 0); + '</td>';
                    if (data[i].per_WorkTime <= 100) {
                        r += '<td style="color: #28a745;">' + self.returnDataTable2(data[i].per_WorkTime, '', 1); + '</td>';
                    } else if (data[i].per_WorkTime > 100) {
                        r += '<td style="color: #dc3545;">' + self.returnDataTable2(data[i].per_WorkTime, '', 1); + '</td>';
                    }
                    r += '<td style="color: #007bff;">' + self.returnDataTable2(data[i].transConfirmQty, '', 0); + '</td>';
                    r += '</tr>';
                }
                r += '</body>';
                r += '</table></div></div>';
                return r;
            }

            document.getElementById("divLoading").style.display = "none";

        }]);