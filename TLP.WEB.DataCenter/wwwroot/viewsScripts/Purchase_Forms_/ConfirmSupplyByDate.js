// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input class="search" type="text" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").DataTable({
                buttons: [
                    {
                        extend: 'excel',
                        text: 'Excel',
                        className: 'btn btn-primary'
                    },
                ],
                "columnDefs": [
                    { 'targets': [0], 'width': "9%", },
                    { 'targets': [1], 'width': "6%", },
                    { 'targets': [2], 'width': "6%", },
                    { 'targets': [3], 'width': "7%", },
                    { 'targets': [4], 'width': "10%", },
                    { 'targets': [5], 'width': "10%", },
                    { 'targets': [6], 'width': "22%", },
                    { 'targets': [7], 'width': "10%", },
                    { 'targets': [8], 'width': "10%", },
                    { 'targets': [9], 'width': "10%", },
                ],
                "autoWidth": false,
                "dom": "<'row'<'btn mb-1'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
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
                document.getElementById("divLoading").style.display = "";
                var v = [];
                var currentDate = new Date();
                v[0] = "/" + (document.getElementById('inputFDate').value == "" ? currentDate : document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F'));
                v[1] = "/" + (document.getElementById('inputTDate').value == "" ? currentDate : document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F'));
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetSupplyConfirmMaterialByDateRang/' + document.getElementById("inputValue").value + v[0] + v[1],
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = response.data[i].orderStartDate;
                            col[1] = response.data[i].orderId;
                            col[2] = response.data[i].taskId;
                            col[3] = response.data[i].confirmId;
                            col[4] = response.data[i].matPrefix;
                            col[5] = response.data[i].matId;
                            col[6] = response.data[i].matName;
                            col[7] = response.data[i].confirmQty;
                            col[8] = response.data[i].lotId;
                            col[9] = response.data[i].status;
                        dataTable1[i] = col;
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
