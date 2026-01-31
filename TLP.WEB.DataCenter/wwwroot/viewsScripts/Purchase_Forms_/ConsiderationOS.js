// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;
            var orderIDDataTable1 = '';
            var considerationDataTable1 = '';

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input type="text" placeholder="Search" style="width: 100%;background:#bdeaff" /></div>');
            });

            var table1 = $("#table1").DataTable({
                "initComplete": function () {
                    this.api().columns().every(function () {
                        var that = this;
                        $('input', this.footer()).on('keyup change clear', function () {
                            if (that.search() !== this.value) {
                                that
                                    .search(this.value)
                                    .draw();
                            }
                            $('.sorting_asc').removeClass('sorting_asc');
                        });
                    });
                },
                "columnDefs": [
                    { 'targets': [10, 11, 12, 13], 'orderable': false, },
                    { "targets": [0], "width": "5%", },
                    { "targets": [1], "width": "8%", },
                    { "targets": [2], "width": "10%", },
                    { "targets": [3], "width": "16%", },
                    { "targets": [4], "width": "5%", },
                    { "targets": [5], "width": "9%", },
                    { "targets": [6], "width": "8%", },
                    { "targets": [7], "width": "5%", },
                    { "targets": [8], "width": "5%", },
                    { "targets": [9], "width": "5%", },
                    { "targets": [10], "width": "5%", },
                    { "targets": [11], "width": "5%", },
                    { "targets": [12], "width": "5%", },
                    { "targets": [13], "width": "5%", },
                    { "targets": [10], "visible": false }
                ],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Inbound Data By Date',
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 9]
                        }
                    },
                    {
                        "text": 'Refresh',
                        "className": 'btn btn-info',
                        "action": function (e, dt, node, config) {
                            self.getDataTable1();
                        }
                    },
                ],
                "order": [[4, "asc"]],
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'btn btnLeft'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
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
                    url: linkAPI() + '/apiTLP/PrepareStockProduction/GetPendingConsiderationOS/',
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = response.data[i].productionOrderID;
                        col[1] = returnDate(response.data[i].productionOrderRequestedStartDate, 4);
                        col[2] = response.data[i].productID;
                        col[3] = response.data[i].productText;
                        col[4] = returnNumber(response.data[i].planedQty, 7);
                        col[5] = response.data[i].pP_IssueBy;
                        col[6] = returnDate(response.data[i].pP_IssueDateTime, 4);
                        col[7] = returnNumber(response.data[i].sM_Fullfill, 7);
                        col[8] = response.data[i].issueStatus;
                        col[9] = response.data[i].pP_ToLine;
                        col[10] = self.returnDataTable1(response.data[i], i, 10);
                        col[11] = self.returnDataTable1(response.data[i], i, 11);
                        col[12] = self.returnDataTable1(response.data[i], i, 12);
                        col[13] = self.returnDataTable1(response.data[i], i, 13);
                        dataTable1[dataTable1.length] = col;
                    }
                    table1.rows.add(dataTable1).draw();
                    document.getElementById("divLoading").style.display = "none";
                }, function errorCallback(response) {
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

            this.clickSave = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PrepareStockProduction/ConsiderationOS/' + orderIDDataTable1 + '/' + considerationDataTable1,
                }).then(function successCallback(response) {
                    $('#modalSave').modal('hide');
                    self.getDataTable1();
                    document.getElementById("divLoading").style.display = "none";
                }, function errorCallback(response) {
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
                    $('#modalSave').modal('hide');
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 10:
                        r = '<button type="button" class="btn btn-primary" style="padding:0px 5px">Save</button>';
                        break;
                    case 11:
                        r = '<button type="button" class="btn btn-primary" style="padding:0px 5px">Save</button>';
                        break;
                    case 12:
                        r = '<button type="button" class="btn btn-info" style="padding:0px 5px">Save</button>';
                        break;
                    case 13:
                        r = '<button type="button" class="btn btn-success" style="padding:0px 5px">Save</button>';
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(11) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                considerationDataTable1 = 0;
                orderIDDataTable1 = data[0];
                $('#modalSave').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(12) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                considerationDataTable1 = 1;
                orderIDDataTable1 = data[0];
                $('#modalSave').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(13) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                considerationDataTable1 = 2;
                orderIDDataTable1 = data[0];
                $('#modalSave').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(14) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                considerationDataTable1 = 3;
                orderIDDataTable1 = data[0];
                $('#modalSave').modal('show');
            });

            self.getDataTable1();

        }]);
