// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope, $cookies) {
            var self = this;
            var dataGetApi1 = [];

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0,1,2,3,4,5,6,7,8,9,10,15], i);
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
                "columnDefs": [
                    { 'targets': [0], 'width': "4%", },
                    { 'targets': [1], 'width': "6%", },
                    { 'targets': [2], 'width': "9%", },
                    { 'targets': [3], 'width': "7%", },
                    { 'targets': [4], 'width': "12%", },
                    { 'targets': [5], 'width': "9%", },
                    { 'targets': [6], 'width': "10%", },
                    { 'targets': [7], 'width': "13%", },
                    { 'targets': [8], 'width': "5%", },
                    { 'targets': [9], 'width': "4%", },
                    { 'targets': [10], 'width':"4%", },
                    { 'targets': [11], 'width':"4%", },
                    { 'targets': [12], 'width':"3%", },
                    { 'targets': [13], 'width':"4%", },
                    { 'targets': [14], 'width':"2%", },
                    { 'targets': [15], 'width': "4%", },
                ],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": '<i class="fa-solid fa-file-excel"></i> Excel',
                        "className": 'btn btn-primary mt-1 mr-1 mb-1',
                        "title": 'Import_Forecast_Logs_' + returnDate(new Date(), 8),
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14,15],
                        }
                    }
                ],
                "ordering": false,
                "orderCellsTop": true,
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.messageError = "";

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickSearch1 = function () {
                self.getDataApi1();
            }

            this.getDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ForecastLogs/GetShopFloorForecastLogs/' + document.getElementById('productName').value,
                }).then(function successCallback(response) {
                    dataGetApi1 = [];
                    dataGetApi1 = response.data;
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
                if ((typeof dataGetApi1) != "string") {
                    var dataTable1 = [];
                    for (var i = 0; i < dataGetApi1.length; i++) {
                        var col = [];
                        col[0] = dataGetApi1[i].importId;
                        col[1] = dataGetApi1[i].importDescription;
                        col[2] = dataGetApi1[i].importFileName;
                        col[3] = returnDate(dataGetApi1[i].importPostedDate, 4);
                        col[4] = dataGetApi1[i].importLogs;
                        col[5] = dataGetApi1[i].productId;
                        col[6] = dataGetApi1[i].productName;
                        col[7] = dataGetApi1[i].productDetail;
                        col[8] = dataGetApi1[i].shortName;
                        col[9] = returnDate(dataGetApi1[i].reqDate,0);
                        col[10] = dataGetApi1[i].reqPeriod;
                        col[11] = returnNumber(dataGetApi1[i].qty, 7);
                        col[12] = dataGetApi1[i].unitId;
                        col[13] = dataGetApi1[i].lineStatus;
                        col[14] = dataGetApi1[i].logs;
                        col[15] = dataGetApi1[i].lastImportReqPeriod;
                        dataTable1[i] = col;
                    }
                    table1.rows.add(dataTable1).draw();
                    document.getElementById('productName').select();
                } else {
                    self.messageError = dataGetApi1;
                    $('#modalMessageError').modal('show');
                }
            }

            $('#productName').on('keyup', '', function (e) {
                if (e.keyCode == 13) {
                    document.getElementById('productName').blur();
                    self.getDataApi1();
                }
            });

            document.getElementById("divLoading").style.display = "none";
        }]);