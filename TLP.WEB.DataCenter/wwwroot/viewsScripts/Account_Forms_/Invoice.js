// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var removeRowTable1 = '';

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
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [6, 7], 'orderable': false, },
                    { "targets": [0, 1, 2, 3, 4, 5, 6, 7], "width": "12.5%", },
                ],
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            this.spanNumberBillingNote = 0;
            this.messageWarning = '';
            this.showDataBillingNote = [];
            this.showDataAddBill = [];
            this.messageSaveOut = '';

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
                    url: linkAPI() + '/apiTLP/ProductData/GetAccountPay'
                }).then(function successCallback(response) {
                    var optionCustomer = $('#selectCustomer').select2({ 'width': 'calc(100% - 62.98px)' });
                    var d = [];
                    d[0] = {
                        'val': '',
                        'text': '----- กรุณาเลือกลูกค้า -----'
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

            this.buttonClickGetDataTable1 = function () {
                if ($('#selectCustomer').val() == '' || (document.getElementById('inputDateRadio1').checked == false && document.getElementById('inputDateRadio2').checked == false)) {
                    self.messageWarning = 'กรุณาเลือกลูกค้าและวันที่';
                    $('#modalMessageWarning').modal('show');
                } else {
                    document.getElementById("divLoading").style.display = "block";
                    self.getDataTable1();
                }
            }

            this.getDataTable1 = function () {
                var r = 0;
                var fDate = '';
                var tDate = '';
                if (document.getElementById('inputDateRadio1').checked == true) {
                    r = 1;
                    fDate = "/" + document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                    tDate = "/" + document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                }
                if (document.getElementById('inputDateRadio2').checked == true) {
                    r = 2;
                    fDate = "/" + document.getElementById('inputFTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                    tDate = "/" + document.getElementById('inputFTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                }

                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/BillingNote/Get_Invoice_ForBillingNote_Sap/' + $('#selectCustomer').val() + '/' + r + fDate + tDate
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    self.spanNumberBillingNote = 0;
                    document.getElementById('buttonAll').innerHTML = 'เลือกทั้งหมด';
                    document.getElementById('buttonAll').className = 'btn btn-primary';
                    document.getElementById('buttonAll').disabled = true;
                    var dataTable1 = [];
                    if (response.data != null) {
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = response.data[i].invoiceId;
                            col[1] = returnDate(response.data[i].invoiceDate, 0);
                            col[2] = response.data[i].aR_StatusName;
                            col[3] = returnNumber(response.data[i].netPrice, 1);
                            col[4] = returnNumber(response.data[i].taxPrice, 1);
                            col[5] = returnNumber(response.data[i].totalPrice, 1);
                            col[6] = self.returnDataTable1(response.data[i], i, 6);
                            col[7] = self.returnDataTable1(response.data[i], i, 7);
                            dataTable1[i] = col;
                        }
                        self.showDataBillingNote = [];
                        self.showDataBillingNote = {
                            "accountId": $('#selectCustomer').val(),
                            "billDate": '',
                            "paymentTerms": 0,
                            "dueDate": '',
                            "reffNo": "",
                            "remark": "",
                            "docId": "-",
                            "thaiBahtText": "-",
                            "aC_BillingNote_DocLines": []
                        }
                        document.getElementById('buttonAll').disabled = false;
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

            this.aClickpopUpCreateBillingNote = function () {
                if (self.spanNumberBillingNote != 0) {
                    self.showDataBillingNote.billDate = '';
                    self.showDataBillingNote.paymentTerms = 1;
                    self.showDataBillingNote.dueDate = '';
                    self.showDataBillingNote.reffNo = '';
                    self.showDataBillingNote.remark = '';
                    $('#inputBillDate').daterangepicker({
                        autoApply: true,
                        singleDatePicker: true,
                        showDropdowns: true,
                        locale: {
                            format: 'DD/MM/YYYY'
                        }
                    });
                    var n = returnNumber(self.showDataBillingNote.paymentTerms, 2);
                    self.showDataBillingNote.paymentTerms = n;
                    var dateBillDate = new Date(returnDate(document.getElementById('inputBillDate').value, 1));
                    dateBillDate.setDate(dateBillDate.getDate() + n);
                    $('#inputDueDate').daterangepicker({
                        autoApply: true,
                        singleDatePicker: true,
                        showDropdowns: true,
                        minDate: dateBillDate,
                        locale: {
                            format: 'DD/MM/YYYY'
                        }
                    });
                    $('#modalPopUpCreateBillingNote').modal('show');
                } else {
                    self.messageWarning = 'กรุณาเลือกข้อมูล';
                    $('#modalMessageWarning').modal('show');
                }
            }

            this.inputBlurPaymentTerms = function (n) {
                if (n == '' || n == 0) {
                    n = 1;
                    self.showDataBillingNote.paymentTerms = n;
                    var dateBillDate = new Date(returnDate(document.getElementById('inputBillDate').value, 1));
                    dateBillDate.setDate(dateBillDate.getDate() + n);
                    $('#inputDueDate').daterangepicker({
                        autoApply: true,
                        singleDatePicker: true,
                        showDropdowns: true,
                        minDate: dateBillDate,
                        locale: {
                            format: 'DD/MM/YYYY'
                        }
                    });
                }
            }

            this.inputChangePaymentTerms = function (n) {
                if (n != '') {
                    n = returnNumber(n, 2);
                    if (n == 0) {
                        n = '';
                    }
                    self.showDataBillingNote.paymentTerms = n;
                    var dateBillDate = new Date(returnDate(document.getElementById('inputBillDate').value, 1));
                    dateBillDate.setDate(dateBillDate.getDate() + n);
                    $('#inputDueDate').daterangepicker({
                        autoApply: true,
                        singleDatePicker: true,
                        showDropdowns: true,
                        minDate: dateBillDate,
                        locale: {
                            format: 'DD/MM/YYYY'
                        }
                    });
                }
            }

            this.buttonClickPopUpCreateBillingNoteMessageSave = function () {
                $('#modalPopUpCreateBillingNoteMessageSave').modal('show');
            }

            this.buttonClickPopUpCreateBillingNoteSave = function () {
                self.showDataBillingNote.billDate = returnDate(document.getElementById('inputBillDate').value, 2)
                self.showDataBillingNote.dueDate = returnDate(document.getElementById('inputDueDate').value, 2)
                var d = JSON.stringify(self.showDataBillingNote);
                document.getElementById("divLoading").style.display = "block";
                $('#modalPopUpCreateBillingNoteMessageSave').modal('hide');
                $('#modalPopUpCreateBillingNote').modal('hide');
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/BillingNote/Create',
                    data: d,
                }).then(function successCallback(response) {
                    self.messageSaveOut = response.data
                    document.getElementById("divLoading").style.display = "none";
                    $('#modalMessageSaveOut').modal({
                        backdrop: 'static',
                        keyboard: false,
                    });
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

            this.buttonClickNextGetDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataTable1();
            }

            this.buttonClickPopUpAddBillMessageSave = function () {
                if (self.showDataAddBill != '') {
                    $('#modalPopUpAddBillSave').modal('show');
                } else {
                    self.messageWarning = 'กรุณาระบุเลขที่ใบวางบิล';
                    $('#modalMessageWarning').modal('show');
                }
            }

            this.buttonClickPopUpAddBillSave = function () {
                var d = JSON.stringify(self.showDataAddBill);
                document.getElementById("divLoading").style.display = "block";
                $('#modalMessageSaveAddBill').modal('hide');
                $('#modalShowDataInputAddBill').modal('hide');
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/BillingNote/AddLine',
                    data: d,
                }).then(function successCallback(response) {
                    table1.row(removeRowTable1).remove().draw();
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
                    case 6:
                        if (data.aR_StatusId == 1 || data.aR_StatusId == 5) {
                            r = '<button type="button" class="btn btn-primary" style="padding:0px 5px">เลือก</button>';
                        }
                        break;
                    case 7:
                        if (data.aR_StatusId == 1 || data.aR_StatusId == 5) {
                            r = '<button type="button" class="btn btn-warning" style="padding:0px 5px">Add Bill</button>';
                        }
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(7) button.btn-primary', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                table1.rows(index).every(function (rowIdx, tableLoop, rowLoop) {
                    var d = this.data();
                    d[6] = '<button type="button" class="btn btn-danger" style="padding:0px 5px">ยกเลิก</button>';
                    d[7] = ''
                    this.data(d)
                })
                var d = {
                    "invoiceId": data[0],
                    "invoiceDate": returnDate(data[1], 2),
                    "netPrice": returnNumber(data[3], 3),
                    "vatPrice": returnNumber(data[4], 3),
                    "grossPrice": returnNumber(data[5], 3),
                }
                self.showDataBillingNote.aC_BillingNote_DocLines[self.spanNumberBillingNote] = d
                self.spanNumberBillingNote++;
                if (table1.rows()[0].length == self.spanNumberBillingNote) {
                    document.getElementById('buttonAll').innerHTML = 'ยกเลิกทั้งหมด';
                    document.getElementById('buttonAll').className = 'btn btn-danger';
                }
                $scope.$apply();
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(7) button.btn-danger', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                table1.rows(index).every(function (rowIdx, tableLoop, rowLoop) {
                    var d = this.data();
                    d[6] = '<button type="button" class="btn btn-primary" style="padding:0px 5px">เลือก</button>';
                    d[7] = '<button type="button" class="btn btn-warning" style="padding:0px 5px">Add Bill</button>';
                    this.data(d)
                })
                self.showDataBillingNote.aC_BillingNote_DocLines = self.showDataBillingNote.aC_BillingNote_DocLines.filter(function (obj) {
                    return obj.invoiceId !== data[0];
                });
                self.spanNumberBillingNote--;
                if (table1.rows()[0].length != self.spanNumberBillingNote) {
                    document.getElementById('buttonAll').innerHTML = 'เลือกทั้งหมด';
                    document.getElementById('buttonAll').className = 'btn btn-primary';
                }
                $scope.$apply();
            });

            $('#table1 thead').on('click', 'tr th:nth-of-type(7) button.btn-primary', function () {
                document.getElementById('buttonAll').innerHTML = 'ยกเลิกทั้งหมด';
                document.getElementById('buttonAll').className = 'btn btn-danger';
                self.showDataBillingNote.aC_BillingNote_DocLines = [];
                table1.rows().every(function (rowIdx, tableLoop, rowLoop) {
                    var d = this.data();
                    d[6] = '<button type="button" class="btn btn-danger" style="padding:0px 5px">ยกเลิก</button>';
                    d[7] = '';
                    var data = {
                        "invoiceId": d[0],
                        "invoiceDate": returnDate(d[1], 2),
                        "netPrice": returnNumber(d[3], 3),
                        "vatPrice": returnNumber(d[4], 3),
                        "grossPrice": returnNumber(d[5], 3),
                    }
                    self.showDataBillingNote.aC_BillingNote_DocLines[rowLoop] = data
                    this.data(d)
                })
                self.spanNumberBillingNote = self.showDataBillingNote.aC_BillingNote_DocLines.length;
                $scope.$apply();
            });

            $('#table1 thead').on('click', 'tr th:nth-of-type(7) button.btn-danger', function () {
                document.getElementById('buttonAll').innerHTML = 'เลือกทั้งหมด';
                document.getElementById('buttonAll').className = 'btn btn-primary';
                self.showDataBillingNote.aC_BillingNote_DocLines = [];
                table1.rows().every(function (rowIdx, tableLoop, rowLoop) {
                    var d = this.data();
                    d[6] = '<button type="button" class="btn btn-primary" style="padding:0px 5px">เลือก</button>';
                    d[7] = '<button type="button" class="btn btn-warning" style="padding:0px 5px">Add Bill</button>';
                    this.data(d)
                })
                self.spanNumberBillingNote = 0;
                $scope.$apply();
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(8) button.btn-warning', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                removeRowTable1 = index;

                self.showDataAddBill = [];
                self.showDataAddBill = {
                    "accountId": $('#selectCustomer').val(),
                    "docId": "",
                    "thaiBahtText": "-",
                    "aC_BillingNote_DocLines": [
                        {
                            "invoiceId": data[0],
                            "invoiceDate": returnDate(data[1], 2),
                            "netPrice": returnNumber(data[3], 3),
                            "vatPrice": returnNumber(data[4], 3),
                            "grossPrice": returnNumber(data[5], 3),
                        }
                    ]
                }
                setTimeout(function () { $scope.$apply(); }, 100);
                $('#modalPopUpAddBill').modal('show');
            });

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

            $('#inputFTDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputFDate').on('change', '', function () {
                table1.clear().draw();
                self.spanNumberBillingNote = 0;
                document.getElementById('buttonAll').innerHTML = 'เลือกทั้งหมด';
                document.getElementById('buttonAll').className = 'btn btn-primary';
                document.getElementById('buttonAll').disabled = true;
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

            $('#inputTDate').on('change', '', function () {
                table1.clear().draw();
                self.spanNumberBillingNote = 0;
                document.getElementById('buttonAll').innerHTML = 'เลือกทั้งหมด';
                document.getElementById('buttonAll').className = 'btn btn-primary';
                document.getElementById('buttonAll').disabled = true;
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#inputFTDate').on('change', '', function () {
                table1.clear().draw();
                self.spanNumberBillingNote = 0;
                document.getElementById('buttonAll').innerHTML = 'เลือกทั้งหมด';
                document.getElementById('buttonAll').className = 'btn btn-primary';
                document.getElementById('buttonAll').disabled = true;
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#selectCustomer').on('change', '', function () {
                table1.clear().draw();
                self.spanNumberBillingNote = 0;
                document.getElementById('buttonAll').innerHTML = 'เลือกทั้งหมด';
                document.getElementById('buttonAll').className = 'btn btn-primary';
                document.getElementById('buttonAll').disabled = true;
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#r1').on('change', '', function () {
                table1.clear().draw();
                self.spanNumberBillingNote = 0;
                document.getElementById('buttonAll').innerHTML = 'เลือกทั้งหมด';
                document.getElementById('buttonAll').className = 'btn btn-primary';
                document.getElementById('buttonAll').disabled = true;
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#r2').on('change', '', function () {
                table1.clear().draw();
                self.spanNumberBillingNote = 0;
                document.getElementById('buttonAll').innerHTML = 'เลือกทั้งหมด';
                document.getElementById('buttonAll').className = 'btn btn-primary';
                document.getElementById('buttonAll').disabled = true;
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#inputBillDate').on('change', '', function () {
                var n = returnNumber(self.showDataBillingNote.paymentTerms, 2);
                var dateBillDate = new Date(returnDate(document.getElementById('inputBillDate').value, 1));
                dateBillDate.setDate(dateBillDate.getDate() + n);

                $('#inputDueDate').daterangepicker({
                    autoApply: true,
                    singleDatePicker: true,
                    showDropdowns: true,
                    minDate: dateBillDate,
                    locale: {
                        format: 'DD/MM/YYYY'
                    }
                });
            });

            self.getCustomer();

        }]);