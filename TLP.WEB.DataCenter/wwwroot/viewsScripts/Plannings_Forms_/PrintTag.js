// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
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
                "columnDefs": [
                    { 'targets': [0], 'orderable': false, },
                    { 'targets': [0], 'width': "2%", },
                    { 'targets': [1], 'width': "5%", },
                    { 'targets': [2], 'width': "8%", },
                    { 'targets': [3], 'width': "8%", },
                    { 'targets': [4], 'width': "10%", },
                    { 'targets': [5], 'width': "16%", },
                    { 'targets': [6], 'width': "12%", },
                    { 'targets': [7], 'width': "7%", },
                    { 'targets': [8], 'width': "4%", },
                    { 'targets': [9], 'width': "4%", },
                    { 'targets': [10], 'width': "5%", },
                    { 'targets': [11], 'width': "7%", },
                    { 'targets': [12], 'width': "6%", },
                    { 'targets': [13], 'width': "6%", },
                    { 'targets': [14], "visible": false },
                ],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Print Tag',
                        "exportOptions": {
                            "columns": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
                        }
                    },
                    {
                        'text': 'Print',
                        'className': 'btn btn-info',
                        'action': function (e, dt, node, config) {
                            self.clickPrint();
                        }
                    },
                ],
                "autoWidth": false,
                "pageLength": 25,
                "order": [[1, "asc"],],
                "dom": "<'row'<'mb-1 ml-2 mr-2 w-100'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            this.data = [];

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
                var d = '';
                var inputCustomer = document.getElementById('inputCustomer').value.replace(/\s/g, "");
                var inputSaleOrderID = document.getElementById('inputSaleOrderID').value.replace(/\s/g, "");
                var inputSapProductDescription = document.getElementById('inputSapProductDescription').value.replace(/\s/g, "");
                var inputProdOrderID = document.getElementById('inputProdOrderID').value.replace(/\s/g, "");
                var inputCustomerSeq = document.getElementById('inputCustomerSeq').value.replace(/\s/g, "");
                var inputLine = document.getElementById('inputLine').value.replace(/\s/g, "");
                var inputShop = document.getElementById('inputShop').value.replace(/\s/g, "");
                var selectPrint = document.getElementById('selectPrint').value;
                if (inputCustomer != '' || inputSaleOrderID != '' || inputSapProductDescription != '' || inputProdOrderID != '' || inputCustomerSeq != '' || inputLine != '' || inputShop != '') {
                    d = '?';
                    if (inputCustomer != '') { d += 'Customer=' + inputCustomer + '&'; }
                    if (inputSaleOrderID != '') { d += 'SaleOrderId=' + inputSaleOrderID + '&'; }
                    if (inputSapProductDescription != '') { d += 'SapProductDescription=' + inputSapProductDescription + '&'; }
                    if (inputProdOrderID != '') { d += 'ProdOrderId=' + inputProdOrderID + '&'; }
                    if (inputCustomerSeq != '') { d += 'CustomerSeq=' + inputCustomerSeq + '&'; }
                    if (inputLine != '') { d += 'Line=' + inputLine + '&'; }
                    if (inputShop != '') { d += 'Shop=' + inputShop + '&'; }
                    d += 'Print=' + selectPrint;

                }
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CustomerPackingTagHeader/GetPackingTag' + d,
                }).then(function (response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = response.data[i].customer;
                        col[2] = response.data[i].prodOrderId;
                        col[3] = response.data[i].saleOrderId;
                        col[4] = response.data[i].sapProductId;
                        col[5] = response.data[i].sapProductDescription;
                        col[6] = response.data[i].sapProductDetail;
                        col[7] = response.data[i].customerSeq;
                        col[8] = response.data[i].line;
                        col[9] = response.data[i].shop;
                        col[10] = returnNumber(response.data[i].lotQty, 7);
                        col[11] = returnNumber(response.data[i].requestQty, 7);
                        col[12] = returnNumber(response.data[i].unitPack, 7);
                        col[13] = returnDate(response.data[i].dueDate, 0);
                        col[14] = JSON.stringify(response.data[i]);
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

            this.clickPrint = function () {
                if (self.data.length != 0) {
                    $http({
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json',
                            'x-csrf-token': 'fetch'
                        },
                        data: self.data,
                        url: linkAPI() + '/apiTLP/CustomerPackingTag_NormalPrint/CalSelectPackingTag/'
                    }).then(function (response) {
                        window.open('/viewsReport/R_PlanningsPrintTag.html?' + response.data, '_blank');
                        self.data = [];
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
                } else {
                    $('#modalWarningPrint').modal('show');
                }
            }

            this.clickGetDataTable1 = function () {
                self.getDataTable1();
            }

            this.checkInputDisabled = function () {
                var inputCustomer = document.getElementById('inputCustomer').value.replace(/\s/g, "");
                var inputSaleOrderID = document.getElementById('inputSaleOrderID').value.replace(/\s/g, "");
                var inputSapProductDescription = document.getElementById('inputSapProductDescription').value.replace(/\s/g, "");
                var inputProdOrderID = document.getElementById('inputProdOrderID').value.replace(/\s/g, "");
                var inputCustomerSeq = document.getElementById('inputCustomerSeq').value.replace(/\s/g, "");
                var inputLine = document.getElementById('inputLine').value.replace(/\s/g, "");
                var inputShop = document.getElementById('inputShop').value.replace(/\s/g, "");
                if (inputCustomer != '' || inputSaleOrderID != '' || inputSapProductDescription != '' || inputProdOrderID != '' || inputCustomerSeq != '' || inputLine != '' || inputShop != '') {
                    document.getElementById('selectPrint').disabled = false;
                } else {
                    document.getElementById('selectPrint').selectedIndex = 0;
                    document.getElementById('selectPrint').disabled = true;
                }
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;" id="i' + index + '">';
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var n = JSON.parse(data[14]);
                if (document.getElementById('i' + index).checked == true) {
                    self.data[self.data.length] = n.id;
                } else if (document.getElementById('i' + index).checked == false) {
                    self.data = _.without(self.data, n.id);
                }
            });

            $('#inputCustomer').on('keyup', '', function () {
                self.checkInputDisabled();
            });

            $('#inputSaleOrderID').on('keyup', '', function () {
                self.checkInputDisabled();
            });

            $('#inputSapProductDescription').on('keyup', '', function () {
                self.checkInputDisabled();
            });

            $('#inputProdOrderID').on('keyup', '', function () {
                self.checkInputDisabled();
            });

            $('#inputCustomerSeq').on('keyup', '', function () {
                self.checkInputDisabled();
            });

            $('#inputLine').on('keyup', '', function () {
                self.checkInputDisabled();
            });

            $('#inputShop').on('keyup', '', function () {
                self.checkInputDisabled();
            });

            $('#selectPrint').on('keyup', '', function () {
                self.checkInputDisabled();
            });

            $('#inputSaleOrderID').on('keyup', '', function () {
                self.checkInputDisabled();
            });

            $('#inputSaleOrderID').on('keyup', '', function () {
                self.checkInputDisabled();
            });

            self.getDataTable1();
        }]);

