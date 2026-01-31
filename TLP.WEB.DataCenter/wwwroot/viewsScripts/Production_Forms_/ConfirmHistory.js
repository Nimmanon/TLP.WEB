//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var url = '';

            document.getElementById('inputConfID').disabled = false;
            document.getElementById('buttonSearch1').disabled = false;
            document.getElementById('inputConfID').focus();

            document.getElementById('inputFDate').disabled = true;
            document.getElementById('inputTDate').disabled = true;
            document.getElementById('selectCustomer').disabled = true;
            document.getElementById('buttonSearch2').disabled = true;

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
                            "columns": [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]
                        }
                    }
                ],
                //'columnDefs': [
                //    { 'targets': [0], 'width': "7%", },
                //    { 'targets': [1], 'width': "10%", },
                //    { 'targets': [2], 'width': "8%", },
                //    { 'targets': [3], 'width': "6%", },
                //    { 'targets': [4], 'width': "8%", },
                //    { 'targets': [5], 'width': "9%", },
                //    { 'targets': [6], 'width': "10%", },
                //    { 'targets': [7], 'width': "10%", },
                //    { 'targets': [8], 'width': "10%", },
                //    { 'targets': [9], 'width': "4%", },
                //    { 'targets': [10], 'width': "10%", },
                //    { 'targets': [11], 'width': "8%", },
                //    { 'targets': [12], 'width': "8%", },
                //    { 'targets': [13], 'width': "8%", },
                //    { 'targets': [14], 'width': "8%", },
                //    { 'targets': [15], 'width': "8%", },
                //    { 'targets': [16], 'width': "8%", },
                //],
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'btn btnLeft'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            this.optionStatus = {
                options: [
                    { value: 'false', text: 'False' },
                    { value: 'true', text: 'True' },
                ],
                select: { value: 'false', text: 'False' },
            };

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getCustomer = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductData/GetCust'
                }).then(function successCallback(response) {
                    var optionCustomer = $('#selectCustomer').select2({ 'width': 'calc(100% - 700.98px)' });
                    var d = [];
                    d[0] = {
                        'val': '',
                        'text': '----- เลือกลูกค้า -----'
                    }
                    for (var i = 0; i < response.data.length; i++) {
                        d[i + 1] = {
                            'val': response.data[i].accountId,
                            'text': response.data[i].accountId + ' - ' + response.data[i].accountName,
                        }
                    }
                    var i = 0;
                    $.each(d, function () {
                        optionCustomer.append($("<option />").val(d[i].val).text(d[i].text));
                        i++;
                    });
                    self.getDataTable1();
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

            this.getDataTable1 = function () {
                
                var dataUrl = '';
                if (url == 1) {
                    dataUrl = linkAPI() + '/apiTLP/ConfirmWarehouse/ConfirmWarehouse_History_ByConfID/' + document.getElementById('inputConfID').value
                } else if (url == 2) {
                    if ($('#selectCustomer').val() != '') {
                        var v = [];
                        var currentDate = new Date();
                        v[0] = "/" + (document.getElementById('inputFDate').value == "" ? currentDate : document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F'));
                        v[1] = "/" + (document.getElementById('inputTDate').value == "" ? currentDate : document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F'));
                        dataUrl = linkAPI() + '/apiTLP/ConfirmWarehouse/ConfirmWarehouse_History_GetAll/' + $('#selectCustomer').val() + v[0] + v[1]
                    }
                }

                if (dataUrl != '') {
                    document.getElementById("divLoading").style.display = "block";
                    $http({
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json',
                            'x-csrf-token': 'fetch'
                        },
                        url: dataUrl,
                    }).then(function successCallback(response) {
                        table1.clear().draw();
                        var dataTable1 = [];
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = response.data[i].confID;
                            col[1] = response.data[i].sapProductionOrder;
                            col[2] = returnDate(response.data[i].actualExecutionOnDate, 0)
                            col[3] = response.data[i].confTypeText;
                            col[4] = response.data[i].reversalStatusText;
                            col[5] = response.data[i].productID;
                            col[6] = response.data[i].productText;
                            col[7] = response.data[i].custID;
                            col[8] = response.data[i].identifiedStockID;
                            col[9] = returnNumber(response.data[i].confirmedQty, 0);
                            col[10] = response.data[i].routeCardID;
                            col[11] = self.returnDataTable1(response.data[i], i, 11);
                            col[12] = returnDate(response.data[i].routeCardCreateDate, 4);
                            col[13] = response.data[i].transferID;
                            col[14] = returnDate(response.data[i].routeCardTransferDate, 4);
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
            }

            this.clickGetDataTable1 = function (n) {
                url = n
                self.getDataTable1();
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 11:
                        if (data.docStatus == 0) {
                            r = '<span style="color:red;font-weight:bold;">' + data.docStatusName + '</span>';
                        }
                        if (data.docStatus == 1) {
                            r = '<span class="badge badge-info" style="font-size:14px">' + data.docStatusName + '</span>';
                        }
                        if (data.docStatus == 2) {
                            r = '<span class="badge badge-primary" style="font-size:14px">' + data.docStatusName + '</span>';
                        }
                        if (data.docStatus == 3) {
                            r = '<span class="badge badge-warning" style="font-size:14px">' + data.docStatusName + '</span>';
                        }
                        if (data.docStatus == 4) {
                            r = '<span class="badge" style="font-size:14px;background-color:#AA00FF;color:#fff;">' + data.docStatusName + '</span>';
                        }
                        if (data.docStatus == 5) {
                            r = '<span class="badge badge-success" style="font-size:14px">' + data.docStatusName + '</span>';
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
                document.getElementById('inputConfID').disabled = false;
                document.getElementById('buttonSearch1').disabled = false;

                document.getElementById('inputFDate').disabled = true;
                document.getElementById('inputTDate').disabled = true;
                document.getElementById('selectCustomer').disabled = true;
                document.getElementById('buttonSearch2').disabled = true;

                document.getElementById('inputConfID').value = '';
                document.getElementById('inputConfID').focus();


            });

            $('#inputDateRadio2').on('change', '', function () {
                document.getElementById('inputConfID').disabled = true;
                document.getElementById('buttonSearch1').disabled = true;

                document.getElementById('inputFDate').disabled = false;
                document.getElementById('inputTDate').disabled = false;
                document.getElementById('selectCustomer').disabled = false;
                document.getElementById('buttonSearch2').disabled = false;

                document.getElementById('inputConfID').value = '';
            });

            self.getCustomer();

        }]);