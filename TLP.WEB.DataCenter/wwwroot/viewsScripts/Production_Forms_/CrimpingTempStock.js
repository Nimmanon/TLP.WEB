// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;
            var dataAll1 = null;
            var dataAll2 = null;
            var dataAll3 = null;
            var dataAll4 = null;

            var dataReserve1 = {
                zone: null,
                location: null
            }

            var dataReserve2 = {
                productionOrderID: null,
            }

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input class="search" type="text" /></div>');
            });

            $('#table2 tfoot th').each(function () {
                $(this).html('<div><input class="search" type="text" /></div>');
            });

            var table1 = $("#table1").DataTable({
                'initComplete': function () {
                    this.api().columns().every(function () {
                        var that = this;
                        $('input.search', this.footer()).on('keyup change clear', function () {
                            if (that.search() !== this.value) {
                                that
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    })
                },
                "columnDefs": [
                    { "targets": [6, 7, 8], "visible": false }
                ],
                "buttons": [
                    {
                        'text': 'Back',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.divShow1 = true;
                            table2.clear().draw();
                            setTimeout(function () { $scope.$apply(); }, 100);
                        }
                    },
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                "createdRow": function (row, data, index) {
                    if (data[6] != '') {
                        $('td', row).eq(6).css({ 'color': 'red' })
                        $('td', row).eq(6).css({ 'font-weight': 'bold' })
                    }
                },
                "columnDefs": [
                    { "targets": [8], "visible": false }
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1 mb-1 mbtm'><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.dataShow1 = [];
            this.divShow1 = true;
            this.inputProductionOrderID = null;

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
                    url: linkAPI() + '/apiTLP/CrimpingTmpStock/Get_TmpStockLocation',
                }).then(function successCallback(response) {
                    dataAll1 = response.data;
                    self.getDataShow1();
                    setTimeout(function () { self.getDataApi1() }, 60000);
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

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CrimpingTmpStock/Get_TmpStock/' + dataReserve1.zone + '/' + dataReserve1.location,
                }).then(function successCallback(response) {
                    dataAll2 = response.data;
                    self.divShow1 = false;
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

            this.getDataApi3 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CrimpingTmpStock/Get_ProductionOrderDetailByOrderID/' + dataReserve2.productionOrderID,
                }).then(function successCallback(response) {
                    dataAll3 = response.data;
                    self.dataTable2();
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

            this.getDataApi4 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CrimpingTmpStock/Get_TmpStockLocationByOrderID/' + self.inputProductionOrderID,
                }).then(function successCallback(response) {
                    dataAll4 = response.data;
                    self.checkDataBTNColor();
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
                    self.checkDataBTNColor();
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataAll2.length; i++) {
                    var col = [];
                    col[0] = dataAll2[i].productionOrderID;
                    col[1] = dataAll2[i].productName;
                    col[2] = returnNumber(dataAll2[i].planedQty, 0);
                    col[3] = returnNumber(dataAll2[i].openQty, 0);
                    col[4] = returnNumber(dataAll2[i].stockAgeing, 0);
                    col[5] = dataAll2[i].statusOfOrderName;
                    col[6] = dataAll2[i].productionOrderID;
                    col[7] = returnDate(dataAll2[i].minRevieveDate, 4);
                    col[8] = returnDate(dataAll2[i].maxRevieveDate, 4);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.dataTable2 = function () {
                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < dataAll3.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable2(dataAll3[i], i, 0);
                    col[1] = dataAll3[i].taskID;
                    col[2] = dataAll3[i].operationID;
                    col[3] = dataAll3[i].resourceID;
                    col[4] = returnNumber(dataAll3[i].plannedQty, 7);
                    col[5] = returnNumber(dataAll3[i].totalConfirm, 7);
                    col[6] = self.returnDataTable2(dataAll3[i], i, 6);
                    col[7] = self.returnDataTable2(dataAll3[i], i, 7);
                    col[8] = JSON.stringify(dataAll3[i].materialConfirms)
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw();
            }

            this.getDataShow1 = function () {
                self.dataShow1 = [];
                self.dataShow1 = dataAll1;
            }

            this.clickGetDataApi2 = function (n1, n2, n3) {
                if (n3 != 0) {
                    if (document.getElementsByClassName('btn-success').length != 0) {
                        document.getElementsByClassName('btn-success')[0].classList.add('btn-default');
                        document.getElementsByClassName('btn-success')[0].classList.remove('btn-success');
                    }
                    document.getElementById("divLoading").style.display = "block";
                    dataReserve1.zone = n1;
                    dataReserve1.location = n2;
                    self.getDataApi2();
                }
            }

            this.clickGetDataApi4 = function (e) {
                if (e.keyCode == 13 && (self.inputProductionOrderID != '' || self.inputProductionOrderID != null)) {
                    dataAll4 = null;
                    self.getDataApi4();
                }
            }

            this.clickNextPage = function () {
                window.open("/Production_Forms_/ProductionOrder", '_blank')
            }

            this.checkDataBTNColor = function () {
                if (document.getElementsByClassName('btn-success').length != 0) {
                    document.getElementsByClassName('btn-success')[0].classList.add('btn-default');
                    document.getElementsByClassName('btn-success')[0].classList.remove('btn-success');
                }
                if (dataAll4['location']) {
                    document.getElementsByName(dataAll4.location)[0].classList.remove('btn-default');
                    document.getElementsByName(dataAll4.location)[0].classList.add('btn-success');
                    self.inputProductionOrderID = null;
                    setTimeout(function () { $scope.$apply(); }, 100);
                }
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button class="btn o" id="t2btn' + index + '" style="padding: 0rem"><img id="t2img' + index + '" src="../../Images/details_open.png" /></button>';
                        break
                    case 6:
                        if (data.openQty != 0) {
                            r = returnNumber(data.openQty, 7);
                        }
                        break
                    case 7:
                        if (data.lastRecieve != null) {
                            r = returnDate(data.lastRecieve, 4)
                        }
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                if (!$(this).parents('tr').hasClass('selected')) {
                    table1.$('tr.selected').removeClass('selected');
                    $(this).parents('tr').addClass('selected');
                }
                dataReserve2.productionOrderID = data[6];
                self.getDataApi3();
            });

            $('#table1 tbody').on('mouseenter', 'tr td', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                this.title = "Max Revieve Date : " + data[8] + "\n" + "Min Revieve Date : " + data[7]

            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                var tr = $(this).closest('tr');
                var row = table2.row(tr);
                if (document.getElementById("t2btn" + index).className == "btn o") {
                    document.getElementById("t2btn" + index).className = "btn c"
                    document.getElementById('t2img' + index).src = "../../Images/details_close.png"
                    row.child(formatTable2(data)).show();
                } else {
                    document.getElementById("t2btn" + index).className = "btn o"
                    document.getElementById('t2img' + index).src = "../../Images/details_open.png"
                    row.child.hide();
                }
            });

            function formatTable2(d) {
                var d8 = JSON.parse(d[8]);

                var r = '<div class="row mt-1 mb-1" >' +
                    '<div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">' +
                    '<table border="0" style="width: 100%;padding: 2px 2px 2px 2px;"><thead>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;">Product ID</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Product Name</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Identified Stock ID</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Planned Quantity</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Total Confirmed Quantity</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Open Quantity</th>' +
                    '</tr></thead><tbody>';
                for (var i = 0; i < d8.length; i++) {
                    r += '<tr >' +
                        '<td style="text-align:center">' + d8[i].inputProductID + '</td>' +
                        '<td style="text-align:left">' + d8[i].inputProductText + '</td>' +
                        '<td style="text-align:center">' + d8[i].identifiedStockID + '</td>' +
                        '<td style="text-align:right">' + returnNumber(d8[i].plannedQuantity, 7) + '</td>' +
                        '<td style="text-align:right">' + returnNumber(d8[i].totalConfirmedQuantity, 7) + '</td>' +
                        '<td style="text-align:right">' + returnNumber(d8[i].openQuantity, 7) + '</td>' +
                        '</tr>';
                }
                r += '</tbody></table>' +
                    '</div>' +
                    '</div>';
                return r
            }

            self.getDataApi1();
        }]);
