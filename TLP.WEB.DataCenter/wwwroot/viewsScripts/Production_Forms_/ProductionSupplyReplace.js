// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;
            var dataApi1 = [];

            $('#table1 thead tr:nth-of-type(2) th').each(function () {
                $(this).html('<div><input class="search" type="text" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").DataTable({
                'initComplete': function () {
                    this.api().columns().every(function () {
                        var that = this;
                        $('input.search', this.header()).on('keyup change clear', function () {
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
                        "title": 'Production_Supply_Replace_"' + returnDate(new Date(), 8),
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
                        }
                    },
                ],
                "columnDefs": [
                    { "targets": [0], "width": "4%" },
                    { "targets": [1], "width": "4%" },
                    { "targets": [2], "width": "10%" },
                    { "targets": [3], "width": "11%" },
                    { "targets": [4], "width": "5%" },
                    { "targets": [5], "width": "5%" },
                    { "targets": [6], "width": "6%" },
                    { "targets": [7], "width": "4%" },
                    { "targets": [8], "width": "3%" },
                    { "targets": [9], "width": "4%" },
                    { "targets": [10], "width": "6%" },
                    { "targets": [11], "width": "10%" },
                    { "targets": [12], "width": "11%" },
                    { "targets": [13], "width": "5%" },
                    { "targets": [14], "width": "4%" },
                    { "targets": [15], "width": "8%" },
                ],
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
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionInspec/GetProductionSupplyReplace/' + fDate + '/' + tDate,
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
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
                for (var i = 0; i < dataApi1.length; i++) {
                    var col = [];
                    col[0] = dataApi1[i].productionOrderID;
                    col[1] = dataApi1[i].productionTaskID;
                    col[2] = dataApi1[i].productID;
                    col[3] = dataApi1[i].productName;
                    col[4] = returnNumber(dataApi1[i].plannedQty,7);
                    col[5] = returnNumber(dataApi1[i].allocatedQty, 7);
                    col[6] = returnNumber(dataApi1[i].confirmedQty, 7);
                    col[7] = returnNumber(dataApi1[i].postedQty, 7);
                    col[8] = returnNumber(dataApi1[i].issueQty, 7);
                    col[9] = dataApi1[i].unitCodeText;
                    col[10] = dataApi1[i].identifiedStockID;
                    col[11] = dataApi1[i].replaceProductID;
                    col[12] = dataApi1[i].replaceProductName;
                    col[13] = dataApi1[i].completed;
                    col[14] = dataApi1[i].logs;
                    col[15] = returnDate(dataApi1[i].creationDateTime,4);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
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

            document.getElementById("divLoading").style.display = "none";

        }]);
