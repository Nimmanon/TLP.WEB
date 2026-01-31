// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;
            var dataAll1 = [];
            var dataAll2 = [];
            var dataTable1All = [];

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input type="text" class="search" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").DataTable({
                'initComplete': function () {
                    this.api().columns().every(function () {
                        var that = this;
                        $('input.search', this.footer()).on('keyup change clear', function () {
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
                        'extend': 'excel',
                        'text': 'Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        "title": 'Prepare_Check_Status_' + returnDate(new Date(), 8),
                        "exportOptions": {
                            "columns": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
                        }
                    },
                ],
                "ordering": false,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.disabledAll = function () {
                document.getElementById('inputOrderID').disabled = true;
                document.getElementById('inputTaskID').disabled = true;
                document.getElementById('inputOrderID').value = '';
                document.getElementById('inputTaskID').value = '';
                document.getElementById('inputFDate').disabled = true;
                document.getElementById('inputTDate').disabled = true;
                document.getElementById('btnSearch1').disabled = true;
            }

            this.clickCheckEnter = function (n) {
                if (n.keyCode == 13) {
                    document.getElementById("divLoading").style.display = "block";
                    self.getDataApi1();
                }
            }

            this.clickSearch1 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi1();
            }

            this.clickSearch2 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.disabledAll();
                document.getElementById('inputDateRadio1').checked = false;
                document.getElementById('inputDateRadio2').checked = false;
                document.getElementById('inputDateRadio3').checked = false;
                self.getDataApi1();
            }

            this.getDataApi1 = function () {

                var url = '';
                if (document.getElementById('inputDateRadio1').checked == true) {
                    url = linkAPI() + '/apiTLP/PrepareStockProduction/GetCheckProcess/' + document.getElementById('inputOrderID').value;
                } else if (document.getElementById('inputDateRadio2').checked == true) {
                    url = linkAPI() + '/apiTLP/PrepareStockProduction/GetCheckProcessByTask/' + document.getElementById('inputTaskID').value;
                } else if (document.getElementById('inputDateRadio3').checked == true) {
                    var fDate = "/" + document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                    var tDate = "/" + document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                    url = linkAPI() + '/apiTLP/PrepareStockProduction/GetCheckProcessByPcIssueDate' + fDate + tDate;
                } else if (document.getElementById('inputDateRadio1').checked == false && document.getElementById('inputDateRadio2').checked == false && document.getElementById('inputDateRadio3').checked == false) {
                    url = linkAPI() + '/apiTLP/PrepareStockProduction/GetCheckProcessOnhand';
                }

                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: url,
                }).then(function successCallback(response) {
                    dataAll1 = response.data;

                    if (document.getElementById('inputDateRadio1').checked == true) {
                        document.getElementById('inputOrderID').select();
                        setTimeout(function () { $scope.$apply(); }, 100);
                    } else if (document.getElementById('inputDateRadio2').checked == true) {
                        document.getElementById('inputTaskID').select();
                        setTimeout(function () { $scope.$apply(); }, 100);
                    }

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
                    col[0] = self.returnDataTable1(dataAll1[i], i, 0);
                    col[1] = dataAll1[i].productionOrderID;
                    col[2] = returnDate(dataAll1[i].productionOrderRequestedStartDate, 4);
                    col[3] = dataAll1[i].productID;
                    col[4] = dataAll1[i].productText;
                    col[5] = returnNumber(dataAll1[i].planedQty, 7);
                    col[6] = self.returnDataTable1(dataAll1[i], i, 6);
                    col[7] = dataAll1[i].pC_IssueBy;
                    col[8] = returnDate(dataAll1[i].pC_IssueDateTime, 4);
                    col[9] = dataAll1[i].pP_ReceiveBy;
                    col[10] = returnDate(dataAll1[i].pP_ReceiveDateTime, 4);
                    col[11] = dataAll1[i].pP_IssueBy;
                    col[12] = returnDate(dataAll1[i].pP_IssueDateTime, 4);
                    col[13] = dataAll1[i].pP_ReceiveToShelf;
                    col[14] = dataAll1[i].pP_ToLine;
                    col[15] = dataAll1[i].issueStatus;
                    dataTable1[i] = col;
                }
                if (dataTable1All.length != 0) {
                    for (var i = 0; i < dataTable1All.length; i++) {
                        dataTable1[dataTable1.length] = dataTable1All[i]
                    }
                }
                dataTable1All = dataTable1;
                table1.rows.add(dataTable1).draw();
            }

            this.getDataApi2 = function (n) {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PrepareSupply/GetSupplyDetails_ByOrderId/' + n,
                }).then(function successCallback(response) {
                    dataAll2 = response.data;
                    self.dataTable2();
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

            this.dataTable2 = function () {
                table2.clear().draw();
                var dataTable2 = [];
                if (dataAll2 != null && dataAll2 != 0) {
                    for (var i = 0; i < dataAll2.length; i++) {
                        var col = [];
                        col[0] = dataAll2[i].inputProduct;
                        col[1] = dataAll2[i].inputProductName;
                        col[2] = dataAll2[i].sourceAreaID;
                        col[3] = self.returnDataTable2(dataAll2[i], i, 3);
                        col[4] = returnNumber(dataAll2[i].plannedQty, 7);
                        col[5] = dataAll2[i].plannedUom;
                        col[6] = self.returnDataTable2(dataAll2[i], i, 6);
                        col[7] = self.returnDataTable2(dataAll2[i], i, 7);
                        dataTable2[i] = col;
                    }
                }
                table2.rows.add(dataTable2).draw();
                $('#modalTable2').modal('show');
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<i class="fas fa-search" style="font-size: 18px;cursor:Pointer;"></i>';
                        break;
                    case 6:
                        if (data.packingStatusID == 1) {
                            r = '<span class="badge badge-primary" style="font-size:14px;">' + data.packingStatusName + '</span>'
                        }
                        if (data.packingStatusID == 2) {
                            r = '<span class="badge badge-info" style="font-size:14px;">' + data.packingStatusName + '</span>'
                        }
                        if (data.packingStatusID == 3) {
                            r = '<span class="badge badge-danger" style="font-size:14px;">' + data.packingStatusName + '</span>'
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 3:
                        if (data.supplyFullfillStatusID == 1) {
                            r = '<span class="badge badge-success" style="font-size:14px;">' + data.supplyFullfillStatus + '</span>'
                        }
                        if (data.supplyFullfillStatusID == 2) {
                            r = '<span class="badge badge-danger" style="font-size:14px;">' + data.supplyFullfillStatus + '</span>'
                        }
                        if (data.supplyFullfillStatusID == 3) {
                            r = '<span class="badge badge-danger" style="font-size:14px;">' + data.supplyFullfillStatus + '</span>'
                        }
                        if (data.supplyFullfillStatusID == 4) {
                            r = '<span class="badge badge-warning" style="font-size:14px;">' + data.supplyFullfillStatus + '</span>'
                        }
                        if (data.supplyFullfillStatusID == 4) {
                            r = '<span class="badge badge-info" style="font-size:14px;">' + data.supplyFullfillStatus + '</span>'
                        }
                        break;
                    case 6:
                        if (data.preparePacking != 0) {
                            r = returnNumber(data.preparePacking, 7);
                        }
                        break;
                    case 7:
                        if (data.packing != 0) {
                            r = returnNumber(data.packing, 7);
                        }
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

            $('#inputDateRadio1').on('change', '', function () {
                self.disabledAll();
                document.getElementById('inputOrderID').disabled = false
                document.getElementById('inputOrderID').focus();
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#inputDateRadio2').on('change', '', function () {
                self.disabledAll();
                document.getElementById('inputTaskID').disabled = false
                document.getElementById('inputTaskID').focus();
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#inputDateRadio3').on('change', '', function () {
                self.disabledAll();
                document.getElementById('inputFDate').disabled = false
                document.getElementById('inputTDate').disabled = false
                document.getElementById('btnSearch1').disabled = false;
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.getDataApi2(data[1])
            });

            $('#inputDateRadio1').trigger("change");

            document.getElementById("divLoading").style.display = "none";

        }]);
