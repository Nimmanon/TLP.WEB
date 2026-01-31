// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {

            var self = this;
            var dateAll = [];

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input class="search" type="text" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").DataTable({
                "initComplete": function () {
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
                "createdRow": function (row, data, index) {
                    if (parseInt(data[7]) > 0) {
                        $('td', row).eq(0).addClass('yel');
                        $('td', row).eq(1).addClass('yel');
                        $('td', row).eq(2).addClass('yel');
                        $('td', row).eq(3).addClass('yel');
                        $('td', row).eq(4).addClass('yel');
                        $('td', row).eq(5).addClass('yel');
                        $('td', row).eq(6).addClass('yel');
                        $('td', row).eq(7).addClass('yel');
                        $('td', row).eq(8).addClass('yel');
                    } else if (parseInt(data[7]) < 0) {
                        $('td', row).eq(0).addClass('red');
                        $('td', row).eq(1).addClass('red');
                        $('td', row).eq(2).addClass('red');
                        $('td', row).eq(3).addClass('red');
                        $('td', row).eq(4).addClass('red');
                        $('td', row).eq(5).addClass('red');
                        $('td', row).eq(6).addClass('red');
                        $('td', row).eq(7).addClass('red');
                        $('td', row).eq(8).addClass('red');
                    }
                },
                buttons: [
                    {
                        extend: 'excel',
                        text: 'Excel',
                        className: 'btn btn-primary',
                        title: 'Summary Supply By Date',
                    },
                ],
                "columnDefs": [
                    { 'targets': [0], 'width': "10%", },
                    { 'targets': [1], 'width': "10%", },
                    { 'targets': [2], 'width': "10%", },
                    { 'targets': [3], 'width': "10%", },
                    { 'targets': [4], 'width': "20%", },
                    { 'targets': [5], 'width': "10%", },
                    { 'targets': [6], 'width': "10%", },
                    { 'targets': [7], 'width': "10%", },
                    { 'targets': [8], 'width': "10%", },
                ],
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'mb-1 ml-2'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            this.btnRemainQty = false;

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
                    url: linkAPI() + '/apiTLP/QuerySap/GetSupplyOrderRemainByDateRang/' + document.getElementById('inputValue').value + v[0] + v[1]
                }).then(function successCallback(response) {
                    self.btnRemainQty = true;
                    dateAll = response.data;
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < dateAll.length; i++) {
                        var col = [];
                        col[0] = returnDate(dateAll[i].orderStartDate, 4);
                        col[1] = dateAll[i].orderId;
                        col[2] = dateAll[i].taskId;
                        col[3] = dateAll[i].matId;
                        col[4] = dateAll[i].matName;
                        col[5] = returnNumber(dateAll[i].planQty, 0);
                        col[6] = returnNumber(dateAll[i].confirmQty, 0);
                        col[7] = returnNumber(dateAll[i].remainQty, 0);
                        col[8] = dateAll[i].unit;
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

            this.clickRemainQty = function () {
                 table1.clear().draw();
                 var dataTable1 = [];
                 for (var i = 0; i < dateAll.length; i++) {
                     var col = [];
                     col[0] = returnDate(dateAll[i].orderStartDate, 4);
                     col[1] = dateAll[i].orderId;
                     col[2] = dateAll[i].taskId;
                     col[3] = dateAll[i].matId;
                     col[4] = dateAll[i].matName;
                     col[5] = returnNumber(dateAll[i].planQty, 0);
                     col[6] = returnNumber(dateAll[i].confirmQty, 0);
                     col[7] = returnNumber(dateAll[i].remainQty, 0);
                     col[8] = dateAll[i].unit;
                     dataTable1[i] = col;
                 }
                 table1.rows.add(dataTable1).draw();
                self.btnRemainQty = false;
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
