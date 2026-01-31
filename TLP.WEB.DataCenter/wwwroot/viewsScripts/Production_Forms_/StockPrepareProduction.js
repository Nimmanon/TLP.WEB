// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input type="text" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").DataTable({
                'initComplete': function () {
                    this.api().columns().every(function () {
                        var that = this;
                        $('input', this.footer()).on('keyup change clear', function () {
                            if (that.search() !== this.value) {
                                that
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    })
                },
                'buttons': [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary float-left mr-2',
                        "title": 'Prepare Supply By Date',
                        "exportOptions": {
                            "columns": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
                        }
                    }, {
                        'text': 'Refresh',
                        'className': 'btn btn-info float-left',
                        'action': function (e, dt, node, config) {
                            self.getDataTable1();
                        }
                    }, {
                        'text': 'Prepare Packing',
                        'className': 'btn btn-info float-right',
                        'action': function (e, dt, node, config) {
                            window.open('/Production_Forms_/DetachedPrepareStatus', '_blank');
                        }
                    }
                ],
                "columnDefs": [
                    { 'targets': [0], 'width': "2%", },
                    { 'targets': [1], 'width': "4%", },
                    { 'targets': [2], 'width': "8%", },
                    { 'targets': [3], 'width': "10%", },
                    { 'targets': [4], 'width': "20%", },
                    { 'targets': [5], 'width': "4%", },
                    { 'targets': [6], 'width': "9%", },
                    { 'targets': [7], 'width': "11%", },
                    { 'targets': [8], 'width': "8%", },
                    { 'targets': [9], 'width': "11%", },
                    { 'targets': [10], 'width': "8%", },
                    { 'targets': [11], 'width': "5%", },
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'w-100 btnLeft'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            var table2 = $("#table2").DataTable({
                //"columnDefs": [
                //    { 'targets': [0], 'width': "2%", },
                //    { 'targets': [1], 'width': "4%", },
                //    { 'targets': [2], 'width': "8%", },
                //    { 'targets': [3], 'width': "10%", },
                //    { 'targets': [4], 'width': "20%", },
                //    { 'targets': [5], 'width': "4%", },
                //    { 'targets': [6], 'width': "9%", },
                //    { 'targets': [7], 'width': "11%", },
                //    { 'targets': [8], 'width': "8%", },
                //    { 'targets': [9], 'width': "11%", },
                //    { 'targets': [10], 'width': "8%", },
                //    { 'targets': [11], 'width': "5%", },
                //],
                "ordering": false,
                "autoWidth": false,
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

            this.getDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PrepareStockProduction/GetStockProduction_InProcess',
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = response.data[i].productionOrderID;
                        col[2] = returnDate(response.data[i].productionOrderRequestedStartDate, 4);
                        col[3] = response.data[i].productID;
                        col[4] = response.data[i].productText;
                        col[5] = returnNumber(response.data[i].planedQty, 7);
                        col[6] = self.returnDataTable1(response.data[i], i, 6);
                        col[7] = response.data[i].pC_IssueBy;
                        col[8] = returnDate(response.data[i].pC_IssueDateTime, 4);
                        col[9] = response.data[i].pP_ReceiveBy;
                        col[10] = returnDate(response.data[i].pP_ReceiveDateTime, 4);
                        col[11] = response.data[i].pP_ReceiveToShelf;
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

            this.getDataTable2 = function (n) {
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
                    table2.clear().draw();
                    var dataTable2 = [];
                    if (response.data != null && response.data != 0) {
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = response.data[i].inputProduct;
                            col[1] = response.data[i].inputProductName;
                            col[2] = response.data[i].sourceAreaID;
                            col[3] = self.returnDataTable2(response.data[i], i, 3);
                            col[4] = returnNumber(response.data[i].plannedQty, 7);
                            col[5] = response.data[i].plannedUom;
                            col[6] = self.returnDataTable2(response.data[i], i, 6);
                            col[7] = self.returnDataTable2(response.data[i], i, 7);
                            dataTable2[i] = col;
                        }
                    }
                    table2.rows.add(dataTable2).draw();
                    $('#modalTable2').modal('show');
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

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.getDataTable2(data[1])
            });

            self.getDataTable1();

        }]);
