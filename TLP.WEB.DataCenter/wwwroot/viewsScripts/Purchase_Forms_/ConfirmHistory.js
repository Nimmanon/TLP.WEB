// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;
            var dataAll1 = [];

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0,1,2,3,4,5,6,12,13,14,15,17], i);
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
                //"columnDefs": [
                //    { "targets": [0], "width": "6%", },
                //    { "targets": [1], "width": "6%", },
                //    { "targets": [2], "width": "10%", },
                //    { "targets": [3], "width": "7%", },
                //    { "targets": [4], "width": "6%", },
                //    { "targets": [5], "width": "7%", },
                //    { "targets": [6], "width": "6%", },
                //    { "targets": [7], "width": "10%", },
                //    { "targets": [8], "width": "8%", },
                //    { "targets": [9], "width": "5%", },
                //    { "targets": [10], "width": "5%", },
                //    { "targets": [11], "width": "5%", },
                //    { "targets": [12], "width": "5%", },
                //    { "targets": [13], "width": "5%", },
                //    { "targets": [14], "width": "4%", },
                //    { "targets": [15], "width": "10%", },
                //],
                "buttons": [
                    {
                        'extend': 'excel',
                        'text': 'Excel',
                        'className': 'btn btn-primary',
                        "title": 'Confirm_History_' + returnDate(new Date(), 8),
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
                        }
                    }
                ],
                "ordering": false,
                "orderCellsTop": true,
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mb-1'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            //jQuery.extend(jQuery.fn.dataTableExt.oSort, {
            //    "date-uk-pre": function (a) {
            //        var ukDatea = a.split("/");
            //        return (ukDatea[2] + ukDatea[1] + ukDatea[0]) * 1;
            //    },

            //    "date-uk-asc": function (a, b) {
            //        return a < b ? -1 : a > b ? 1 : 0;
            //    },

            //    "date-uk-desc": function (a, b) {
            //        return a < b ? 1 : a > b ? -1 : 0;
            //    }
            //});

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickSearch = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi1();
            }

            this.getDataApi1 = function () {
                var r = "";
                var sn = document.getElementById('SupplierName').value
                var pn = document.getElementById('ProductName').value
                if (sn != "") {
                    r += "SupplierName=" + sn
                }
                if (sn != "" && pn != "") {
                    r += '&';
                }
                if (pn != "") {
                    r += "ProductName=" + pn
                }

                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PurchaseOrderConfirmView/ConfirmViewHistory?' + r,
                }).then(function successCallback(response) {
                    dataAll1 = [];
                    dataAll1 = response.data;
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
                var dataTable1 = [];
                for (var i = 0; i < dataAll1.length; i++) {
                    var col = [];
                    col[0] = dataAll1[i].shotName;
                    col[1] = dataAll1[i].supplierID;
                    col[2] = dataAll1[i].supplierName;
                    col[3] = dataAll1[i].purchaseOrderID;
                    col[4] = dataAll1[i].purchaseOrderItem;
                    col[5] = dataAll1[i].productID;
                    col[6] = dataAll1[i].productName;
                    col[7] = returnDate(dataAll1[i].confirmDate, 0);
                    col[8] = dataAll1[i].confirmTime;
                    col[9] = returnNumber(dataAll1[i].confirmQty, 7);
                    col[10] = returnNumber(dataAll1[i].balanceQty, 7);
                    col[11] = returnNumber(dataAll1[i].remainQty, 7);
                    col[12] = dataAll1[i].status;
                    col[13] = dataAll1[i].balanceInboundText;
                    col[14] = dataAll1[i].remark;
                    col[15] = dataAll1[i].createBy;
                    col[16] = returnDate(dataAll1[i].createDateTime, 4);
                    col[17] = dataAll1[i].changeBy;
                    col[18] = returnDate(dataAll1[i].changeDateTime, 4);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            $('#SupplierName').on('keyup', '', function (e) {
                if (e.keyCode == 13) {
                    self.clickSearch();
                }
            });

            $('#ProductName').on('keyup', '', function (e) {
                if (e.keyCode == 13) {
                    self.clickSearch();
                }
            });

            document.getElementById("divLoading").style.display = "none";

        }]);