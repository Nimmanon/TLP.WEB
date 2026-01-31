//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var table1Id = '';
            var table2Id = '';
            var table1DocStatus = '';
            var table2Input = '';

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
                    })
                },
                "order": [
                    [3, "asc"],
                ],
                "columnDefs": [
                    { 'targets': [0, 1, 2], 'orderable': false, },
                    { "targets": [10], "visible": false }
                ],
                'buttons': [
                    {
                        'extend': 'excel',
                        'text': 'Excel',
                        'className': 'btn btn-primary float-left mr-1',
                        "title": 'Confirm Route Card',
                        "exportOptions": {
                            "columns": [3, 4, 5, 6, 7, 8, 9]
                        }
                    }, {
                        'text': 'Refresh',
                        'className': 'btn btn-info float-left',
                        'action': function (e, dt, node, config) {
                            self.getDataTable1()
                        }
                    },
                ],
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'ml-2 mr-2 mb-1 w-100'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table2 = $("#table2").DataTable({
                "createdRow": function (row, data, index) {
                    if (data[10] == true) {
                        $(row).css({ 'background-color': '#ff9797' })
                    }
                },
                'columnDefs': [
                    { 'targets': [7, 8], 'orderable': false, },
                    { "targets": [9, 10], "visible": false },
                ],
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            this.hidebtn = false;

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.optionStatus = {
                options: [
                    { value: 'false', text: 'False' },
                    { value: 'true', text: 'True' },
                ],
                select: { value: 'false', text: 'False' },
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
                    url: linkAPI() + '/apiTLP/RouteCard/RouteCardHeader_GetAll/' + self.optionStatus.select.value + v[0] + v[1],
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = self.returnDataTable1(response.data[i], i, 1);
                        col[2] = self.returnDataTable1(response.data[i], i, 2);
                        col[3] = response.data[i].production_LineAssembly;
                        col[4] = response.data[i].routeCard;
                        col[5] = response.data[i].total_ActiveLine;
                        col[6] = response.data[i].total_CancelLine;
                        col[7] = self.returnDataTable1(response.data[i], i, 7);
                        col[8] = response.data[i].createBy;
                        col[9] = returnDate(response.data[i].createDate, 4);
                        col[10] = JSON.stringify(response.data[i]);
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

            this.getDataTable2 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/RouteCard/RouteCardDetail_ByID/' + table1Id
                }).then(function (response) {
                    table2.clear().draw();
                    var dataTable2 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = response.data[i].confID;
                        col[1] = response.data[i].productID;
                        col[2] = response.data[i].productText;
                        col[3] = response.data[i].custID;
                        col[4] = response.data[i].identifiedStockID;
                        col[5] = returnNumber(response.data[i].confirmedQty, 0);
                        col[6] = returnNumber(response.data[i].sampleConfirmedQty, 0);
                        col[7] = self.returnDataTable2(response.data[i], i, 7);
                        col[8] = self.returnDataTable2(response.data[i], i, 8);
                        col[9] = response.data[i].id;
                        col[10] = self.returnDataTable2(response.data[i], i, 10);
                        dataTable2[i] = col;
                    }
                    table2.rows.add(dataTable2).draw();
                    if (table1DocStatus != 1) {
                        self.hidebtn = false;
                        table2.column(6).visible(false);
                        table2.column(7).visible(false);
                        table2.column(8).visible(false);
                    } else {
                        table2.column(6).visible(true);
                        table2.column(7).visible(true);
                        table2.column(8).visible(true);
                    }
                    $('#modalGetData').modal('show');
                    document.getElementById('modalGetDataLoading').style.display = 'none';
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
                    document.getElementById('modalGetDataLoading').style.display = 'none';
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.clickSendToWH = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/RouteCard/SendToWH/' + table1Id
                }).then(function (response) {
                    $('#modalGetData').modal('hide');
                    $('#modalSendToWH').modal('hide');
                    self.getDataTable1();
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

            this.clickCancelTable1 = function () {
                $('#modalQuestionCancelTable1').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/RouteCard/Cancel_RouteCard/' + table1Id
                }).then(function (response) {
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

            this.clickCancelTable2 = function () {
                $('#modalQuestionCancelTable2').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/RouteCard/Cancel_ConfirmLine/' + table2Id
                }).then(function (response) {
                    self.getDataTable1();
                    self.getDataTable2();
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

            this.putDataTable2 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/RouteCard/Split_SampleConfirmation/' + table2Id + '/' + table2Input,
                }).then(function (response) {
                    self.getDataTable2();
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
                    document.getElementById('modalGetDataLoading').style.display = 'none';
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<i class="fas fa-search" style="font-size:18px;cursor:Pointer;"></i>';
                        break;
                    case 1:
                        r = '<button class="btn btn-success" style="padding:0px 5px">Print</button>';
                        break;
                    case 2:
                        if (data.docStatus == 1) {
                            r = '<button class="btn btn-danger" style="padding:0px 5px;">Cancel</button>';
                        }
                        break;
                    case 7:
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

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 7:
                        r = '<div class="input-group">' +
                            '<div class="input-group-prepend">' +
                            '<button type="button" class="btn btn-primary" id="table2Button' + index + '"><i class="fas fa-calculator"></i></button>' +
                            '</div>' +
                            '<input type="text" class="form-control" id="table2Input' + index + '" disabled onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || event.charCode == 45">' +
                            '</div>';
                        break;
                    case 8:
                        if (data.cancel == false && table1DocStatus == 1) {
                            r = '<button class="btn btn-danger" style="padding: 0px 5px;">Cancel</button>';
                        }
                        break;
                    case 10:
                        r = data.cancel;
                        if (data.cancel == false) {
                            self.hidebtn = true;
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

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = JSON.parse(table1.row(index).data()[10]);
                table1Id = data.id;
                table1DocStatus = data.docStatus;
                self.getDataTable2();
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = JSON.parse(table1.row(index).data()[10]);
                var n = Base64.encode((data.id + '|' + data.routeCard + '|' + returnDate(data.createDate, 0)).toString());
                window.open('/viewsReport/R_PN_PD_RouteCardDetail.html?' + n, '_blank');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(3) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = JSON.parse(table1.row(index).data()[10]);
                table1Id = data.id;
                $('#modalQuestionCancelTable1').modal('show');
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(8) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var temp = table2.row(index).data();
                document.getElementById('table2Input' + index).disabled = false;
                document.getElementById('table2Input' + index).focus();
                this.classList.add('disabled');
            });

            $('#table2 tbody').on('keydown', 'tr td:nth-of-type(8) input', function (e) {
                var index = table2.row($(this).parents('tr')).index();
                var temp = table2.row(index).data();
                if (e.keyCode == 13) {
                    table2Id = parseInt(temp[9]);
                    table2Input = parseInt(document.getElementById('table2Input' + index).value);
                    document.getElementById('table2Input' + index).value = '';
                    document.getElementById('table2Input' + index).disabled = true;
                    document.getElementById('table2Button' + index).classList.remove('disabled');
                    document.getElementById('modalGetDataLoading').style.display = 'flex';
                    self.putDataTable2();
                }
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(9) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var temp = table2.row(index).data();
                table2Id = parseInt(temp[9])
                $('#modalQuestionCancelTable2').modal('show');
            });

            self.getDataTable1();
        }]);