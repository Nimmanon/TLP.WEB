// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;
            var dataAll1 = [];

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0,1,2,3,4,5,6,7,9,10,11,12,13,14], i);
                if (r) {
                    switch (i) {
                        case 0:$(this).html('<input class="search" type="text" placeholder="Search" style="max-width:52px" />');break;
                        case 1:$(this).html('<input class="search" type="text" placeholder="Search" style="max-width:73px" />');break;
                        case 2:$(this).html('<input class="search" type="text" placeholder="Search" style="max-width:69px" />');break;
                        case 3:$(this).html('<input class="search" type="text" placeholder="Search" style="max-width:106px" />');break;
                        case 4:$(this).html('<input class="search" type="text" placeholder="Search" style="max-width:88px" />');break;
                        case 10: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:70px" />'); break;
                        default:
                            $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:150px" />');
                    }

                    $('input.search', this).on('keyup change clear', function () {
                        if (table1.column(i).search() !== this.value) {
                            table1
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
            });

            var table1 = $("#table1").DataTable({
                'columnDefs': [
                    { 'targets': [14], "visible": false },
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
                    }, {
                        'text': '<i class="fa-solid fa-file-excel"></i> Template',
                        'className': 'btn btn-secondary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel2();
                            }, 100);
                        }
                    },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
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
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi1();
            }

            this.getDataApi1 = function () {
                var fDate = document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var tDate = document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var inputText = '';
                if (document.getElementById('inputProduct').value != "") {
                    inputText = "?product=" + document.getElementById('inputProduct').value
                }

                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionScrap/GetShopFloorProductionScrap/' + fDate + '/' + tDate + inputText
                }).then(function successCallback(response) {
                    dataAll1 = [];
                    dataAll1 = response.data;
                    self.getDataTable1();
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

            this.getDataTable1 = function () {
                self.dataTable1();
            }

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataAll1.length; i++) {
                    var col = [];
                    col[0] = dataAll1[i].id;
                    col[1] = dataAll1[i].productionOrderID;
                    col[2] = dataAll1[i].productionTaskID;
                    col[3] = dataAll1[i].operationID;
                    col[4] = dataAll1[i].activityID;
                    col[5] = dataAll1[i].lineItemGroupID;
                    col[6] = dataAll1[i].productID;
                    col[7] = dataAll1[i].productName;
                    col[8] = returnNumber(dataAll1[i].scrapQty, 1);
                    col[9] = dataAll1[i].reasonDescription;
                    col[10] = dataAll1[i].macID;
                    col[11] = dataAll1[i].macname;
                    col[12] = dataAll1[i].createName;
                    col[13] = returnDate(dataAll1[i].creationDateTime, 4);
                    col[14] = JSON.stringify(dataAll1[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 14;
                var maxRow = 1;
                var dataHeader = [
                    ['ID', 'Order ID', 'Task ID', 'Operation ID', 'Activity ID', 'LineItem Group ID', 'Product ID', 'Product Name', 'Scrap Qty', 'Reason Description', 'Mac ID', 'Mac Name', 'Create Name', 'Creation Date Time',]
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
                    { wch: 6 },
                    { wch: 8 },
                    { wch: 8 },
                    { wch: 12 },
                    { wch: 10 },
                    { wch: 17 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 9 },
                    { wch: 20 },
                    { wch: 10 },
                    { wch: 20 },
                    { wch: 50 },
                    { wch: 19 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ConfirmScrapInShopfloor[Data]_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel2 = function () {
                var sheet = '';
                var maxCol = 10;
                var maxRow = 1;
                var dataHeader = [
                    ['ReffShopfloorID', 'ProductionOrderID', 'ProductionTaskID', 'OperationID', 'ActivityID', 'LineItemGroupID', 'ProductID', 'ProductName', 'ScrapQty', 'USERID']
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table1.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 1);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 15 },
                    { wch: 18 },
                    { wch: 16 },
                    { wch: 12 },
                    { wch: 9 },
                    { wch: 16 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 9 },
                    { wch: 7 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'NG_ByOrderTemplate';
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
                            var data1 = JSON.parse(_data[i][14]);
                            data[i] = [
                                { v: self.bodyExcelIf(data1.id, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productionTaskID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.operationID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.activityID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.lineItemGroupID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.scrapQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;" },
                                { v: self.bodyExcelIf(data1.reasonDescription, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.macID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.macname, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.createName, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.creationDateTime, 2), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1, },z:"dd/mm/yyyy hh:mm:ss" },
                            ]
                        }
                        break;//Excel1Sheets1
                    case 1:
                        for (var i = 0; i < _data.length; i++) {
                            var data1 = JSON.parse(_data[i][14]);
                            data[i] = [
                                { v: self.bodyExcelIf(data1.id, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productionTaskID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.operationID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.activityID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.lineItemGroupID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.scrapQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;" },
                                { v: self.bodyExcelIf(data1.userid, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                
                            ]
                        }
                        break;//Excel2Sheets1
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
                        data = returnDate(_data, 4);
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
                locale: {
                    format: 'DD/MM/YYYY'
                }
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

            $('#inputFDate').on('change', '', function () {
                $('#inputTDate').daterangepicker({
                    autoApply: true,
                    singleDatePicker: true,
                    showDropdowns: true,
                    minDate: document.getElementById('inputFDate').value,
                    locale: {
                        format: 'DD/MM/YYYY'
                    }
                });
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#inputProduct').on('keydown', '', function (e) {
                if (e.originalEvent.keyCode == 13) {
                    self.clickGetDataApi1();
                }
            });

            document.getElementById("divLoading").style.display = "none";

        }]);
