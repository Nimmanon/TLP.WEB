//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var dataApi1 = [];

            this.searchTable1 = function () {
                $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([0, 1, 2, 3, 4, 5, 6, 7, 14, 15], i);
                    if (r) {
                        table1.column(i).search('').draw();
                        switch (i) {
                            case 0:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:120px" />');
                                break;
                            case 1:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:100px" />');
                                break;
                            case 2:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:150px" />');
                                break;
                            case 3:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:120px" />');
                                break;
                            case 4:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:100px" />');
                                break;
                            case 5:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:80px" />');
                                break;
                            case 6:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:70px" />');
                                break;
                            case 7:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:80px" />');
                                break;
                            case 14:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:150px" />');
                                break;
                            case 15:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:150px" />');
                                break;
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:50px" />');
                        }

                        $('input.search', this).on('keyup change clear', function () {
                            if (table1.column(i).search() !== this.value) {
                                table1.column(i).search(this.value).draw();
                            }
                        });
                    }
                });
            }

            var table1 = $("#table1").DataTable({
                'columnDefs': [
                    { 'targets': [16], "visible": false },
                ],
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
                    },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            self.searchTable1();

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataApi1 = function () {
                var input1 = document.getElementsByName('input1')
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrder_WorkingLog/ConfirmProductionTask?StartDate=' + input1[0].value + '&EndDate=' + input1[1].value
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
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
                var info1 = table1.page.info();
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataApi1.length; i++) {
                    var col = [];
                    col[0] = dataApi1[i].productionOrderID
                    col[1] = dataApi1[i].productCategory
                    col[2] = dataApi1[i].mainOutputProduct
                    col[3] = dataApi1[i].productionTaskID
                    col[4] = dataApi1[i].operationTypeCode
                    col[5] = dataApi1[i].operationID
                    col[6] = dataApi1[i].resourceID
                    col[7] = dataApi1[i].employeeID
                    col[8] = returnDate(dataApi1[i].startDateTime, 4)
                    col[9] = returnDate(dataApi1[i].endDateTime, 4)
                    col[10] = dataApi1[i].totalTimeText
                    col[11] = dataApi1[i].transConfirmQty
                    col[12] = dataApi1[i].posted
                    col[13] = dataApi1[i].canceled
                    col[14] = dataApi1[i].logs
                    col[15] = dataApi1[i].cancelReason
                    col[16] = JSON.stringify(dataApi1[i]);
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

            this.clickGetDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi1();
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 16;
                var maxRow = 1;
                var dataHeader = [
                    [
                        'Production Order ID',
                        'Product Category',
                        'Main Output Product',
                        'Production Task ID',
                        'Operation Type',
                        'Operation ID',
                        'Resource ID',
                        'Employee ID',
                        'Start Date',
                        'End Date',
                        'Total Time',
                        'Trans Confirm Qty',
                        'Posted',
                        'Canceled',
                        'Logs',
                        'Cancel Reason',
                    ]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = dataApi1;
                var jsonBody = self.bodyExcelData(dataBody, 0);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 19 },
                    { wch: 16 },
                    { wch: 20 },
                    { wch: 17 },
                    { wch: 15 },
                    { wch: 12 },
                    { wch: 11 },
                    { wch: 12 },
                    { wch: 18 },
                    { wch: 18 },
                    { wch: 10 },
                    { wch: 17 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 50 },
                    { wch: 50 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'TaskConfirm_' + returnDate(new Date(), 8);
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
                            data[i] = [
                                { v: self.bodyExcelIf(_data[i].productionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].productCategory, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].mainOutputProduct, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].productionTaskID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].operationTypeCode, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].operationID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].resourceID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].employeeID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].startDateTime, 2), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1, }, z: "dd/mm/yyyy hh:mm:ss" },
                                { v: self.bodyExcelIf(_data[i].endDateTime, 2), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1, }, z: "dd/mm/yyyy hh:mm:ss" },
                                { v: self.bodyExcelIf(_data[i].totalTimeText, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].transConfirmQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: self.bodyExcelIf(_data[i].posted, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].canceled, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].logs, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].cancelReason, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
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
                        data = returnNumber(_data, 2);
                        break;//if ? _data : ""
                    case 2:
                        if (_data != "") {
                            var data1 = new Date(_data)
                            data1 = data1.setSeconds(data1.getSeconds() - 4);
                            data = new Date(data1).toISOString();
                        }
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
                timePicker: true,
                timePicker24Hour: true,
                locale: {
                    format: 'DD/MM/YYYY HH:mm:ss'
                }
            });

            $('#inputTDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                timePicker: true,
                timePicker24Hour: true,
                minDate: document.getElementById('inputFDate').value,
                endDate: document.getElementById('inputFDate').value,
                locale: {
                    format: 'DD/MM/YYYY HH:mm:ss'
                }
            });

            $('#inputFDate').on('change', '', function () {
                var min = document.getElementById('inputFDate').value;
                var reDate = new Date(returnDate(document.getElementById('inputFDate').value, 11));
                var max = returnDate(reDate.setDate(reDate.getDate() + 30), 4);
                $('#inputTDate').daterangepicker({
                    autoApply: true,
                    singleDatePicker: true,
                    showDropdowns: true,
                    timePicker: true,
                    timePicker24Hour: true,
                    minDate: min,
                    maxDate: max,
                    endDate: max,
                    locale: {
                        format: 'DD/MM/YYYY HH:mm:ss'
                    }
                });
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            document.getElementById("divLoading").style.display = "none";
        }]);