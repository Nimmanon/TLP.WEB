// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;
            var dataAll1 = [];

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2, 3, 4, 5, 6, 8, 9, 10], i);
                if (r) {
                    switch (i) {
                        case 2: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:79px" />'); break;
                        case 3: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:64px" />'); break;
                        case 4: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:116px" />'); break;
                        case 8: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:50px" />'); break;
                        case 9: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:99px" />'); break;
                        case 10: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:61px" />'); break;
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
                    { 'targets': [11], "visible": false },
                ],
                "buttons": [
                    {
                        'text': '<i class="fa-solid fa-magnifying-glass"></i> ค้นหา',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            self.getDataApi1();
                        }
                    }, {
                        'text': '<i class="fa-solid fa-file-excel"></i> Template',
                        'className': 'btn btn-secondary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel1();
                            }, 100);
                        }
                    }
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

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OutSource/GetTemplateStockOS',
                }).then(function successCallback(response) {
                    dataAll1 = [];
                    dataAll1 = response.data;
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
                for (var i = 0; i < dataAll1.length; i++) {
                    var col = [];
                    col[0] = dataAll1[i].productionOrderID;
                    col[1] = dataAll1[i].productionTaskID;
                    col[2] = dataAll1[i].operationID;
                    col[3] = dataAll1[i].activityID;
                    col[4] = dataAll1[i].lineItemGroupID;
                    col[5] = dataAll1[i].productID;
                    col[6] = dataAll1[i].productName;
                    col[7] = returnNumber(dataAll1[i].quantity, 1)
                    col[8] = dataAll1[i].identifiedStock;
                    col[9] = dataAll1[i].unitCode;
                    col[10] = dataAll1[i].sourceLogisticsAreaID;
                    col[11] = JSON.stringify(dataAll1[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 13;
                var maxRow = 1;
                var dataHeader = [
                    ["ProductionOrderID", "ProductionTaskID", "OperationID", "ActivityID", "LineItemGroupID", "ProductID", "ProductName", "Quantity", "UserID", "IdentifiedStock", "UnitCode", "SourceLogisticsAreaID", "TargetLogisticsAreaID",]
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
                    { wch: 19 },
                    { wch: 17 },
                    { wch: 12 },
                    { wch: 10 },
                    { wch: 18 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 15 },
                    { wch: 10 },
                    { wch: 22 },
                    { wch: 22 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'TemplateStockOS[Data]_' + returnDate(new Date(), 8);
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
                            var data1 = JSON.parse(_data[i][11]);
                            data[i] = [
                                { v: self.bodyExcelIf(data1.productionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productionTaskID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.operationID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.activityID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.lineItemGroupID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.quantity, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;" },
                                { v: self.bodyExcelIf(data1.userID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.identifiedStock, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.unitCode, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.sourceLogisticsAreaID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.targetLogisticsAreaID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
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

            document.getElementById("divLoading").style.display = "none";
        }]);