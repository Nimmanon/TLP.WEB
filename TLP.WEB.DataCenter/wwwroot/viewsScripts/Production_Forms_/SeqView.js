//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var dataGetApi1 = [];
            var deleteDataID = null;

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([1, 2, , 3, 4, 5, 6, 7, 10, 13, 14, 15, 16], i);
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

            var table1 = $("#table1").DataTable({
                'columnDefs': [
                    { 'targets': [0], 'width': "4%", },
                    { 'targets': [1], 'width': "6%", },
                    { 'targets': [2], 'width': "6%", },
                    { 'targets': [3], 'width': "4%", },
                    { 'targets': [4], 'width': "4%", },
                    { 'targets': [5], 'width': "5%", },
                    { 'targets': [6], 'width': "6%", },
                    { 'targets': [7], 'width': "6%", },
                    { 'targets': [8], 'width': "5%", },
                    { 'targets': [9], 'width': "5%", },
                    { 'targets': [10], 'width': "6%", },
                    { 'targets': [11], 'width': "5%", },
                    { 'targets': [12], 'width': "5%", },
                    { 'targets': [13], 'width': "9%", },
                    { 'targets': [14], 'width': "10%", },
                    { 'targets': [15], 'width': "10%", },
                    { 'targets': [16], 'width': "5%", },
                    { 'targets': [17], "visible": false },
                ],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": '<i class="fa-solid fa-file-excel"></i> Excel',
                        "className": 'btn btn-primary mt-1 mr-1 mb-1',
                        "title": 'Seq View',
                        "exportOptions": {
                            "columns": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
                        }
                    }, {
                        'text': 'Refresh',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            location.reload();
                        }
                    },
                ],
                "createdRow": function (row, data, index) {
                    $('td', row).eq(5).addClass('bg-success');
                    $('td', row).eq(6).addClass('bg-success');
                    $('td', row).eq(10).addClass('bg-info');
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
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/ProductionCalSeqView'
                }).then(function successCallback(response) {
                    dataGetApi1 = [];
                    dataGetApi1 = response.data;
                    self.dataTable1()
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
                for (var i = 0; i < dataGetApi1.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable1(dataGetApi1[i], i, 0);
                    col[1] = returnDate(dataGetApi1[i].calDatetime, 0);
                    col[2] = returnDate(dataGetApi1[i].estDatetime, 0);
                    col[3] = returnDate(dataGetApi1[i].requestedEnd, 0);
                    col[4] = dataGetApi1[i].seqActive;
                    col[5] = dataGetApi1[i].seqName;
                    col[6] = dataGetApi1[i].sM_ProductionOrder;
                    col[7] = dataGetApi1[i].sM_Status;
                    col[8] = self.returnDataTable1(dataGetApi1[i], i, 7);
                    col[9] = self.returnDataTable1(dataGetApi1[i], i, 8);
                    col[10] = dataGetApi1[i].aS_ProductionOrder;
                    col[11] = self.returnDataTable1(dataGetApi1[i], i, 10);
                    col[12] = self.returnDataTable1(dataGetApi1[i], i, 11);
                    col[13] = dataGetApi1[i].productID;
                    col[14] = dataGetApi1[i].productName;
                    col[15] = dataGetApi1[i].productDetail;
                    col[16] = dataGetApi1[i].groupOS;
                    col[17] = dataGetApi1[i].id;
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.clickDeleteData = function () {
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/ProductionCalSeqActiveFalse?id=' + deleteDataID,
                }).then(function successCallback(response) {
                    $('#modalDelete').modal('hide');
                    self.getDataApi1();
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

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button type="button" class="btn btn-danger py-0">Delete</button>';
                        break;
                    case 7:
                        if (data.sM_Planed != 0) {
                            r = returnNumber(data.sM_Planed, 0);
                        } else {
                            r = '-';
                        }
                        break;
                    case 8:
                        if (data.sM_Fullfill != 0) {
                            r = returnNumber(data.sM_Fullfill, 0);
                        } else {
                            r = '-';
                        }
                        break;
                    case 10:
                        if (data.aS_Planed != 0) {
                            r = returnNumber(data.aS_Planed, 0);
                        } else {
                            r = '-';
                        }
                        break;
                    case 11:
                        if (data.aS_Fullfill != 0) {
                            r = returnNumber(data.aS_Fullfill, 0);
                        } else {
                            r = '-';
                        }
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                deleteDataID = data[17]
                document.getElementById("divLoading").style.display = "block";
                $('#modalDelete').modal('show');
            });

            self.getDataApi1();
        }]);