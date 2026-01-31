// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var ftDate;
            var accountIDAip = '';
            var indexAip = '';
            var data = {};

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input type="text" placeholder="Search" /></div>');
            });
           
            $('#table2 tfoot th').each(function () {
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
                    { 'targets': [23], "visible": false },
                    { 'targets': [0], 'width': "5%", },
                    { 'targets': [1], 'width': "5%", },

                    { 'targets': [2], 'width': "4.5%", },
                    { 'targets': [3], 'width': "4.5%", },
                    { 'targets': [4], 'width': "4.5%", },
                    { 'targets': [5], 'width': "4.5%", },
                    { 'targets': [6], 'width': "3%", },

                    { 'targets': [7], 'width': "4.5%", },
                    { 'targets': [8], 'width': "4.5%", },
                    { 'targets': [9], 'width': "4.5%", },
                    { 'targets': [10], 'width': "4.5%", },
                    { 'targets': [11], 'width': "3%", },

                    { 'targets': [12], 'width': "4.5%", },
                    { 'targets': [13], 'width': "4.5%", },
                    { 'targets': [14], 'width': "4.5%", },
                    { 'targets': [15], 'width': "4.5%", },
                    { 'targets': [16], 'width': "3%", },

                    { 'targets': [17], 'width': "4.5%", },
                    { 'targets': [18], 'width': "4.5%", },
                    { 'targets': [19], 'width': "4.5%", },
                    { 'targets': [20], 'width': "4.5%", },
                    { 'targets': [21], 'width': "3%", },

                    { 'targets': [22], 'width': "6%", },

                ],
                "createdRow": function (row, data, index) {
                    if (returnNumber(data[2], 2) > 0) { $('td', row).eq(2).css("color", "#28a745"); $('td', row).eq(2).css("font-weight", "bold"); } else { $('td', row).eq(2).css("color", "#d7d7d7"); }
                    if (returnNumber(data[3], 2) > 0) { $('td', row).eq(3).css("color", "#dc3545"); $('td', row).eq(3).css("font-weight", "bold"); } else { $('td', row).eq(3).css("color", "#d7d7d7"); }
                    if (returnNumber(data[4], 2) > 0) { $('td', row).eq(4).css("color", "#ffc107"); $('td', row).eq(4).css("font-weight", "bold"); } else { $('td', row).eq(4).css("color", "#d7d7d7"); }
                    if (returnNumber(data[5], 2) > 0) { $('td', row).eq(5).css("color", "#ffc107"); $('td', row).eq(5).css("font-weight", "bold"); } else { $('td', row).eq(5).css("color", "#d7d7d7"); }

                    if (returnNumber(data[7], 2) > 0) { $('td', row).eq(7).css("color", "#28a745"); $('td', row).eq(7).css("font-weight", "bold"); } else { $('td', row).eq(7).css("color", "#d7d7d7"); }
                    if (returnNumber(data[8], 2) > 0) { $('td', row).eq(8).css("color", "#dc3545"); $('td', row).eq(8).css("font-weight", "bold"); } else { $('td', row).eq(8).css("color", "#d7d7d7"); }
                    if (returnNumber(data[9], 2) > 0) { $('td', row).eq(9).css("color", "#ffc107"); $('td', row).eq(9).css("font-weight", "bold"); } else { $('td', row).eq(9).css("color", "#d7d7d7"); }
                    if (returnNumber(data[10], 2) > 0) { $('td', row).eq(10).css("color", "#ffc107"); $('td', row).eq(10).css("font-weight", "bold"); } else { $('td', row).eq(10).css("color", "#d7d7d7"); }

                    if (returnNumber(data[12], 2) > 0) { $('td', row).eq(12).css("color", "#28a745"); $('td', row).eq(12).css("font-weight", "bold"); } else { $('td', row).eq(12).css("color", "#d7d7d7"); }
                    if (returnNumber(data[13], 2) > 0) { $('td', row).eq(13).css("color", "#dc3545"); $('td', row).eq(13).css("font-weight", "bold"); } else { $('td', row).eq(13).css("color", "#d7d7d7"); }
                    if (returnNumber(data[14], 2) > 0) { $('td', row).eq(14).css("color", "#ffc107"); $('td', row).eq(14).css("font-weight", "bold"); } else { $('td', row).eq(14).css("color", "#d7d7d7"); }
                    if (returnNumber(data[15], 2) > 0) { $('td', row).eq(15).css("color", "#ffc107"); $('td', row).eq(15).css("font-weight", "bold"); } else { $('td', row).eq(15).css("color", "#d7d7d7"); }

                    if (returnNumber(data[17], 2) > 0) { $('td', row).eq(17).css("color", "#28a745"); $('td', row).eq(17).css("font-weight", "bold"); } else { $('td', row).eq(17).css("color", "#d7d7d7"); }
                    if (returnNumber(data[18], 2) > 0) { $('td', row).eq(18).css("color", "#dc3545"); $('td', row).eq(18).css("font-weight", "bold"); } else { $('td', row).eq(18).css("color", "#d7d7d7"); }
                    if (returnNumber(data[19], 2) > 0) { $('td', row).eq(19).css("color", "#ffc107"); $('td', row).eq(19).css("font-weight", "bold"); } else { $('td', row).eq(19).css("color", "#d7d7d7"); }
                    if (returnNumber(data[20], 2) > 0) { $('td', row).eq(20).css("color", "#ffc107"); $('td', row).eq(20).css("font-weight", "bold"); } else { $('td', row).eq(20).css("color", "#d7d7d7"); }
                },
                "autoWidth": false,
                "pageLength": 25,
                "ordering": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            var table2 = $("#table2").DataTable({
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
                    { 'targets': [9, 10, 11], "visible": false },
                ],
                "autoWidth": false,
                "pageLength": 25,
                "ordering": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            this.warningMessage = '';

            this.selectShift = {
                'data': [
                    { 'val': '', 'name': '', },
                    { 'val': '1', 'name': 'เช้า', },
                    { 'val': '2', 'name': 'บ่าย', },
                    { 'val': '3', 'name': 'เย็น', },
                    { 'val': '4', 'name': 'ดึก', },
                ],
                'index': { 'val': '', 'name': '', },
            }

            this.dataTab2 = {};
            this.postData = {};

            this.dataTab3 = [];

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
                ftDate = "/" + document.getElementById('inputFTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/DeliveryPlan/Overview' + ftDate,
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    if (response.data != null) {
                        var dataTable1 = [];
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = returnDate(response.data[i].dlvdate, 0);
                            col[1] = response.data[i].cust;
                            col[2] = returnNumber(response.data[i].request1, 0);
                            col[3] = returnNumber(response.data[i].remain1, 0);
                            col[4] = returnNumber(response.data[i].balance_inv1, 0);
                            col[5] = returnNumber(response.data[i].balance_tag1, 0);
                            col[6] = self.returnDataTable1(response.data[i], i, 6);
                            col[7] = returnNumber(response.data[i].request2, 0);
                            col[8] = returnNumber(response.data[i].remain2, 0);
                            col[9] = returnNumber(response.data[i].balance_inv2, 0);
                            col[10] = returnNumber(response.data[i].balance_tag2, 0);
                            col[11] = self.returnDataTable1(response.data[i], i, 11);
                            col[12] = returnNumber(response.data[i].request3, 0);
                            col[13] = returnNumber(response.data[i].remain3, 0);
                            col[14] = returnNumber(response.data[i].balance_inv3, 0);
                            col[15] = returnNumber(response.data[i].balance_tag4, 0);
                            col[16] = self.returnDataTable1(response.data[i], i, 16);
                            col[17] = returnNumber(response.data[i].request4, 0);
                            col[18] = returnNumber(response.data[i].remain4, 0);
                            col[19] = returnNumber(response.data[i].balance_inv4, 0);
                            col[20] = returnNumber(response.data[i].balance_tag4, 0);
                            col[21] = self.returnDataTable1(response.data[i], i, 21);
                            col[22] = self.returnDataTable1(response.data[i], i, 22);
                            col[23] = response.data[i].accountID;
                            dataTable1[i] = col;
                            var d = {
                                'request1': returnNumber(response.data[i].request1, 0),
                                'remain1': returnNumber(response.data[i].remain1, 0),
                                'request2': returnNumber(response.data[i].request2, 0),
                                'remain2': returnNumber(response.data[i].remain2, 0),
                                'request3': returnNumber(response.data[i].request3, 0),
                                'remain3': returnNumber(response.data[i].remain3, 0),
                                'request4': returnNumber(response.data[i].request4, 0),
                                'remain4': returnNumber(response.data[i].remain4, 0),
                            }
                            self.dataTab2 = d;
                        }
                        table1.rows.add(dataTable1).draw();
                    }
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

            this.getDataTable2 = function (n) {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/DeliveryPlan/ForLine' + ftDate + '/' + accountIDAip + '/' + indexAip + '/' + n,
                }).then(function successCallback(response) {
                    table2.clear().draw();
                    if (response.data != null) {
                        var dataTable2 = [];
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = self.returnDataTable2(response.data[i], i, 0);
                            col[1] = response.data[i].seq;
                            col[2] = response.data[i].po;
                            col[3] = response.data[i].product;
                            col[4] = response.data[i].productname;
                            col[5] = returnNumber(response.data[i].request, 0);
                            col[6] = returnNumber(response.data[i].remain, 0);
                            col[7] = returnNumber(response.data[i].wait_inv, 0);
                            col[8] = returnNumber(response.data[i].wait_tag, 0);
                            col[9] = response.data[i].id;
                            col[10] = response.data[i].cust;
                            col[11] = response.data[i].line;
                            dataTable2[i] = col;
                        }
                        table2.rows.add(dataTable2).draw();
                    }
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

            this.getDataTab3 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/DeliveryPlan/ForCust' + ftDate + '/' + accountIDAip + '/' + indexAip,
                }).then(function successCallback(response) {
                    self.dataTab3 = response.data;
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

            this.clickNextTab2 = function (n) {
                document.getElementById('liTab2').classList.remove("active");
                document.getElementById('liTab3').classList.remove("disabled");
                document.getElementById('liTab3').classList.add("active");

                document.getElementById('tab2').classList.remove("active");
                document.getElementById('tab3').classList.add("active");
                indexAip = n;
                self.getDataTab3();
            }

            this.clickGetTable2 = function (n) {
                var className = document.getElementsByClassName('btn-block');
                for (var i = 0; i < className.length; i++) {
                    className[i].classList.add('btn-default');
                    if (className[i].innerText == n) {
                        className[i].classList.remove('btn-default');
                        className[i].classList.add('btn-primary');
                    }
                }
                self.getDataTable2(n);
            }

            this.clickSaveData = function () {
                var r = '';
                data = {
                    "id": self.postData.id,
                    "cust": self.postData.cust,
                    "dlvdate": returnDate(document.getElementById("inputFTDateDelivery").value, 1),//วันที่ปัจจบัน//
                    "period": self.selectShift.index.val, //1,2,3,4//
                    "line": self.postData.line,
                    "seq": self.postData.seq,
                    "po": self.postData.po,
                    "itemid": self.postData.itemid,
                    "request": returnNumber(document.getElementById('inputNumber').value,2), //request//
                    "remark": null,
                    "creatE_USER": "string",
                    "spliT_ID": 0,
                    "spliT_STATUS": true,
                    "spliT_REMARK": "string"
                }

                if (data.dlvdate == null) {
                    r = 'กรุณาเลือกวันที่';
                }

                if (data.period == '') {
                    r = 'กรุณาเลือกเวลากะ';
                }

                if (data.request == '') {
                    r = 'กรุณาระบุจำนวน';
                }

                if (r == '') {
                    $('#modalSeva').modal('show');
                } else {
                    self.warningMessage = r;
                    $('#modalWarningMessage').modal('show');
                }
            }

            this.clickPostSave = function () {
                var d = JSON.stringify(data);
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/DeliveryPlan/ShiftTo',
                    data: d,
                }).then(function successCallback(response) {
                    $('#modalShiftDate').modal('hide');
                    $('#modalSeva').modal('hide');
                    self.getDataTable2(self.postData.line);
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
                    case 6:
                        r = '<i class="fas fa-search" style="font-size:18px;cursor:Pointer;"></i>';
                        break;
                    case 11:
                        r = '<i class="fas fa-search" style="font-size:18px;cursor:Pointer;"></i>';
                        break;
                    case 16:
                        r = '<i class="fas fa-search" style="font-size:18px;cursor:Pointer;"></i>';
                        break;
                    case 21:
                        r = '<i class="fas fa-search" style="font-size:18px;cursor:Pointer;"></i>';
                        break;
                    case 22:
                        r = '<button type="button" class="btn btn-success"style="padding:0px 5px">การจัดการ</button>';
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.remain == data.request) {
                            r = '<i class="far fa-clone" style="font-size:18px;cursor:Pointer;"></i>';
                        }
                        break;
                }
                return r;
            }

            $('#liTab1').on('click', '', function () {
                document.getElementById('liTab2').classList.remove("active");
                document.getElementById('liTab3').classList.remove("active");
                document.getElementById('liTab2').classList.add("disabled");
                document.getElementById('liTab3').classList.add("disabled");

                document.getElementById('tab1').classList.add("active");
                document.getElementById('tab2').classList.remove("active");
                document.getElementById('tab3').classList.remove("active");
                table2.clear().draw();
            });

            $('#liTab2').on('click', '', function () {
                document.getElementById('liTab3').classList.remove("active");
                document.getElementById('liTab3').classList.add("disabled");

                document.getElementById('tab1').classList.remove("active");
                document.getElementById('tab2').classList.add("active");
                document.getElementById('tab3').classList.remove("active");
                table2.clear().draw();
            });

            $('#inputFTDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputFTDateDelivery').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputFTDate').on('change', '', function () {
                self.getDataTable1();
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(23) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                accountIDAip = data[23];
                document.getElementById('liTab1').classList.remove("active");
                document.getElementById('liTab2').classList.remove("disabled");
                document.getElementById('liTab2').classList.add("active");

                document.getElementById('tab1').classList.remove("active");
                document.getElementById('tab2').classList.add("active");
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(1) i', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                self.postData = {
                    "id": data[9], //id
                    "cust": data[10],//cust
                    "line": data[11],//w2
                    "seq": data[1],//seq
                    "po": data[2],//po
                    "itemid": data[3],//product
                    "remain": data[6],//remain
                }
                self.selectShift.index = self.selectShift.data[0]

                document.getElementById('inputNumber').value = 0;
                setTimeout(function () { $scope.$apply(); }, 100);
                $('#modalShiftDate').modal('show');
            });

            self.getDataTable1();
        }]);