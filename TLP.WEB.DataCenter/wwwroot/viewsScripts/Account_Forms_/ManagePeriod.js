//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var dataId = '';
            var dataStatus = '';
            var myVar;
            var indexTimeOut = 1;
            var dataAuditGroupGUID = '';
            var dataIdInUse = '';
            var table2Index = 0;

            $('#table2 tfoot th').each(function () {
                $(this).html('<div><input type="text" placeholder="Search" /></div>');
            });

            $('#table3 tfoot th').each(function () {
                $(this).html('<div><input type="text" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").DataTable({
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [13], "visible": false },
                    { 'targets': [0, 1, 2, 6, 8, 9, 10, 11,12], 'orderable': false, },
                    { 'targets': [0], 'width': "8%", },
                    { 'targets': [1], 'width': "8%", },
                    { 'targets': [2], 'width': "8%", },
                    { 'targets': [3], 'width': "8%", },
                    { 'targets': [4], 'width': "8%", },
                    { 'targets': [5], 'width': "8%", },
                    { 'targets': [6], 'width': "8%", },
                    { 'targets': [7], 'width': "8%", },
                    { 'targets': [8], 'width': "9%", },
                    { 'targets': [9], 'width': "9%", },
                    { 'targets': [10], 'width': "9%", },
                    { 'targets': [11], 'width': "9%", },
                    { 'targets': [12], 'width': "9%", },
                ],
                "order": [[3, "asc"]],
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            var table2 = $("#table2").DataTable({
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
                "createdRow": function (row, data, index) {
                    if ((returnNumber(data[10], 3)) > 0) {
                        $('td', row).eq(10).css("color", "#FF0000");
                        $('td', row).eq(10).css("font-weight", "bold");
                    }
                },
                "columnDefs": [
                    { 'targets': [0], 'width': "4%", },
                    { 'targets': [1], 'width': "4%", },
                    { 'targets': [2], 'width': "11%", },
                    { 'targets': [3], 'width': "8%", },
                    { 'targets': [4], 'width': "8%", },
                    { 'targets': [5], 'width': "6%", },
                    { 'targets': [6], 'width': "13%", },
                    { 'targets': [7], 'width': "10%", },
                    { 'targets': [8], 'width': "18%", },
                    { 'targets': [9], 'width': "6%", },
                    { 'targets': [10], 'width': "6%", },
                    { 'targets': [11], 'width': "5%", },
                ],
                "buttons": [
                    {
                        'extend': 'excel',
                        'text': 'Excel',
                        'className': 'btn btn-primary',
                        "title": 'Manage Period',
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
                        }
                    },
                ],
                "autoWidth": false,
                "ordering": false,
                "pageLength": 25,
                "dom": "<'row'<'btn mb-1'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            var table3 = $("#table3").DataTable({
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
                "columnDefs": [
                    { 'targets': [2], "visible": false },
                ],
                "autoWidth": false,
                "ordering": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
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

            this.textTimeUpData = returnDate(new Date(), 4);

            this.dataTable2 = {
                'auditGroupName': '',
                'periodMonth': '',
                'periodYear': '',
                'statusName': '',
            }

            this.getDataTable1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Manage/ManageData',
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = self.returnDataTable1(response.data[i], i, 1);
                        col[2] = self.returnDataTable1(response.data[i], i, 2);
                        col[3] = response.data[i].periodYear;
                        col[4] = response.data[i].periodMonth;
                        col[5] = response.data[i].auditGroupName;
                        col[6] = self.returnDataTable1(response.data[i], i, 6);
                        col[7] = returnDate(response.data[i].importDate, 4);
                        col[8] = self.returnDataTable1(response.data[i], i, 8);
                        col[9] = self.returnDataTable1(response.data[i], i, 9);
                        col[10] = self.returnDataTable1(response.data[i], i, 10);
                        col[11] = self.returnDataTable1(response.data[i], i, 11);
                        col[12] = self.returnDataTable1(response.data[i], i, 12);
                        col[13] = JSON.stringify(response.data[i]);
                        dataTable1[i] = col;
                    }
                    table1.rows.add(dataTable1).draw();
                    self.timeOutTable();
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

            this.clickDeleteSave = function () {
                $('#modalDelete').modal('hide');
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Manage/Period_Cancel/' + dataId,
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

            this.selectLine = function (n, m) {
                var c = '';
                if (m == 4) {
                    c = 'bg-info';
                } else if (m == 5) {
                    c = 'bg-danger';
                }
                var r = '<select id="s' + n + '" class="' + c + '"  onchange="this.className=this.options[this.selectedIndex].className" style="width:100%;font-size:17px">';

                if (m == 4) {
                    r += '<option class="bg-info" value="4" selected>Started</option>'
                } else {
                    r += '<option class="bg-info" value="4">Started</option>'
                }

                if (m == 5) {
                    r += '<option class="bg-danger" value="5" selected>Break</option>'
                } else {
                    r += '<option class="bg-danger" value="5">Break</option>'
                }

                r += '<option class="bg-success" value="6">Fished</option>'

                r += '</select>';

                return r;
            }

            this.clickEditSave = function () {
                $('#modalStatus').modal('hide');
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Manage/ChangeStatus/' + dataId + '/' + dataStatus,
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

            this.getDataTable2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Manage/ViewDataForImport/' + dataId,
                }).then(function successCallback(response) {
                    self.dataTable2.auditGroupName = response.data[0].auditGroupName;
                    self.dataTable2.periodMonth = self.returnDataTable2(response.data[0], 0, 'month');
                    self.dataTable2.periodYear = response.data[0].periodYear;
                    self.dataTable2.statusName = response.data[0].statusName;
                    table2.clear().draw();
                    var dataTable2 = [];
                    for (var i = 0; i < response.data[0].aC_PhysicalInventory_TaskDetails.length; i++) {
                        var col = [];
                        col[0] = response.data[0].aC_PhysicalInventory_TaskDetails[i].taskID;
                        col[1] = response.data[0].aC_PhysicalInventory_TaskDetails[i].itemID;
                        col[2] = response.data[0].aC_PhysicalInventory_TaskDetails[i].responsibleEmployeeID;
                        col[3] = response.data[0].aC_PhysicalInventory_TaskDetails[i].identifiedStockID;
                        col[4] = response.data[0].aC_PhysicalInventory_TaskDetails[i].logisticsAreaID;
                        col[5] = response.data[0].aC_PhysicalInventory_TaskDetails[i].productCategoryID;
                        col[6] = response.data[0].aC_PhysicalInventory_TaskDetails[i].productCategoryName;
                        col[7] = response.data[0].aC_PhysicalInventory_TaskDetails[i].productID;
                        col[8] = response.data[0].aC_PhysicalInventory_TaskDetails[i].productDescription;
                        col[9] = returnNumber(response.data[0].aC_PhysicalInventory_TaskDetails[i].stdPacking, 7);
                        col[10] = returnNumber(response.data[0].aC_PhysicalInventory_TaskDetails[i].countedQuantity, 7);
                        col[11] = response.data[0].aC_PhysicalInventory_TaskDetails[i].unitCode;
                        dataTable2[i] = col;
                    }
                    table2.rows.add(dataTable2).draw();
                    table2.page(table2Index).draw('page');
                    self.timeOutTable();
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

            this.clickBack = function () {
                document.getElementById("divLoading").style.display = "block";
                document.getElementById('divTable1').style.display = "block";
                document.getElementById('divTable2').style.display = "none";
                document.getElementById('divTable3').style.display = "none";
                indexTimeOut = 1;
                self.getDataTable1();
            }

            this.getDataExcel = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Manage/ExportForImportSAP/' + dataId,
                }).then(function successCallback(response) {
                    self.buttonClickExportExcel(response.data);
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

            this.buttonClickExportExcel = function (n) {
                var tab_text = '<table border="1"><thead><tr>' +
                    '<th>Task ID</th>' +
                    '<th>Responsible Employee ID</th>' +
                    '<th>Item ID</th>' +
                    '<th>Logistics Area ID</th>' +
                    '<th>Product ID</th>' +
                    '<th>Product Description</th>' +
                    '<th>Zero Quantity Indicator</th>' +
                    '<th>Counted Quantity</th>' +
                    '<th>Unit Code</th>' +
                    '<th>Logistics Unit ID</th>' +
                    '<th>Logistics Unit Quantity</th>' +
                    '<th>Identified Stock ID</th>' +
                    '<th>Restricted Quantity Indicator</th>' +
                    '<th>Inspection Quantity Indicator</th>' +
                    '<th>Serial ID</th>' +
                    '<th>Serial Number Delete Indicator</th>' +
                    '</tr></thead><tbody>';
                for (var i = 0; i < n.length; i++) {
                    tab_text += '<tr>' +
                        '<td>' + n[i].taskID + '</td>' +
                        '<td>' + n[i].responsibleEmployeeID + '</td>' +
                        '<td>' + n[i].itemID + '</td>' +
                        '<td>' + n[i].logisticsAreaID + '</td>' +
                        '<td>' + n[i].productID + '</td>' +
                        '<td>' + n[i].productDescription + '</td>' +
                        '<td>' + n[i].zeroQuantityIndicator + '</td>' +
                        '<td>' + n[i].countedQuantity + '</td>' +
                        '<td>' + n[i].unitCode + '</td>' +
                        '<td>' + n[i].logisticsUnitID + '</td>' +
                        '<td>' + n[i].logisticsUnitQuantity + '</td>' +
                        '<td>' + n[i].identifiedStockID + '</td>' +
                        '<td>' + n[i].restrictedQuantityIndicator + '</td>' +
                        '<td>' + n[i].inspectionQuantityIndicator + '</td>' +
                        '<td>' + n[i].serialID + '</td>' +
                        '<td>' + n[i].serialNumberDeleteIndicator + '</td>' +
                        '</tr>';
                }
                tab_text += '</tbody></table>';

                var a = document.createElement('a');
                var data_type = 'data:application/vnd.ms-excel';
                a.href = data_type + ', ' + encodeURIComponent(tab_text);
                a.download = dataAuditGroupGUID + '.xls';
                a.click();
                return (a);
            }

            this.timeOutTable = function () {
                clearTimeout(myVar);
                if (indexTimeOut == 1) {
                    self.textTimeUpData = returnDate(new Date(), 4);
                    myVar = setTimeout(function () {
                        self.getDataTable1();
                    }, 10000);
                } else if (indexTimeOut == 2) {
                    self.textTimeUpData = returnDate(new Date(), 4);
                    myVar = setTimeout(function () {
                        self.getDataTable2();
                    }, 10000);
                } else if (indexTimeOut == 3) {
                    self.textTimeUpData = returnDate(new Date(), 4);
                    myVar = setTimeout(function () {
                        self.getDataTable3();
                    }, 10000);
                }
            }

            this.getDataTable3 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Manage/ViewLocationRelate/' + dataId,
                }).then(function successCallback(response) {
                    table3.clear().draw();
                    var dataTable3 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = response.data[i].logisticsAreaID;
                        col[1] = self.returnDataTable3(response.data[i], i, 1);
                        col[2] = JSON.stringify(response.data[i]);
                        dataTable3[i] = col;
                    }
                    table3.rows.add(dataTable3).draw();
                    self.timeOutTable();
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

            this.putDataTable3 = function () {
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Manage/LocationRelate_InUse/' + dataIdInUse,
                }).then(function successCallback(response) {
                    self.getDataTable3();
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

            this.getDataExcelAdd = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Manage/ExportForImportSAP_Add/' + dataId,
                }).then(function successCallback(response) {
                    self.buttonClickExportExcelAdd(response.data);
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

            this.getDataExcelAdd2 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Manage/ExportForImportSAP_Add/' + dataId,
                }).then(function successCallback(response) {
                    self.buttonClickExportExcelAdd2(response.data);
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

            this.buttonClickExportExcelAdd = function (n) {
                var tab_text = '<table border="1"><thead><tr>' +
                    '<th>Item ID</th>' +//
                    '<th>Logistics Area ID</th>' +//
                    '<th>Logistics Unit ID</th>' +//
                    '<th>Product ID</th>' +//
                    '<th>Identified Stock ID</th>' +//
                    '<th>Restricted Quantity Indicator</th>' +//
                    '<th>Inspection Quantity Indicator</th>' +//
                    '</tr></thead><tbody>';
                for (var i = 0; i < n.length; i++) {
                    tab_text += '<tr>' +
                        '<td>' + n[i].itemID + '</td>' +
                        '<td>' + n[i].logisticsAreaID + '</td>' +
                        '<td>' + n[i].logisticsUnitID + '</td>' +
                        '<td>' + n[i].productID + '</td>' +
                        '<td>' + n[i].identifiedStockID + '</td>' +
                        '<td>' + n[i].restrictedQuantityIndicator + '</td>' +
                        '<td>' + n[i].inspectionQuantityIndicator + '</td>' +
                        '</tr>';
                }
                tab_text += '</tbody></table>';

                var a = document.createElement('a');
                var data_type = 'data:application/vnd.ms-excel';
                a.href = data_type + ', ' + encodeURIComponent(tab_text);
                a.download = dataAuditGroupGUID + '.xls';
                a.click();
                return (a);
            }

            this.buttonClickExportExcelAdd2 = function (n) {
                var tab_text = '<table border="1"><thead><tr>' +
                    '<th>Item ID</th>' +
                    '<th>Logistics Area ID</th>' +
                    '<th>Product ID</th>' +
                    '<th>Product Description</th>' +
                    '<th>Counted Quantity</th>' +
                    '<th>Identified Stock ID</th>' +//
                    '</tr></thead><tbody>';
                for (var i = 0; i < n.length; i++) {
                    tab_text += '<tr>' +
                        '<td>' + n[i].itemID + '</td>' +
                        '<td>' + n[i].logisticsAreaID + '</td>' +
                        '<td>' + n[i].productID + '</td>' +
                        '<td>' + n[i].productDescription + '</td>' +
                        '<td>' + n[i].countedQuantity + '</td>' +
                        '<td>' + n[i].identifiedStockID + '</td>' +//
                        '</tr>';
                }
                tab_text += '</tbody></table>';

                var a = document.createElement('a');
                var data_type = 'data:application/vnd.ms-excel';
                a.href = data_type + ', ' + encodeURIComponent(tab_text);
                a.download = dataAuditGroupGUID + '.xls';
                a.click();
                return (a);
            }

            this.clickSaveGenerate = function () {
                $('#modalDataGenerate').modal('hide');
                //document.getElementById("divLoading").style.display = "block";
                //$http({
                //    method: 'POST',
                //    headers: {
                //        'Content-Type': 'application/json',
                //        'Accept': 'application/json',
                //        'x-csrf-token': 'fetch'
                //    },
                //    url: linkAPI() + '/apiTLP/PhysicalInventory_Manage/Generate_IdentifiedStock/' + dataAuditGroupGUID + '/' + dataId,
                //}).then(function successCallback(response) {
                //    document.getElementById("divLoading").style.display = "none";
                //}, function (response) {
                //    if (response.status == 400) {
                //        self.modalMessage.method = response.config.method;
                //        self.modalMessage.url = response.config.method;
                //        self.modalMessage.status = response.status;
                //        self.modalMessage.statusText = response.statusText;
                //        self.modalMessage.xhrStatus = response.xhrStatus;
                //        self.modalMessage.data = response.data;
                //        $('#modalWarning').modal('show');
                //    } else {
                //        self.modalMessage.method = response.config.method;
                //        self.modalMessage.url = response.config.method;
                //        self.modalMessage.status = response.status;
                //        self.modalMessage.statusText = response.statusText;
                //        self.modalMessage.xhrStatus = response.xhrStatus;
                //        self.modalMessage.data = response.data;
                //        $('#modalError').modal('show');
                //    }
                //    document.getElementById("divLoading").style.display = "none";
                //});
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<i class="fas fa-search" style="font-size:18px;cursor:Pointer;"></i>';
                        break;
                    case 1:
                        r = '<i class="fas fa-search" style="font-size:18px;cursor:Pointer;"></i>';
                        break;
                    case 2:
                        r = '<button type="button" class="btn btn-primary" style="padding: 0px 5px">Link</button>';
                        break;
                    case 6:
                        if (data.status == 6) {
                            r = '<span class="badge badge-success" style="font-size:14px;">' + data.statusName + '</span>';
                        } else {
                            r = self.selectLine(index, data.status);
                        }
                        break;
                    case 8:
                        if (data.status != 6) {
                            r = '<button type="button" class="btn btn-danger" style="padding: 0px 5px">Cancel</button>';
                        }
                        break;
                    case 9:
                        if (data.status == 6) {
                            r = '<button type="button" class="btn btn-success" style="padding: 0px 5px">Export</button>';
                        }
                        break;
                    case 10:
                        if (data.status == 6) {
                            r = '<button type="button" class="btn btn-success" style="padding: 0px 5px">Export</button>';
                        } break;
                    case 11:
                        if (data.status == 6) {
                            r = '<button type="button" class="btn btn-warning" style="padding: 0px 5px">Export</button>';
                        } break;
                    case 12:
                        if (data.status == 6) {
                            r = '<button type="button" class="btn btn-success" style="padding: 0px 5px">Generate</button>';
                        } break;
                   
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 'month':
                        switch (data.periodMonth) {
                            case 1: r = 'มกราคม'; break;
                            case 2: r = 'กุมภาพันธ์'; break;
                            case 3: r = 'มีนาคม'; break;
                            case 4: r = 'เมษายน'; break;
                            case 5: r = 'พฤษภาคม'; break;
                            case 6: r = 'มิถุนายน'; break;
                            case 7: r = 'กรกฎาคม'; break;
                            case 8: r = 'สิงหาคม'; break;
                            case 9: r = 'กันยายน'; break;
                            case 10: r = 'ตุลาคม'; break;
                            case 11: r = 'พฤศจิกายน'; break;
                            case 12: r = 'ธันวาคม'; break;
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable3 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 1:
                        if (data.inUse == true) {
                            r = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;cursor:Pointer" id="i' + index + '" checked>';
                        } else {
                            r = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;cursor:Pointer" id="i' + index + '" >';
                        }
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[13]);
                dataId = d.id;
                document.getElementById("divLoading").style.display = "block";
                document.getElementById('divTable1').style.display = "none";
                document.getElementById('divTable2').style.display = "block";
                $('#table2 tfoot th').each(function () {
                    $(this).html('<div><input type="text" placeholder="Search" /></div>');
                });
                table2.destroy();
                table2 = $("#table2").DataTable({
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
                    "createdRow": function (row, data, index) {
                        if ((returnNumber(data[10], 3)) > 0) {
                            $('td', row).eq(10).css("color", "#FF0000");
                            $('td', row).eq(10).css("font-weight", "bold");
                        }
                    },
                    "columnDefs": [
                        { 'targets': [0], 'width': "4%", },
                        { 'targets': [1], 'width': "4%", },
                        { 'targets': [2], 'width': "11%", },
                        { 'targets': [3], 'width': "8%", },
                        { 'targets': [4], 'width': "8%", },
                        { 'targets': [5], 'width': "6%", },
                        { 'targets': [6], 'width': "13%", },
                        { 'targets': [7], 'width': "10%", },
                        { 'targets': [8], 'width': "18%", },
                        { 'targets': [9], 'width': "6%", },
                        { 'targets': [10], 'width': "6%", },
                        { 'targets': [11], 'width': "5%", },
                    ],
                    "buttons": [
                        {
                            'extend': 'excel',
                            'text': 'Excel',
                            'className': 'btn btn-primary',
                            "title": 'Manage Period',
                            "exportOptions": {
                                "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
                            }
                        },
                    ],
                    "autoWidth": false,
                    "ordering": false,
                    "pageLength": 25,
                    "dom": "<'row'<'btn mb-1'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                        "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
                });
                indexTimeOut = 2;
                self.getDataTable2();
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[13]);
                dataId = d.id;
                document.getElementById("divLoading").style.display = "block";
                document.getElementById('divTable1').style.display = "none";
                document.getElementById('divTable3').style.display = "block";
                indexTimeOut = 3;
                self.getDataTable3();
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(3) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[13]);
                dataId = d.id;
                window.open('/Account_Forms_/LinkGUID?' + d.auditGroupGUID, '_blank');
            });

            $('#table1 tbody').on('change', 'tr td:nth-of-type(7) select', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[13]);
                dataId = d.id;
                dataStatus = document.getElementById('s' + index).value;
                $('#modalStatus').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(9) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[13]);
                dataId = d.id;
                $('#modalDelete').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(10) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[13]);
                dataId = d.id;
                dataAuditGroupGUID = d.auditGroupGUID;
                self.getDataExcel();
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(11) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[13]);
                dataId = d.id;
                dataAuditGroupGUID = d.auditGroupGUID;
                self.getDataExcelAdd2();
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(12) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[13]);
                dataId = d.id;
                dataAuditGroupGUID = d.auditGroupGUID;
                self.getDataExcelAdd();
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(13) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[13]);
                dataId = d.id;
                dataAuditGroupGUID = d.auditGroupGUID;
                $('#modalDataGenerate').modal('show');
            });

            $('#table3 tbody').on('click', 'tr td:nth-of-type(2) input', function () {
                var index = table3.row($(this).parents('tr')).index();
                var data = table3.row(index).data();
                var d = JSON.parse(data[2]);
                dataIdInUse = d.id;
                self.putDataTable3();
            });

            $('body').on('mousedown', '#table2_wrapper .paginate_button', function () {
                table2Index = parseInt($(this).text());
                if (table2Index == 'Previous') {
                    table2Index = 0;
                } else if (table2Index == 'Next') {
                    table2Index = table2.page.info().end;
                } else {
                    table2Index = table2Index - 1;
                }

            });

            $('body').on('change', '#table2_wrapper .dataTables_length select', function () {
                table2Index = table2.page.info().page;
            });

            self.getDataTable1();
        }]);

