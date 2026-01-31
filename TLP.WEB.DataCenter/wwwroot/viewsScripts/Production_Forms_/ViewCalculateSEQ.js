//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var dataApi1 = [];
            var dataApi2 = [];
            var dataDelete1 = '';
            var dataGet1 = '';

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([4, 5, 9, 10], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: fit-content;" />');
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
                "columnDefs": [
                    { 'targets': [12], "visible": false },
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
                        'text': '<i class="fa-solid fa-arrows-rotate"></i> Refresh',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            location.reload();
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

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Cal_SeqProduction_Header',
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
                })
            }

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataApi1.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable1(dataApi1[i].calComplete, i, 0);
                    col[1] = self.returnDataTable1(dataApi1[i].calComplete, i, 2);
                    col[2] = self.returnDataTable1(dataApi1[i].calComplete, i, 1);
                    col[3] = self.returnDataTable1(dataApi1[i].calComplete, i, 4);
                    col[4] = dataApi1[i].seqPeriod;
                    col[5] = dataApi1[i].seqName;
                    col[6] = returnNumber(dataApi1[i].estimateDays, 0);
                    col[7] = dataApi1[i].bomchange;
                    col[8] = returnNumber(dataApi1[i].bomChangeRate, 0);
                    col[9] = dataApi1[i].wH_Level1;
                    col[10] = self.returnDataTable1(dataApi1[i].wH_Level2, i, 3);
                    col[11] = returnDate(dataApi1[i].createDate, 4);
                    col[12] = JSON.stringify(dataApi1[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.clickDeleteDataApi1 = function () {
                self.deleteDataApi1();
            }

            this.deleteDataApi1 = function () {
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Delete_PlanSEQ?HeaderId=' + dataDelete1,
                }).then(function successCallback(response) {
                    dataDelete1 = '';
                    $('#modalDeleteDataApi1').modal('hide');
                    self.getDataApi1();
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
                })
            }

            this.returnDataTable1 = function (data, index, tepy) {
                var r = '';
                switch (tepy) {
                    case 0:
                        if (data) {
                            r = '<button type="button" class="btn btn-success py-0">View</button>';
                        } else {
                            r = '<button type="button" class="btn btn-warning py-0">Edit</button>';
                        }
                        break;
                    case 1:
                        if (data) {
                            r = '<div style="display: flex;align-items: center;justify-content: center;"><input type="checkbox" onclick="return false;" checked /></div>';
                        } else {
                            r = '<div style="display: flex;align-items: center;justify-content: center;"><input type="checkbox" onclick="return false;" /></div>';
                        }
                        break;
                    case 2:
                        if (data) {
                            r = '<button type="button" class="btn btn-danger py-0" disabled>Delete</button>';
                        } else {
                            r = '<button type="button" class="btn btn-danger py-0">Delete</button>';
                        }
                        break;
                    case 3:
                        if (data == null) {
                            r = 'ไม่ระบุ';
                        } else {
                            r = data;
                        }
                        break;
                    case 4:
                        if (data) {
                            r = '<button type="button" class="btn btn-primary py-0">Excel</button>';
                        } else {
                            r = '<button type="button" class="btn btn-primary py-0" disabled>Excel</button>';
                        }
                }
                return r;
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 9;
                var maxRow = 1;
                var dataHeader = [
                    ['Due Delivery', 'Request End', 'Proposal', 'Request', 'Production Order', 'DocID', 'Customer Name', 'Tag Location', 'Order ProductType'],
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
                    { wch: 12 },
                    { wch: 50 },
                    { wch: 50 },
                    { wch: 8 },
                    { wch: 16 },
                    { wch: 8 },
                    { wch: 15 },
                    { wch: 12 },
                    { wch: 18 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ViewCalculateSEQ_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Cal_SeqProduction_Summarize?HeaderId=' + dataGet1,
                }).then(function successCallback(response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
                    self.getFileExcel2();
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
                })
            }

            this.getFileExcel2 = function () {
                var sheet1 = '';
                var dataBody1 = dataApi2.header
                var jsonBody1 = self.bodyExcelData(dataBody1, 1);
                var ws1 = _.flatten([jsonBody1], 2);
                sheet1 = XLSX.utils.aoa_to_sheet(ws1);
                var wscols1 = [
                    { wch: 16 },
                    { wch: 26 },
                ];
                sheet1['!cols'] = wscols1;
                //-----
                var sheet2 = '';
                var maxCol2 = 9;
                var maxRow2 = 1;
                var dataHeader2 = [
                    ['Due Delivery', 'Request End', 'Proposal', 'Request', 'Production Order', 'DocID', 'Customer Name', 'Tag Location', 'Order ProductType'],
                ];
                var dataNullHeader2 = [
                    []
                ];//s:0
                var jsonHeader2 = self.headerExcelData(dataHeader2, dataNullHeader2, maxRow2, maxCol2, null);
                var dataBody2 = dataApi2.docList;
                var jsonBody2 = self.bodyExcelData(dataBody2, 2);
                var ws2 = _.flatten([jsonHeader2, jsonBody2], 2);
                sheet2 = XLSX.utils.aoa_to_sheet(ws2);
                var wscols2 = [
                    { wch: 12 },
                    { wch: 12 },
                    { wch: 8 },
                    { wch: 8 },
                    { wch: 16 },
                    { wch: 8 },
                    { wch: 15 },
                    { wch: 25 },
                    { wch: 18 },
                ];
                sheet2['!cols'] = wscols2;
                //-----
                var sheet3 = '';
                var maxCol3 = 8;
                var maxRow3 = 1;
                var dataHeader3 = [
                    ['Material ID', 'Material Name', 'Location', 'Level 1', 'Level 2', 'Onhand Stock', 'Adjust', 'Remark'],
                ];
                var dataNullHeader3 = [
                    []
                ];//s:0
                var jsonHeader3 = self.headerExcelData(dataHeader3, dataNullHeader3, maxRow3, maxCol3, null);
                var dataBody3 = dataApi2.stockAdjust;
                var jsonBody3 = self.bodyExcelData(dataBody3, 3);
                var ws3 = _.flatten([jsonHeader3, jsonBody3], 2);
                sheet3 = XLSX.utils.aoa_to_sheet(ws3);
                var wscols3 = [
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 8 },
                    { wch: 7 },
                    { wch: 7 },
                    { wch: 13 },
                    { wch: 7 },
                    { wch: 50 },
                ];
                sheet3['!cols'] = wscols3;
                //-----
                var sheet4 = '';
                var maxCol4 = 4;
                var maxRow4 = 1;
                var dataHeader4 = [
                    ['Material ID', 'Material Name', 'Location', 'Balance Onhand'],
                ];
                var dataNullHeader4 = [
                    []
                ];//s:0
                var jsonHeader4 = self.headerExcelData(dataHeader4, dataNullHeader4, maxRow4, maxCol4, null);
                var dataBody4 = dataApi2.stockAdjustBalance;
                var jsonBody4 = self.bodyExcelData(dataBody4, 4);
                var ws4 = _.flatten([jsonHeader4, jsonBody4], 2);
                sheet4 = XLSX.utils.aoa_to_sheet(ws4);
                var wscols4 = [
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 8 },
                    { wch: 15 },
                ];
                sheet4['!cols'] = wscols4;
                //-----
                var sheet5 = '';
                var maxCol5 = 31;
                var maxRow5 = 3;
                var dataHeader5 = [
                    ['ตรงตาม BOM', 'สลับ B ,N'],
                    ['Level 1 : ' + dataApi2.header.wH_Level1, 'Level 2 : ' + self.bodyExcelIf(dataApi2.header.wH_Level2, 2), 'ตรง', 'ตรง', 'Level 1 : ' + dataApi2.header.wH_Level1, 'Level 2 : ' + self.bodyExcelIf(dataApi2.header.wH_Level2, 2), 'สลับ', 'สลับ'],
                    ['Cal Sequence', 'Doc ID', 'Material ID', 'Material Name', 'ต้องการ', 'Onhand', 'ใช้ก่อนหน้า', 'คงเหลือ', 'ใช้ได้', 'ค้าง', 'Onhand', 'ใช้ก่อนหน้า', 'คงเหลือ', 'ใช้ได้', 'ค้าง', 'Case 1', 'Case 2', 'Material ID', 'Material Name', 'Onhand', 'ใช้ก่อนหน้า', 'คงเหลือ', 'ใช้ได้', 'ค้าง', 'Onhand', 'ใช้ก่อนหน้า', 'คงเหลือ', 'ใช้ได้', 'ค้าง', 'Case 1', 'Case 2'],
                ];
                var dataNullHeader5 = [
                    [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
                    [0, 1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 17, 18, 20, 21, 22, 23, 25, 26, 27, 28],
                    [],
                ];//s:0
                var jsonHeader5 = self.headerExcelData(dataHeader5, dataNullHeader5, maxRow5, maxCol5, 1);
                var dataBody5 = dataApi2.cal;
                var jsonBody5 = self.bodyExcelData(dataBody5, 5);
                var ws5 = _.flatten([jsonHeader5, jsonBody5], 2);
                sheet5 = XLSX.utils.aoa_to_sheet(ws5);
                var merge5 = [
                    { s: { r: 0, c: 5 }, e: { r: 0, c: 16 } },//A5:A16
                    { s: { r: 0, c: 19 }, e: { r: 0, c: 30 } },//A19:A30
                    { s: { r: 1, c: 5 }, e: { r: 1, c: 9 } },//B5:B9
                    { s: { r: 1, c: 10 }, e: { r: 1, c: 14 } },//B10:B14
                    { s: { r: 1, c: 19 }, e: { r: 1, c: 23 } },//B19:B23
                    { s: { r: 1, c: 24 }, e: { r: 1, c: 28 } },//B24:B28
                ];
                sheet5["!merges"] = merge5;
                var wscols5 = [
                    { wch: 13 },
                    { wch: 7 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 7 },
                    { wch: 7 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 7 },
                    { wch: 7 },
                ];
                sheet5['!cols'] = wscols5;
                var wsrows5 = [
                    { hpt: 26 },
                    { hpx: 26 },
                ];
                sheet5['!rows'] = wsrows5;
                //-----
                var sheet6 = '';
                var maxCol6 = 13;
                var maxRow6 = 2;
                var dataHeader6 = [
                    ["ชื่อรอบการผลิต : " + dataApi2.header.seqPeriod],
                    ['Cal Sequence', 'DocID', 'Material ID', 'Material Name', 'ยอดไม่พอต่อการผลิด', 'Status Mat\'l (PN Confirm WO)', 'ถอย Supply (PS Confirm)', 'PC Confirm', 'PC Tranfer', 'PC Checked (ผจก.ผ่าย)', 'PS Supply Status', 'PD Checked (ผจก.ผ่าย)', 'Remark'],
                ];
                var dataNullHeader6 = [
                    [],
                    []
                ];//s:0
                var jsonHeader6 = self.headerExcelData(dataHeader6, dataNullHeader6, maxRow6, maxCol6, 0);
                var dataBody6 = dataApi2.case3;
                var jsonBody6 = self.bodyExcelData(dataBody6, 6);
                var ws6 = _.flatten([jsonHeader6, jsonBody6], 2);
                sheet6 = XLSX.utils.aoa_to_sheet(ws6);
                var wscols6 = [
                    { wch: 13 },
                    { wch: 7 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 22 },
                    { wch: 28 },
                    { wch: 24 },
                    { wch: 11 },
                    { wch: 10 },
                    { wch: 23 },
                    { wch: 23 },
                    { wch: 23 },
                    { wch: 50 },
                ];
                sheet6['!cols'] = wscols6;
                //-----
                var sheet7 = '';
                var maxCol7 = 9;
                var maxRow7 = 1;
                var dataHeader7 = [
                    ['Material ID', 'Material Name', 'Location', 'Balance Onhand', 'ยอดใช้ตรง BOM', 'ยอดใช้สลับ BOM ', 'คงเหลือหักใช้', 'Case 3', 'คงเหลือหักใช้-Case 3'],
                ];
                var dataNullHeader7 = [
                    []
                ];//s:0
                var jsonHeader7 = self.headerExcelData(dataHeader7, dataNullHeader7, maxRow7, maxCol7, null);
                var dataBody7 = dataApi2.stockCalBalance;
                var jsonBody7 = self.bodyExcelData(dataBody7, 7);
                var ws7 = _.flatten([jsonHeader7, jsonBody7], 2);
                sheet7 = XLSX.utils.aoa_to_sheet(ws7);
                var wscols7 = [
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 8 },
                    { wch: 15 },
                    { wch: 17 },
                    { wch: 18 },
                    { wch: 14 },
                    { wch: 13 },
                    { wch: 21 },
                ];
                sheet7['!cols'] = wscols7;
                //-----
                var sheet8 = '';
                var maxCol8 = 5;
                var maxRow8 = 1;
                var dataHeader8 = [
                    [' Material ID', 'Material Name', 'Location', 'ยอดใช้ตรง BOM', 'ยอดใช้สลับ BOM '],
                ];
                var dataNullHeader8 = [
                    []
                ];//s:0
                var jsonHeader8 = self.headerExcelData(dataHeader8, dataNullHeader8, maxRow8, maxCol8, null);
                var dataBody8 = [];
                if (dataApi2.wH_Level1_Use != null) {
                    dataBody8 = dataApi2.wH_Level1_Use;
                }
                var jsonBody8 = self.bodyExcelData(dataBody8, 8);
                var ws8 = _.flatten([jsonHeader8, jsonBody8], 2);
                sheet8 = XLSX.utils.aoa_to_sheet(ws8);
                var wscols8 = [
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 8 },
                    { wch: 15 },
                    { wch: 17 },
                ];
                sheet8['!cols'] = wscols8;
                //-----
                var sheet9 = '';
                var maxCol9 = 5;
                var maxRow9 = 1;
                var dataHeader9 = [
                    [' Material ID', 'Material Name', 'Location', 'ยอดใช้ตรง BOM', 'ยอดใช้สลับ BOM '],
                ];
                var dataNullHeader9 = [
                    []
                ];//s:0
                var jsonHeader9 = self.headerExcelData(dataHeader9, dataNullHeader9, maxRow9, maxCol9, null);
                var dataBody9 = [];
                if (dataApi2.wH_Level2_Use != null) {
                    dataBody9 = dataApi2.wH_Level2_Use;
                }
                var jsonBody9 = self.bodyExcelData(dataBody9, 9);
                var ws9 = _.flatten([jsonHeader9, jsonBody9], 2);
                sheet9 = XLSX.utils.aoa_to_sheet(ws9);
                var wscols9 = [
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 8 },
                    { wch: 15 },
                    { wch: 17 },
                ];
                sheet9['!cols'] = wscols9;
                //-----
                var sheet10 = '';
                var maxCol10 = 33;
                var maxRow10 = 3;
                var dataHeader10 = [
                    ['ตรงตาม BOM', 'สลับ B ,N', 'สลับ', 'สลับ'],
                    ['Level 1 : ' + dataApi2.header.wH_Level1, 'Level 2 : ' + self.bodyExcelIf(dataApi2.header.wH_Level2, 2), 'ตรง', 'ตรง', 'Level 1 : ' + dataApi2.header.wH_Level1, 'Level 2 : ' + self.bodyExcelIf(dataApi2.header.wH_Level2, 2), 'สลับ', 'สลับ'],
                    ['Cal Sequence', 'Doc ID', 'Material ID', 'Material Name', 'ต้องการ', 'Onhand', 'ใช้ก่อนหน้า', 'คงเหลือ', 'ใช้ได้', 'ค้าง', 'Onhand', 'ใช้ก่อนหน้า', 'คงเหลือ', 'ใช้ได้', 'ค้าง', 'Case 1', 'Case 2', 'Material ID', 'Material Name', 'Onhand', 'ใช้ก่อนหน้า', 'คงเหลือ', 'ใช้ได้', 'ค้าง', 'Onhand', 'ใช้ก่อนหน้า', 'คงเหลือ', 'ใช้ได้', 'ค้าง', 'Case 1', 'Case 2', 'Not Enough', 'Case 3'],
                ];
                var dataNullHeader10 = [
                    [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
                    [0, 1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 17, 18, 20, 21, 22, 23, 25, 26, 27, 28, 31, 32],
                    [],
                ];//s:0
                var jsonHeader10 = self.headerExcelData(dataHeader10, dataNullHeader10, maxRow10, maxCol10, 1);
                var dataBody10 = dataApi2.cal_Case3;
                var jsonBody10 = self.bodyExcelData(dataBody10, 10);
                var ws10 = _.flatten([jsonHeader10, jsonBody10], 2);
                sheet10 = XLSX.utils.aoa_to_sheet(ws10);
                var merge10 = [
                    { s: { r: 0, c: 5 }, e: { r: 0, c: 16 } },//A5:A16
                    { s: { r: 0, c: 19 }, e: { r: 0, c: 30 } },//A19:A30
                    { s: { r: 0, c: 31 }, e: { r: 1, c: 31 } },//A31:B31
                    { s: { r: 0, c: 32 }, e: { r: 1, c: 32 } },//A32:A32
                    { s: { r: 1, c: 5 }, e: { r: 1, c: 9 } },//B5:B9
                    { s: { r: 1, c: 10 }, e: { r: 1, c: 14 } },//B10:B14
                    { s: { r: 1, c: 19 }, e: { r: 1, c: 23 } },//B19:B23
                    { s: { r: 1, c: 24 }, e: { r: 1, c: 28 } },//B24:B28
                ];
                sheet10["!merges"] = merge10;
                var wscols10 = [
                    { wch: 13 },
                    { wch: 7 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 7 },
                    { wch: 7 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 7 },
                    { wch: 7 },
                    { wch: 13 },
                    { wch: 7 },
                ];
                sheet10['!cols'] = wscols10;
                var wsrows10 = [
                    { hpt: 26 },
                    { hpx: 26 },
                ];
                sheet10['!rows'] = wsrows10;
                //-----
                var sheet11 = '';
                var dataBody11 = dataApi2.forApprove;
                var jsonBody11 = self.bodyExcelData(dataBody11, 11);
                var ws11 = _.flatten([jsonBody11], 2);
                sheet11 = XLSX.utils.aoa_to_sheet(ws11);
                var wscols11 = [
                    { wch: 2 },
                    { wch: 20 },
                    { wch: 8.72 },
                    { wch: 17.44 },
                    { wch: 8.72 },
                    { wch: 8.72 },
                    { wch: 13 },
                    { wch: 2 },
                ];
                sheet11['!cols'] = wscols11;
                //-----
                var sheet12 = '';
                var maxCol12 = 5;
                var maxRow12 = 2;
                var dataHeader12 = [
                    ['เฉพาะ Order คำนวณในไฟล์นี้ ที่ไม่ใช่ Case 3'],
                    ['Production Order ID', 'Resource ID', 'Resource','Planned Processing Time','หน่วย'],
                ];
                var dataNullHeader12 = [
                    [1,2,3,4],
                    []
                ];//s:0
                var jsonHeader12 = self.headerExcelData(dataHeader12, dataNullHeader12, maxRow12, maxCol12, 2);
                var dataBody12 = [];
                if (dataApi2.resourceLoad_NewSeq != null) {
                    dataBody12 = dataApi2.resourceLoad_NewSeq;
                }
                var jsonBody12 = self.bodyExcelData(dataBody12, 12);
                var ws12 = _.flatten([jsonHeader12, jsonBody12], 2);
                sheet12 = XLSX.utils.aoa_to_sheet(ws12);
                var merge12 = [
                    { s: { r: 0, c: 0 }, e: { r: 0, c: 4 } },//1A:1E
                ];
                sheet12["!merges"] = merge12;
                var wscols12 = [
                    { wch: 19 },
                    { wch: 11 },
                    { wch: 50 },
                    { wch: 23 },
                    { wch: 6 },
                ];
                sheet12['!cols'] = wscols12;
                var wsrows12 = [
                    { hpt: 43 },
                ];
                sheet12['!rows'] = wsrows12;
                //-----
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("เอกสารอนุมัติ");
                wb.Sheets["เอกสารอนุมัติ"] = sheet11;
                wb.SheetNames.push("Setting");
                wb.Sheets["Setting"] = sheet1;
                wb.SheetNames.push("DocList");
                wb.Sheets["DocList"] = sheet2;
                wb.SheetNames.push("Stock Adjust");
                wb.Sheets["Stock Adjust"] = sheet3;
                wb.SheetNames.push("Stock Onhand + Adjust");
                wb.Sheets["Stock Onhand + Adjust"] = sheet4;
                wb.SheetNames.push("Calculate");
                wb.Sheets["Calculate"] = sheet5;
                wb.SheetNames.push("Case 3");
                wb.Sheets["Case 3"] = sheet6;
                wb.SheetNames.push("Calculate Case 3");
                wb.Sheets["Calculate Case 3"] = sheet10;
                wb.SheetNames.push("Stock Onhand Cal Balance");
                wb.Sheets["Stock Onhand Cal Balance"] = sheet7;
                wb.SheetNames.push("WH Level1 Use");
                wb.Sheets["WH Level1 Use"] = sheet8;
                wb.SheetNames.push("WH Level2 Use");
                wb.Sheets["WH Level2 Use"] = sheet9;
                wb.SheetNames.push("Resource Load");
                wb.Sheets["Resource Load"] = sheet12;
                //-----
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ViewCalculateSEQDetail_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
            }

            this.headerExcelData = function (_data, _null, _r, _c, _n) {
                var alignmentStyle1 = {
                    vertical: 'center',
                    horizontal: 'center',
                }//ตรงกลางช่อง 
                var alignmentStyle2 = {
                    vertical: 'center',
                    horizontal: 'left',
                }//ตรงกลางช่อง 
                var fontStyle1 = {
                    bold: 'true'
                }//ตัวหนา
                var fontStyle2 = {
                    bold: 'true',
                    sz: '20'
                }//ตัวหนาขนาด20px
                var fontStyle3 = {
                    bold: 'true',
                    sz: '14'
                }//ตัวหนาขนาด14px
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
                var fillStyle1 = {
                    fgColor: {
                        rgb: "D9E1F2"
                    }
                }//สีฟ้าอ่อน #D9E1F2
                var fillStyle2 = {
                    fgColor: {
                        rgb: "FCE4D6"
                    }
                }//สีส้มอ่อน #FCE4D6
                var fillStyle3 = {
                    fgColor: {
                        rgb: "D9D9D9"
                    }
                }//สีแดงอ่อน #D9E1F2
                var fillStyle4 = {
                    fgColor: {
                        rgb: "FFFF00"
                    }
                }//สีส้มอ่อน #FCE4D6
                //-----
                var _nullNotText = [
                    [0, 1, 2, 3, 4, 17, 18],
                    [0, 1, 2, 3, 4, 17, 18],
                    []
                ]//nullช่องที่ไม่ใช้งานของ case 1
                //-----
                var data = [];
                //-----
                switch (_n) {
                    case 0:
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
                                    } else if (i == 0 && l == 0) {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle2, font: fontStyle2, border: borderStyle2, } };
                                    } else {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
                                    }
                                    j++
                                }
                            }
                            data[i] = r
                        }
                        break;
                    case 1:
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
                                        var notText = _.contains(_nullNotText[i], l);
                                        if (notText) {
                                            r[l] = { v: "" };
                                        } else {
                                            r[l] = { v: "", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
                                        }
                                    }
                                } else {
                                    if (i == (_r - 1)) {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle2, fill: fillStyle3 } };
                                    } else {
                                        if (i == 0) {
                                            var fillColor1 = _.contains([5], l);
                                            if (fillColor1) {
                                                r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle2, border: borderStyle1, fill: fillStyle1, } };
                                            }
                                            var fillColor2 = _.contains([19], l);
                                            if (fillColor2) {
                                                r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle2, border: borderStyle1, fill: fillStyle2, } };
                                            }
                                            var fillColor3 = _.contains([31, 32], l);
                                            if (fillColor3) {
                                                r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle2, border: borderStyle1, } };
                                            }
                                        } else if (i == 1) {
                                            var fillColor1 = _.contains([5, 10, 15, 16], l);
                                            if (fillColor1) {
                                                r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle3, border: borderStyle1, fill: fillStyle1, } };
                                            }
                                            var fillColor2 = _.contains([19, 24, 29, 30], l);
                                            if (fillColor2) {
                                                r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle3, border: borderStyle1, fill: fillStyle2, } };
                                            }
                                        }
                                    }
                                    j++;
                                }
                            }
                            data[i] = r
                        }
                        break;
                    case 2:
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
                                    } else if (i == 0 && l == 0) {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle2, border: borderStyle2, fill: fillStyle4 } };
                                    } else {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
                                    }
                                    j++
                                }
                            }
                            data[i] = r
                        }
                        break;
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
                var borderStyle2 = {
                    right: { style: "thin", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบ
                //-----
                var data = [];
                //-----
                switch (_n) {
                    case 0:
                        for (var i = 0; i < _data.length; i++) {
                            var jsonData = JSON.parse(_data[i][12]);
                            data[i] = [
                                { v: jsonData.calComplete, t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.seqPeriod, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.seqName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: jsonData.estimateDays, t: "n", s: { alignment: alignmentStyle1, border: borderStyle1, }, z: "#,###" },
                                { v: jsonData.bomchange, t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.bomChangeRate, t: "n", s: { alignment: alignmentStyle1, border: borderStyle1, }, z: "#,###" },
                                { v: jsonData.wH_Level1, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(jsonData.wH_Level2, 2), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: returnDate(jsonData.createDate, 4), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, }, },
                            ]
                        }
                        break;//Excel1Sheets1
                    case 1:
                        data = [[
                            { v: 'ID', t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1 } },
                            { v: _data.id, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                        ], [
                            { v: 'Period', t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1 } },
                            { v: _data.seqPeriod, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                        ], [
                            { v: 'Name', t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1 } },
                            { v: _data.seqName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                        ], [
                            { v: 'Estimate Days', t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1 } },
                            { v: _data.estimateDays, t: "n", s: { alignment: alignmentStyle2, border: borderStyle1, }, z: "#,###" },
                        ], [
                            { v: 'Bom Change', t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1 } },
                            { v: _data.bomChange, t: "b", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                        ], [
                            { v: 'Bom Change Rate', t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1 } },
                            { v: _data.bomChangeRate, t: "n", s: { alignment: alignmentStyle2, border: borderStyle1, }, z: "#,###" },
                        ], [
                            { v: 'WH Level 1', t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1 } },
                            { v: self.bodyExcelIf(_data.wH_Level1, 2), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                        ], [
                            { v: 'WH Level 1 Dump', t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1 } },
                            { v: _data.wH_Level1_Dump_Complete, t: "b", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                        ], [
                            { v: 'WH Level 2', t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1 } },
                            { v: self.bodyExcelIf(_data.wH_Level2, 2), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                        ], [
                            { v: 'WH Level 2 Dump', t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1 } },
                            { v: _data.wH_Level2_Dump_Complete, t: "b", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                        ], [
                            { v: 'Force Complete', t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1 } },
                            { v: _data.calComplete, t: "b", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                        ], [
                            { v: 'Create By', t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1 } },
                            { v: _data.createBy, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                        ], [
                            { v: 'Create Date', t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1 } },
                            { v: returnDate(_data.createDate, 4), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, }, },
                        ],
                        ];
                        break;//Excel2Sheets1
                    case 2:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: returnDate(_data[i].dueDelivery, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, }, },
                                { v: returnDate(_data[i].requestEnd, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].productionProposal, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].productionRequest, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].productionOrder, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].docID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].customerName, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].tagLocation, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].orderProductType, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel2Sheets2
                    case 3:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: _data[i].materialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].materialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: _data[i].storageLocation, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].level1, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i].level2, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].onhandStock, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: self.bodyExcelIf(_data[i].adj, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].adjRemark, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel2Sheets3
                    case 4:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: _data[i].materialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].materialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: _data[i].storageLocation, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].onhandStock, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                            ]
                        }
                        break;//Excel2Sheets4
                    case 5:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: _data[i].calSequence, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].docID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].inputMaterialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].inputMaterialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: _data[i].open, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].open, 0) }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel1_Onhand, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel1_UsedBefore, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomRegular_StockLevel1_UsedBefore, 1), fill: self.bodyExcelStyle(_data[i].bomRegular_StockLevel1_UsedBefore, 2) }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel1_Balance, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel1_Use, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomRegular_StockLevel1_Use, 3), }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel1_Remain, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel2_Onhand, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel2_UsedBefore, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomRegular_StockLevel2_UsedBefore, 1), fill: self.bodyExcelStyle(_data[i].bomRegular_StockLevel2_UsedBefore, 2) }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel2_Balance, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel2_Use, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomRegular_StockLevel2_Use, 3), }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel2_Remain, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: self.bodyExcelIf(_data[i].bomRegular_Case1, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i].bomRegular_Case1, 4) } },
                                { v: self.bodyExcelIf(_data[i].bomRegular_Case2, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i].bomRegular_Case2, 4) } },
                                { v: _data[i].bomChangeInputMaterialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].bomChangeInputMaterialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: _data[i].bomChange_StockLevel1_Onhand, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel1_UsedBefore, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomChange_StockLevel1_UsedBefore, 1), fill: self.bodyExcelStyle(_data[i].bomChange_StockLevel1_UsedBefore, 2) }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel1_Balance, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel1_Use, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomChange_StockLevel1_Use, 3), }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel1_Remain, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel2_Onhand, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel2_UsedBefore, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomChange_StockLevel2_UsedBefore, 1), fill: self.bodyExcelStyle(_data[i].bomChange_StockLevel2_UsedBefore, 2) }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel2_Balance, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel2_Use, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomChange_StockLevel2_Use, 3), }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel2_Remain, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: self.bodyExcelIf(_data[i].bomChange_Case1, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i].bomChange_Case1, 4) } },
                                { v: self.bodyExcelIf(_data[i].bomChange_Case2, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i].bomChange_Case2, 4) } },
                            ]
                        }
                        break;//Excel2Sheets5
                    case 6:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: _data[i].calSequence, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].docID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].inputMaterialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].inputMaterialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: _data[i].notEnough, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: fontStyle2, fill: fillStyle1 }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            ]
                        }

                        data[data.length] = [
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                        ];

                        data[data.length] = [
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: "Acknowlage", t: "s", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            { v: "Acknowlage", t: "s", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            { v: "Acknowlage", t: "s", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            { v: undefined, t: "s" },
                        ];
                        for (var i = 0; i < 5;i++) {
                            data[data.length] = [
                                { v: undefined, t: "s" },
                                { v: undefined, t: "s" },
                                { v: undefined, t: "s" },
                                { v: undefined, t: "s" },
                                { v: undefined, t: "s" },
                                { v: undefined, t: "s" },
                                { v: undefined, t: "s" },
                                { v: undefined, t: "s" },
                                { v: undefined, t: "s" },
                                { v: "", t: "s", t: "s", s: { alignment: alignmentStyle1, border: borderStyle2, } },
                                { v: "", t: "s", t: "s", s: { alignment: alignmentStyle1, border: borderStyle2, } },
                                { v: "", t: "s", t: "s", s: { alignment: alignmentStyle1, border: borderStyle2, } },
                                { v: undefined, t: "s" },
                            ];
                        }

                        data[data.length] = [
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: undefined, t: "s" },
                            { v: "PC", t: "s", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            { v: "PD", t: "s", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            { v: "PN", t: "s", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            { v: undefined, t: "s" },
                        ];
                        break;//Excel2Sheets6
                    case 7:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: _data[i].materialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].materialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: _data[i].storageLocation, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].onhandStock, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].use_RegularBom_Cal, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].use_RegularBom_Cal, 3) }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].use_ChangeBom_Cal, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].use_ChangeBom_Cal, 3) }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].onhand_Used_Balance, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].use_Case3_Cal, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].use_Case3_Cal, 5), fill: self.bodyExcelStyle(_data[i].use_Case3_Cal, 6) }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].onhand_Case3_Balance, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                            ]
                        }
                        break;//Excel2Sheets7
                    case 8:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: _data[i].materialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].materialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: _data[i].storageLocation, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].use_RegularBom_Cal, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].use_ChangeBom_Cal, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                            ]
                        }
                        if (_data.length != 0) {
                            var n = _data.length + 1;
                            data[data.length] = [
                                { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: "Total", t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { f: "SUM(D2:D" + n + ")", t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { f: "SUM(E2:E" + n + ")", t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                            ]
                        }
                        break;//Excel2Sheets8
                    case 9:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: _data[i].materialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].materialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: _data[i].storageLocation, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].use_RegularBom_Cal, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].use_ChangeBom_Cal, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                            ]
                        }
                        if (_data.length != 0) {
                            var n = _data.length + 1;
                            data[data.length] = [
                                { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: "Total", t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { f: "SUM(D2:D" + n + ")", t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { f: "SUM(E2:E" + n + ")", t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                            ]
                        }
                        break;//Excel2Sheets9
                    case 10:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: _data[i].calSequence, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].docID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].inputMaterialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].inputMaterialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: _data[i].open, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].open, 0) }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel1_Onhand, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel1_UsedBefore, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomRegular_StockLevel1_UsedBefore, 1), fill: self.bodyExcelStyle(_data[i].bomRegular_StockLevel1_UsedBefore, 2) }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel1_Balance, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel1_Use, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomRegular_StockLevel1_Use, 3), }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel1_Remain, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel2_Onhand, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel2_UsedBefore, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomRegular_StockLevel2_UsedBefore, 1), fill: self.bodyExcelStyle(_data[i].bomRegular_StockLevel2_UsedBefore, 2) }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel2_Balance, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel2_Use, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomRegular_StockLevel2_Use, 3), }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomRegular_StockLevel2_Remain, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: self.bodyExcelIf(_data[i].bomRegular_Case1, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i].bomRegular_Case1, 4) } },
                                { v: self.bodyExcelIf(_data[i].bomRegular_Case2, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i].bomRegular_Case2, 4) } },
                                { v: _data[i].bomChangeInputMaterialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].bomChangeInputMaterialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },

                                { v: _data[i].bomChange_StockLevel1_Onhand, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel1_UsedBefore, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomChange_StockLevel1_UsedBefore, 1), fill: self.bodyExcelStyle(_data[i].bomChange_StockLevel1_UsedBefore, 2) }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel1_Balance, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel1_Use, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomChange_StockLevel1_Use, 3), }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel1_Remain, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },

                                { v: _data[i].bomChange_StockLevel2_Onhand, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel2_UsedBefore, t: "s", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomChange_StockLevel2_UsedBefore, 1), fill: self.bodyExcelStyle(_data[i].bomChange_StockLevel2_UsedBefore, 2) }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel2_Balance, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel2_Use, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].bomChange_StockLevel2_Use, 3), }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: _data[i].bomChange_StockLevel2_Remain, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },

                                { v: self.bodyExcelIf(_data[i].bomChange_Case1, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i].bomChange_Case1, 4) } },
                                { v: self.bodyExcelIf(_data[i].bomChange_Case2, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i].bomChange_Case2, 4) } },

                                { v: _data[i].notEnough, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(_data[i].notEnough, 5), fill: self.bodyExcelStyle(_data[i].notEnough, 6) }, z: "\_\-\* #,##0.00\_\-\;\-\* #,##0.00\_\-\;\_\-\* \" \-\"\_\-\;\_\-\@\_\-" },
                                { v: self.bodyExcelIf(_data[i].case3, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i].case3, 4) } },
                            ]
                        }
                        break;//Excel2Sheets10
                    case 11:
                        for (var i = 0; i < 43; i++) {
                            data[i] = [
                                { v: self.bodyExcelIfVIP1(_data, i, 0), t: "s", s: self.bodyExcelStyleVIP1(null, i, 0) },
                                { v: self.bodyExcelIfVIP1(_data, i, 1), t: "s", s: self.bodyExcelStyleVIP1(null, i, 1) },
                                { v: self.bodyExcelIfVIP1(_data, i, 2), t: "s", s: self.bodyExcelStyleVIP1(null, i, 2) },
                                { v: self.bodyExcelIfVIP1(_data, i, 3), t: "s", s: self.bodyExcelStyleVIP1(null, i, 3) },
                                { v: self.bodyExcelIfVIP1(_data, i, 4), t: "s", s: self.bodyExcelStyleVIP1(null, i, 4) },
                                { v: self.bodyExcelIfVIP1(_data, i, 2), t: "s", s: self.bodyExcelStyleVIP1(null, i, 2) },
                                { v: self.bodyExcelIfVIP1(_data, i, 5), t: "s", s: self.bodyExcelStyleVIP1(null, i, 5) },
                                { v: self.bodyExcelIfVIP1(_data, i, 0), t: "s", s: self.bodyExcelStyleVIP1(null, i, 6) },
                            ]
                        }
                        break;//Excel2Sheets11
                    case 12:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: _data[i].productionOrderID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].resourceID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].resourceText, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: _data[i].plannedProcessingTime, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z:"#,##0;-#,##0;-" },
                                { v: "วินาที", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel2Sheets12
                }
                //-----
                return data;
            }

            this.bodyExcelIf = function (_data, _n) {
                var data;
                switch (_n) {
                    case 0:
                        if (_data) {
                            data = "Y";
                        } else {
                            data = "X";
                        }
                        break;//if ? Y : X
                    case 1:
                        if (_data != 0) {
                            data = returnNumber(_data, 1);
                        } else {
                            data = "-";
                        }
                        break; //if ? ตัวเลข.00 : -
                    case 2:
                        if (_data != null) {
                            data = _data;
                        } else {
                            data = "ไม่ระบุ";
                        }
                        break;//if ? _data : ไม่ระบุ
                    //case : break;
                }
                return data;
            }

            this.bodyExcelIfVIP1 = function (_data, _i, _n) {
                var data;
                switch (_n) {
                    case 0:
                        data = "";
                        break;
                    case 1:
                        switch (_i) {
                            case 0: data = ""; break;
                            case 1: data = "ใบอนุมัติการใช้วัตถุดิบ"; break;
                            case 4: data = "ชื่อรอบการผลิต"; break;
                            case 6: data = "จำนวนชุดที่คำนวน"; break;
                            case 7: data = "จำนวนชุดที่สั่งผลิต"; break;
                            case 8: data = "จำนวนชุดที่ติด Mat"; break;
                            case 10: data = _data.wH_Level1.name; break;
                            case 11: data = "ตรง BOM"; break;
                            case 12: data = "ไม่ตรง BOM N แทน B"; break;
                            case 13: data = "ไม่ตรง BOM B แทน N"; break;
                            case 14: data = "ยอดรวมจ่าย"; break;
                            case 15: data = ""; break;
                            case 17: data = _data.wH_Level2.name; break;
                            case 18: data = "ตรง BOM"; break;
                            case 19: data = "ไม่ตรง BOM N แทน B"; break;
                            case 20: data = "ไม่ตรง BOM B แทน N"; break;
                            case 21: data = "ยอดรวมจ่าย"; break;
                            case 22: data = ""; break;
                            case 25: data = "Mgr.PN :"; break;
                            case 27: data = "Mgr.PC :"; break;
                            case 29: data = "Mgr.PD :"; break;
                            case 31: data = "Mgr.QA :"; break;
                            case 33: data = "GMM :"; break;
                            case 35: data = "GMF :"; break;
                            case 37: data = "MD :"; break;
                            case 39: data = "PRESIDENT :"; break;
                            case 42: data = ""; break;
                            default: data = undefined;
                        }
                        break;
                    case 2:
                        switch (_i) {
                            case 0: data = ""; break;
                            case 10: data = ""; break;
                            case 15: data = ""; break;
                            case 17: data = ""; break;
                            case 22: data = ""; break;
                            case 25: data = ""; break;
                            case 27: data = ""; break;
                            case 29: data = ""; break;
                            case 31: data = ""; break;
                            case 33: data = ""; break;
                            case 35: data = ""; break;
                            case 37: data = ""; break;
                            case 39: data = ""; break;
                            case 42: data = ""; break;
                            default: data = undefined;
                        }
                        break;
                    case 3:
                        switch (_i) {
                            case 0: data = ""; break;
                            case 4: data = _data.period; break;
                            case 6: data = ""; break;
                            case 7: data = ""; break;
                            case 8: data = ""; break;
                            case 10: data = ""; break;
                            case 11: data = returnNumber(_data.wH_Level1.use_RegularBom_Cal, 1); break;
                            case 12: data = returnNumber(_data.wH_Level1.use_ChangeBom_N_To_B, 1); break;
                            case 13: data = returnNumber(_data.wH_Level1.use_ChangeBom_B_To_N, 1); break;
                            case 14: data = returnNumber(_data.wH_Level1.use_Total, 1); break;
                            case 15: data = ""; break;
                            case 17: data = ""; break;
                            case 18: data = returnNumber(_data.wH_Level2.use_RegularBom_Cal, 1); break;
                            case 19: data = returnNumber(_data.wH_Level2.use_ChangeBom_N_To_B, 1); break;
                            case 20: data = returnNumber(_data.wH_Level2.use_ChangeBom_B_To_N, 1); break;
                            case 21: data = returnNumber(_data.wH_Level2.use_Total, 1); break;
                            case 22: data = ""; break;
                            case 25: data = ""; break;
                            case 27: data = ""; break;
                            case 29: data = ""; break;
                            case 31: data = ""; break;
                            case 33: data = ""; break;
                            case 35: data = ""; break;
                            case 37: data = ""; break;
                            case 39: data = ""; break;
                            case 42: data = ""; break;
                            default: data = undefined;
                        }
                        break;
                    case 4:
                        switch (_i) {
                            case 0: data = ""; break;
                            case 6: data = "ชุด"; break;
                            case 7: data = "ชุด"; break;
                            case 8: data = "ชุด"; break;
                            case 10: data = ""; break;
                            case 11: data = "หน่วย"; break;
                            case 12: data = "หน่วย"; break;
                            case 13: data = "หน่วย"; break;
                            case 14: data = "หน่วย"; break;
                            case 15: data = ""; break;
                            case 17: data = ""; break;
                            case 18: data = "หน่วย"; break;
                            case 19: data = "หน่วย"; break;
                            case 20: data = "หน่วย"; break;
                            case 21: data = "หน่วย"; break;
                            case 22: data = ""; break;
                            case 25: data = ""; break;
                            case 27: data = ""; break;
                            case 29: data = ""; break;
                            case 31: data = ""; break;
                            case 33: data = ""; break;
                            case 35: data = ""; break;
                            case 37: data = ""; break;
                            case 39: data = ""; break;
                            case 42: data = ""; break;
                            default: data = undefined;
                        }
                        break;
                    case 5:
                        switch (_i) {
                            case 0: data = ""; break;
                            case 1: data = "Date : " + returnDate(_data.createDate, 0); break;
                            case 10: data = ""; break;
                            case 11: data = returnNumber(_data.wH_Level1.per_RegularBom_Cal, 1) + "%"; break;
                            case 12: data = returnNumber(_data.wH_Level1.per_ChangeBom_N_To_B, 1) + "%"; break;
                            case 13: data = returnNumber(_data.wH_Level1.per_ChangeBom_B_To_N, 1) + "%"; break;
                            case 14: data = "100.00%"; break;
                            case 15: data = ""; break;
                            case 17: data = ""; break;
                            case 18: data = returnNumber(_data.wH_Level2.per_RegularBom_Cal, 1) + "%"; break;
                            case 19: data = returnNumber(_data.wH_Level2.per_ChangeBom_N_To_B, 1) + "%"; break;
                            case 20: data = returnNumber(_data.wH_Level2.per_ChangeBom_B_To_N, 1) + "%"; break;
                            case 21: data = this.returnDataExcel1(_data.wH_Level2); break;
                            case 22: data = ""; break;
                            case 42: data = ""; break;
                            default: data = undefined;
                        }
                        break;
                }
                return data;
            }

            this.returnDataExcel1 = function (n) {
                var r = "100%";
                if (
                    n.per_RegularBom_Cal == 0 &&
                    n.per_ChangeBom_N_To_B == 0 &&
                    n.per_ChangeBom_B_To_N == 0
                ) {
                    r = "0.00%"
                }
                return r;
            }

            this.bodyExcelStyle = function (_data, _n) {
                var data = '';
                var fontStyle1 = {
                    color: {
                        rgb: "000000"
                    }
                } //ตัวอักษรสีดำ #000000
                var fontStyle2 = {
                    color: {
                        rgb: "548235"
                    }
                } //ตัวอักษรสีเขียว #548235
                var fontStyle3 = {
                    color: {
                        rgb: "C00000"
                    }
                } //ตัวอักษรสีแดง #C00000
                var fontStyle4 = {
                    color: {
                        rgb: "7030A0"
                    }
                } //ตัวอักษรสีม่วง #7030A0
                var fontStyle5 = {
                    color: {
                        rgb: "FFFFFF"
                    }
                } //ตัวอักษรสีขาว #FFFFFF
                var fillStyle1 = {
                    fgColor: {
                        rgb: "FFFFFF"
                    }
                } //พื้นหลังสีขาว #FFFFFF
                var fillStyle2 = {
                    fgColor: {
                        rgb: "F2F2F2"
                    }
                } //พื้นหลังสีเทา #F2F2F2
                var fillStyle3 = {
                    fgColor: {
                        rgb: "E2EFDA"
                    }
                } //พื้นหลังสีเขียว #E2EFDA
                var fillStyle4 = {
                    fgColor: {
                        rgb: "FF0000"
                    }
                } //พื้นหลังสีแดง #FF0000

                switch (_n) {
                    case 0:
                        data = fontStyle1
                        if (_data != 0) {
                            data = fontStyle2;
                        }
                        break;//if ? ตัวอักษรสีดำ : ตัวอักษรสีเขียว
                    case 1:
                        data = fontStyle1
                        if (_data != 0) {
                            data = fontStyle3;
                        }
                        break;//if ? ตัวอักษรสีดำ : ตัวอักษรสีแดง
                    case 2:
                        data = fillStyle1
                        if (_data != 0) {
                            data = fillStyle2;
                        }
                        break;//if ? พื้นหลังสีขาว : พื้นหลังสีเทา
                    case 3:
                        data = fontStyle1
                        if (_data != 0) {
                            data = fontStyle4;
                        }
                        break;//if ? ตัวอักษรสีดำ : ตัวอักษรสีม่วง
                    case 4:
                        data = fillStyle1
                        if (_data) {
                            data = fillStyle3;
                        }
                        break;//if ? พื้นหลังสีขาว : พื้นหลังสีเขียว
                    case 5:
                        data = fontStyle1
                        if (_data != 0) {
                            data = fontStyle5;
                        }
                        break;//if ? ตัวอักษรสีดำ : ตัวอักษรสีขาว
                    case 6:
                        data = fillStyle1
                        if (_data) {
                            data = fillStyle4;
                        }
                        break;//if ? พื้นหลังสีขาว : พื้นหลังสีแดง
                }
                //case : break;
                return data;
            }

            this.bodyExcelStyleVIP1 = function (_data, _i, _n) {
                var data;
                switch (_n) {
                    case 0:
                        if (_.contains([0], _i)) {
                            data = {
                                border: {
                                    top: { style: "medium", color: '#000000' },
                                    left: { style: "medium", color: '#000000' }
                                }
                            }
                        } else if (_.contains([42], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "medium", color: '#000000' },
                                    left: { style: "medium", color: '#000000' }
                                }
                            }
                        } else {
                            data = {
                                border: {
                                    left: { style: "medium", color: '#000000' }
                                }
                            }
                        }
                        break;
                    case 1:
                        if (_.contains([0], _i)) {
                            data = {
                                border: {
                                    top: { style: "medium", color: '#000000' },
                                }
                            }
                        } else if (_.contains([42], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "medium", color: '#000000' },
                                }
                            }
                        } else if (_.contains([1], _i)) {
                            data = {
                                alignment: { vertical: "center", horizontal: "left", },
                                font: { bold: true, sz: 20, }
                            }
                        } else if (_.contains([4], _i)) {
                            data = {
                                alignment: { vertical: "center", horizontal: "left", },
                                font: { bold: true, sz: 16, }
                            }
                        } else if (_.contains([10, 17], _i)) {
                            data = {
                                border: {
                                    top: { style: "thin", color: '#000000' },
                                    left: { style: "thin", color: '#000000' }
                                },
                                alignment: { vertical: "center", horizontal: "left", },
                                font: { bold: true, sz: 16, }
                            }
                        } else if (_.contains([6, 7, 8], _i)) {
                            data = {
                                alignment: { vertical: "center", horizontal: "left", },
                                font: { sz: 14, }
                            }
                        } else if (_.contains([11, 12, 13, 18, 19, 20], _i)) {
                            data = {
                                border: {
                                    left: { style: "thin", color: '#000000' }
                                },
                                alignment: { vertical: "center", horizontal: "left", },
                                font: { sz: 14, }
                            }
                        } else if (_.contains([15, 22], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "thin", color: '#000000' },
                                    left: { style: "thin", color: '#000000' }
                                },
                            }
                        } else if (_.contains([25, 27, 29, 31, 33, 35, 37, 39], _i)) {
                            data = {
                                alignment: { vertical: "center", horizontal: "right", },
                                font: { bold: true, sz: 14, }
                            }
                        } else if (_.contains([14, 21], _i)) {
                            data = {
                                border: {
                                    left: { style: "thin", color: '#000000' }
                                },
                                alignment: { vertical: "center", horizontal: "left", },
                                font: { bold: true, sz: 14, }
                            }
                        }
                        break;
                    case 2:
                        if (_.contains([0], _i)) {
                            data = {
                                border: {
                                    top: { style: "medium", color: '#000000' },
                                }
                            }
                        } else if (_.contains([42], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "medium", color: '#000000' },
                                }
                            }
                        } else if (_.contains([10, 17], _i)) {
                            data = {
                                border: {
                                    top: { style: "thin", color: '#000000' },
                                }
                            }
                        } else if (_.contains([15, 22], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "thin", color: '#000000' },
                                }
                            }
                        } else if (_.contains([25, 27, 29, 31, 33, 35, 37, 39], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "medium", color: '#000000' },
                                }
                            }
                        }
                        break;
                    case 3:
                        if (_.contains([0], _i)) {
                            data = {
                                border: {
                                    top: { style: "medium", color: '#000000' },
                                }
                            }
                        } else if (_.contains([42], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "medium", color: '#000000' },
                                }
                            }
                        } else if (_.contains([4], _i)) {
                            data = {
                                alignment: { vertical: "center", horizontal: "left", },
                                font: { sz: 16, }
                            }
                        } else if (_.contains([6, 7, 8, 11, , 12, 13, 18, 19, 20], _i)) {
                            data = {
                                alignment: { vertical: "center", horizontal: "right", },
                                font: { sz: 14, }
                            }
                        } else if (_.contains([10, 17], _i)) {
                            data = {
                                border: {
                                    top: { style: "thin", color: '#000000' },
                                }
                            }
                        } else if (_.contains([15, 22], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "thin", color: '#000000' },
                                }
                            }
                        } else if (_.contains([14, 21], _i)) {
                            data = {
                                border: {
                                    top: { style: "thin", color: '#000000' },
                                    bottom: { style: "double", color: '#000000' },
                                },
                                alignment: { vertical: "center", horizontal: "right", },
                                font: { sz: 14, }
                            }
                        } else if (_.contains([25, 27, 29, 31, 33, 35, 37, 39], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "medium", color: '#000000' },
                                }
                            }
                        }
                        break;
                    case 4:
                        if (_.contains([0], _i)) {
                            data = {
                                border: {
                                    top: { style: "medium", color: '#000000' },
                                }
                            }
                        } else if (_.contains([42], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "medium", color: '#000000' },
                                }
                            }
                        } else if (_.contains([10, 17], _i)) {
                            data = {
                                border: {
                                    top: { style: "thin", color: '#000000' },
                                }
                            }
                        } else if (_.contains([15, 22], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "thin", color: '#000000' },
                                }
                            }
                        } else if (_.contains([6, 7, 8, 11, 12, 13, 14, 18, 19, 20, 21], _i)) {
                            data = {
                                alignment: { vertical: "center", horizontal: "center", },
                                font: { sz: 14, }
                            }
                        } else if (_.contains([25, 27, 29, 31, 33, 35, 37, 39], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "medium", color: '#000000' },
                                }
                            }
                        }
                        break;
                    case 5:
                        if (_.contains([0], _i)) {
                            data = {
                                border: {
                                    top: { style: "medium", color: '#000000' },
                                }
                            }
                        } else if (_.contains([42], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "medium", color: '#000000' },
                                }
                            }
                        } else if (_.contains([1], _i)) {
                            data = {
                                alignment: { vertical: "center", horizontal: "right", },
                                font: { sz: 14, }
                            }
                        } else if (_.contains([11, 12, 13, 14, 18, 19, 20, 21], _i)) {
                            data = {
                                border: {
                                    right: { style: "thin", color: '#000000' }
                                },
                                alignment: { vertical: "center", horizontal: "right", },
                                font: { sz: 14, }
                            }
                        } else if (_.contains([10, 17], _i)) {
                            data = {
                                border: {
                                    top: { style: "thin", color: '#000000' },
                                    right: { style: "thin", color: '#000000' }
                                }
                            }
                        } else if (_.contains([15, 22], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "thin", color: '#000000' },
                                    right: { style: "thin", color: '#000000' }
                                }
                            }
                        }
                        break;
                    case 6:
                        if (_.contains([0], _i)) {
                            data = {
                                border: {
                                    top: { style: "medium", color: '#000000' },
                                    right: { style: "medium", color: '#000000' }
                                }
                            }
                        } else if (_.contains([42], _i)) {
                            data = {
                                border: {
                                    bottom: { style: "medium", color: '#000000' },
                                    right: { style: "medium", color: '#000000' }
                                }
                            }
                        } else {
                            data = {
                                border: {
                                    right: { style: "medium", color: '#000000' }
                                }
                            }
                        }
                        break;
                }
                return data;
            }

            function s2ab(s) {
                var buf = new ArrayBuffer(s.length);
                var view = new Uint8Array(buf);
                for (var i = 0; i < s.length; i++) view[i] = s.charCodeAt(i) & 0xFF;
                return buf;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[12]);
                localStorage.setItem("dataPage1", data2.id);
                window.open('/Production_Forms_/CreateCalculateSEQ', '_parent');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[12]);
                dataDelete1 = data2.id;
                $('#modalDeleteDataApi1').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(4) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[12]);
                dataGet1 = data2.id;
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi2();
            });

            self.getDataApi1();

        }]);


