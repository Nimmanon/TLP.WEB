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
                    });
                },
                'buttons': [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Prepare Supply By Date',
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
                        }
                    }
                ],
                'columnDefs': [
                    { 'targets': [7, 8, 15], 'orderable': false, },
                    { 'targets': [0], 'width': "5%", },
                    { 'targets': [1], 'width': "5%", },
                    { 'targets': [2], 'width': "4%", },
                    { 'targets': [3], 'width': "6%", },
                    { 'targets': [4], 'width': "7%", },
                    { 'targets': [5], 'width': "15%", },
                    { 'targets': [6], 'width': "4%", },
                    { 'targets': [7], 'width': "5%", },
                    { 'targets': [8], 'width': "8%", },
                    { 'targets': [9], 'width': "5%", },
                    { 'targets': [10], 'width': "5%", },
                    { 'targets': [11], 'width': "8%", },
                    { 'targets': [12], 'width': "4%", },
                    { 'targets': [13], 'width': "6%", },
                    { 'targets': [14], 'width': "5%", },
                    { 'targets': [15], 'width': "8%", },
                ],
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'btn btnLeft'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickGetDataTable1 = function () {
                self.getDataTable1();
            }

            this.getDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var fDate = "/" + document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var tDate = "/" + document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PlanCrimping_ActionManagement/GetManagementPlan_Finished' + fDate + tDate
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = response.data[i].productionOrderID;
                        col[1] = response.data[i].taskID;
                        col[2] = response.data[i].cust;
                        col[3] = response.data[i].machineID;
                        col[4] = response.data[i].priorityIndex;
                        col[5] = response.data[i].productName;
                        col[6] = returnNumber(response.data[i].planed, 7);
                        col[7] = returnDate(response.data[i].dueDate, 0);
                        col[8] = returnDate(response.data[i].requestPlanEND, 0);
                        col[9] = self.returnDataTable1(response.data[i], i, 8);
                        col[10] = response.data[i].provoke;
                        col[11] = response.data[i].provokeRemark;
                        col[12] = response.data[i].urgent;
                        col[13] = response.data[i].remark;
                        col[14] = response.data[i].finishedAuto;
                        col[15] = returnDate(response.data[i].finishedDate, 4);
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

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 8:
                        switch (data.planStatus) {
                            case 0:
                                r = 'Cancel';
                                break;
                            case 1:
                                r = 'In Plan';
                                break;
                            case 2:
                                r = 'Queue';
                                break;
                            case 3:
                                r = 'Running Task';
                                break;
                            case 4:
                                r = 'Finished';
                                break;
                            case 5:
                                r = 'Stop';
                                break;
                            case 6:
                                r = 'Stop In Plan';
                                break;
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
            });

            self.getDataTable1();

            document.getElementById("divLoading").style.display = "none";
        }]);
