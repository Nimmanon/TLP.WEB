// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }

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
                "columnDefs": [
                    { "targets": [11], "visible": false },
                    { "targets": [0], "width": "4%", },
                    { "targets": [1], "width": "7%", },
                    { "targets": [2], "width": "6%", },
                    { "targets": [3], "width": "19%", },
                    { "targets": [4], "width": "10%", },
                    { "targets": [5], "width": "20%", },
                    { "targets": [6], "width": "9%", },
                    { "targets": [7], "width": "5%", },
                    { "targets": [8], "width": "6%", },
                    { "targets": [9], "width": "6%", },
                    { "targets": [10], "width": "8%", },
                    { "targets": [0], "orderable": false },
                ],
                "order": [
                    [1, "asc"],
                ],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Inbound Data By Date',
                        "exportOptions": {
                            "columns": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
                        }
                    },
                ],
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'btn btnLeft'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataType = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetProductCategory/RM'
                }).then(function (response) {
                    var optionType = $('#selectType').select2({ 'width': '350px' });
                    var d = [];
                    d[0] = {
                        'val': '',
                        'text': '----- กรุณาเลือกกลุ่มวัตถุดิบ -----'
                    }
                    for (var i = 0; i < response.data.length; i++) {
                        d[i + 1] = {
                            'val': response.data[i].categoryId,
                            'text': response.data[i].categoryName,
                        }
                    }
                    var i = 0;
                    $.each(d, function () {
                        optionType.append($("<option />").val(d[i].val).text(d[i].text));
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

            this.getDataItemID = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetProductData/' + $('#selectType').val()
                }).then(function (response) {
                    var optionItemId = $('#selectItemId').select2({ 'width': '350px' });
                    var d = [];
                    d[0] = {
                        'val': '',
                        'text': '----- กรุณาเลือก Item ID -----'
                    }
                    for (var i = 0; i < response.data.length; i++) {
                        d[i + 1] = {
                            'val': response.data[i].productId,
                            'text': response.data[i].productId + " | " + response.data[i].productName,
                        }
                    }
                    var i = 0;
                    $.each(d, function () {
                        optionItemId.append($("<option />").val(d[i].val).text(d[i].text));
                        i++;
                    });
                    document.getElementById('selectItemId').disabled = false;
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

            this.clickGetDataTable1 = function () {
                self.getDataTable1();
            }

            this.getDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var dataUrl = '';
                if (document.getElementById('inputDateRadio1').checked == true) {
                    var fDate = document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                    var tDate = document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                    dataUrl = linkAPI() + '/apiTLP/InspecActualData/GetInspec_ActualByDocTypeByDate/1/' + fDate + '/' + tDate
                } else if (document.getElementById('inputDateRadio2').checked == true) {
                    dataUrl = linkAPI() + '/apiTLP/InspecActualData/GetInspec_ActualByDocTypeByItemId/1/' + $('#selectItemId').val();
                }
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: dataUrl,
                }).then(function (response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    if (response.data != null && response.data != 0) {
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = self.returnDataTable1(response.data[i], i, 0);
                            col[1] = response.data[i].qA_InspecSapIdReff;
                            col[2] = response.data[i].supplierId;
                            col[3] = response.data[i].supplierName;
                            col[4] = response.data[i].itemId;
                            col[5] = response.data[i].itemName;
                            col[6] = response.data[i].identifiStockId;
                            col[7] = returnNumber(response.data[i].quantity, 7);
                            col[8] = returnNumber(response.data[i].aqlQuantity, 7);
                            col[9] = response.data[i].itemType;
                            col[10] = returnDate(response.data[i].inspecDate, 0);
                            col[11] = response.data[i].id,
                                dataTable1[i] = col;

                        }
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
                    case 0:
                        r = '<button type="button" class="btn btn-primary" style="padding: 0px 5px">Print</button>';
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

            $('#selectType').on('change', '', function () {
                if ($('#selectType').val() != '') {
                    self.getDataItemID();
                } else {
                    $("#selectItemId").empty();
                }
            });

            $('#selectItemId').on('change', '', function () {
                if ($('#selectItemId').val() != '') {
                    document.getElementById('buttonSearch2').disabled = false;
                } else {
                    document.getElementById('buttonSearch2').disabled = true;
                }
            });

            $('#inputDateRadio1').on('change', '', function () {
                document.getElementById('inputFDate').disabled = false;
                document.getElementById('inputTDate').disabled = false;
                document.getElementById('buttonSearch1').disabled = false;

                document.getElementById('selectType').disabled = true;
                document.getElementById('selectItemId').disabled = true;
                document.getElementById('buttonSearch2').disabled = true;
                $("#selectType").empty();
                $("#selectItemId").empty();
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#inputDateRadio2').on('change', '', function () {
                document.getElementById('inputFDate').disabled = true;
                document.getElementById('inputTDate').disabled = true;
                document.getElementById('buttonSearch1').disabled = true;

                document.getElementById('selectType').disabled = false;
                document.getElementById('selectItemId').disabled = true;
                document.getElementById('buttonSearch2').disabled = true;
                self.getDataType();
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var n = Base64.encode(data[11].toString());
                window.open('/viewsReport/R_Inspecion_Incoming_Actual.html?' + n, '_blank');
            });

            document.getElementById("divLoading").style.display = "none";

        }]);
