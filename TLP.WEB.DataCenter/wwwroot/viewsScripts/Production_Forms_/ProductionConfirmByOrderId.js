//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var dataApi1 = [];
            var getDataTable1 = [];
            var getDataTable2 = [];
            var getDataTable3 = [];

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2, 3, 4, 5, 6], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" />');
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

            $('#table2 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2, 3, 4, 5, 6], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" />');
                    $('input.search', this).on('keyup change clear', function () {
                        if (table2.column(i).search() !== this.value) {
                            table2
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
            });

            $('#table3 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2, 3, 4, 5, 6], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" />');
                    $('input.search', this).on('keyup change clear', function () {
                        if (table3.column(i).search() !== this.value) {
                            table3
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
            });

            var table1 = $("#table1").DataTable({
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary mt-1 mr-1 mb-1',
                        "title": 'Supply',
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
                        }
                    },
                ],
                "createdRow": function (row, data, index) {
                    if (returnNumber(data[10], 2) > 0) {
                        $(row).css("background-color", "#FDD8D8");
                    }
                },
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary mt-1 mr-1 mb-1',
                        "title": 'Make',
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
                        }
                    },
                ],
                "createdRow": function (row, data, index) {
                    if (returnNumber(data[10], 2) > 0) {
                        $(row).css("background-color", "#FDD8D8");
                    }
                },
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table3 = $("#table3").DataTable({
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary mt-1 mr-1 mb-1',
                        "title": 'Check',
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
                        }
                    },
                ],
                "createdRow": function (row, data, index) {
                    if (returnNumber(data[10], 2) > 0) {
                        $(row).css("background-color", "#FDD8D8");
                    }
                },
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
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/ProductionTaskMaterialConfirm_View_SAP/' + document.getElementById('idInputOrderID1').value,
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
                    self.getTable();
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

            this.getTable = function () {
                getDataTable1 = [];
                getDataTable2 = [];
                getDataTable3 = [];
                getDataTable1 = _.where(dataApi1, { operationTypeText: "Supply" });
                getDataTable2 = _.where(dataApi1, { operationTypeText: "Make" });
                getDataTable3 = _.where(dataApi1, { operationTypeText: "Check" });
                self.dataTable1();
                self.dataTable2();
                self.dataTable3();
                document.getElementById('idInputOrderID1').value = '';
            }

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < getDataTable1[0].sumItem.length; i++) {
                    var col = [];
                    col[0] = getDataTable1[0].sumItem[i].productionOrderID;
                    col[1] = getDataTable1[0].sumItem[i].operationTypeText;
                    col[2] = getDataTable1[0].sumItem[i].taskID;
                    col[3] = getDataTable1[0].sumItem[i].statusText;
                    col[4] = getDataTable1[0].sumItem[i].inputProductID;
                    col[5] = getDataTable1[0].sumItem[i].inputProductText;
                    col[6] = getDataTable1[0].sumItem[i].resourceID;
                    col[7] = getDataTable1[0].sumItem[i].resourceText;
                    col[8] = returnNumber(getDataTable1[0].sumItem[i].sum_PlannedQuantity, 7);
                    col[9] = returnNumber(getDataTable1[0].sumItem[i].sum_TotalConfirmedQuantity, 7);
                    col[10] = returnNumber(getDataTable1[0].sumItem[i].sum_OpenQuantity, 7);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.dataTable2 = function () {
                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < getDataTable2[0].sumItem.length; i++) {
                    var col = [];
                    col[0] = getDataTable2[0].sumItem[i].productionOrderID;
                    col[1] = getDataTable2[0].sumItem[i].operationTypeText;
                    col[2] = getDataTable2[0].sumItem[i].taskID;
                    col[3] = getDataTable2[0].sumItem[i].statusText;
                    col[4] = getDataTable2[0].sumItem[i].inputProductID;
                    col[5] = getDataTable2[0].sumItem[i].inputProductText;
                    col[6] = getDataTable2[0].sumItem[i].resourceID;
                    col[7] = getDataTable2[0].sumItem[i].resourceText;
                    col[8] = returnNumber(getDataTable2[0].sumItem[i].sum_PlannedQuantity, 7);
                    col[9] = returnNumber(getDataTable2[0].sumItem[i].sum_TotalConfirmedQuantity, 7);
                    col[10] = returnNumber(getDataTable2[0].sumItem[i].sum_OpenQuantity, 7);
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw();
            }

            this.dataTable3 = function () {
                table3.clear().draw();
                var dataTable3 = [];
                for (var i = 0; i < getDataTable3[0].sumItem.length; i++) {
                    var col = [];
                    col[0] = getDataTable3[0].sumItem[i].productionOrderID;
                    col[1] = getDataTable3[0].sumItem[i].operationTypeText;
                    col[2] = getDataTable3[0].sumItem[i].taskID;
                    col[3] = getDataTable3[0].sumItem[i].statusText;
                    col[4] = getDataTable3[0].sumItem[i].inputProductID;
                    col[5] = getDataTable3[0].sumItem[i].inputProductText;
                    col[6] = getDataTable3[0].sumItem[i].resourceID;
                    col[7] = getDataTable3[0].sumItem[i].resourceText;
                    col[8] = returnNumber(getDataTable3[0].sumItem[i].sum_PlannedQuantity, 7);
                    col[9] = returnNumber(getDataTable3[0].sumItem[i].sum_TotalConfirmedQuantity, 7);
                    col[10] = returnNumber(getDataTable3[0].sumItem[i].sum_OpenQuantity, 7);
                    dataTable3[i] = col;
                }
                table3.rows.add(dataTable3).draw();
            }

            this.clickDataApi1 = function () {
                self.getDataApi1();
            }

            $('#idInputOrderID1').on('keypress ', '', function (e) {
                if (e.keyCode == 13 && this.value != "") {
                    self.getDataApi1();
                }
            });

            document.getElementById("divLoading").style.display = "none";

        }]);

