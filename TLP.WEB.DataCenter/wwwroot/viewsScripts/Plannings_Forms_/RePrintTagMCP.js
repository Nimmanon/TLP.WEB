//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var user = "";
            var dataApi = null;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            var jsondata = null;
            var login = document.getElementsByName("login");
            var inputsearch1 = document.getElementsByName("InputSearch1");
            var inputsearch2 = document.getElementsByName("InputSearch2");
            var inputsearch3 = document.getElementsByName("InputSearch3");

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([1, 2, 3, 4, 5, 6, 7, 11, 12, 13, 14, 15, 16, 17, 18, 21, 23,24], i);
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
                buttons: [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary mt-1 mb-1',
                        "title": 'Re Print Tag MCP',
                        "exportOptions": {
                            "columns": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26,27]
                        }
                    }, {
                        "extend": 'excel',
                        "text": 'Excel Invoice',
                        "className": 'btn btn-primary mt-1 mb-1',
                        "title": 'Re Print Tag MCP',
                        "exportOptions": {
                            "columns": [1, 2, 4, 5, 6, 7, 8, 9, 14, 15, 16, 3]
                        }
                    },
                ],
                columns: [
                    {
                        data: null,
                        render: function (data, row) {
                            if (data.status == 1 || user === "") return "";
                            return self.returnDataTable1(row, 0);
                        }
                    },
                    { data: 'productionOrderIDMCP' },
                    { data: 'line' },
                    { data: 'factory' },
                    { data: 'shopName' },
                    { data: 'seq' },
                    { data: 'productName' },
                    { data: 'productDetail' },
                    { data: 'labelQty' },
                    { data: 'labelSubIndex' },
                    { data: 'stdPack' },
                    { data: 'productionOrderIDTLP' },
                    { data: 'po' },
                    { data: 'poItem' },
                    { data: 'doItem' },
                    {
                        data: 'deliveryDate',
                        render: function (data) {
                            return moment(data).format("DD/MM/YYYY");
                        }
                    },
                    { data: 'deliveryTimeText' },
                    { data: 'statusName' },
                    { data: 'printUser' },
                    {
                        data: 'printDate',
                        render: function (data) {
                            if (!data) return "";
                            return moment(data).format("DD/MM/YYYY HH:mm:ss");
                        }
                    },
                    { data: 'rePrint' },
                    { data: 'checkUser' },
                    {
                        data: 'checkDate',
                        render: function (data) {
                            if (!data) return "";
                            return moment(data).format("DD/MM/YYYY HH:mm:ss");
                        }
                    },
                    { data: 'areaName', },
                    { data: 'plateNo', },
                    {
                        data: 'plateDate',
                        render: function (data) {
                            if (!data) return "";
                            return moment(data).format("DD/MM/YYYY HH:mm:ss");
                        }
                    },
                    {
                        data: 'createUser',
                        visible: false
                    },
                    {
                        data: 'createDate',
                        visible: false,
                        render: function (data) {
                            if (!data) return "";
                            return moment(data).format("DD/MM/YYYY HH:mm:ss");
                        }
                    },
                ],
                ordering: false,
                orderCellsTop: true,
                pageLength: 25,
                autoWidth: false,
                dom: "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                columns: [
                    {
                        data: null,
                        render: function (data, row) {
                            if (data.status == 7) return "";
                            return self.returnDataTable2(row, 0);
                        }
                    },
                    { data: 'plateNo' },
                    {
                        data: null,
                        render: function (data, row) {
                            return data.datalist.length;
                        }
                    },
                    { data: 'name' },
                    {
                        data: 'start_ByDate',
                        render: function (data) {
                            if (!data) return "";
                            return moment(data).format("DD/MM/YYYY HH:mm:ss");
                        }
                    },
                    {
                        data: 'end_ByDate',
                        render: function (data) {
                            if (!data) return "";
                            return moment(data).format("DD/MM/YYYY HH:mm:ss");
                        }
                    }
                ],
                ordering: false,
                orderCellsTop: true,
                paging: false, 
                autoWidth: false,
                dom: "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Get_PackingTagMCP_User?user=' + login[0].value
                }).then(function successCallback(response) {
                    for (var i = 0; i < login.length; i++) {
                        login[i].disabled = !login[i].disabled;
                    }

                    user = login[0].value
                    if (dataApi != null) {
                        self.dataTable1(dataApi);
                    }

                    document.getElementById("divLoading").style.display = "none";
                }).catch(function (response) {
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

            this.postDataApi1 = function () {
                var data = JSON.stringify(jsondata);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Post_RePrintTagMcp_Date'
                }).then(function successCallback(response) {
                    dataApi = response.data;
                    self.dataTable1(dataApi);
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

            this.postDataApi2 = function () {
                var data = JSON.stringify(jsondata);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Post_RePrintTagMcp_QrCode'
                }).then(function successCallback(response) {
                    inputsearch2[0].disabled = false;
                    inputsearch2[0].select();
                    dataApi = response.data;
                    self.dataTable1(dataApi);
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

            this.postDataApi3 = function () {
                var data = JSON.stringify(jsondata);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Post_RePrintTagMcp_PlateNo'
                }).then(function successCallback(response) {
                    $('#modalPlateNo').modal('show');
                    self.dataTable2(response.data);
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

            this.clickRadio = function (data) {

                switch (data) {
                    case 1:
                        for (let i = 0; i < inputsearch1.length; i++) {
                            inputsearch1[i].disabled = false
                        }
                        for (let i = 0; i < inputsearch2.length; i++) {
                            inputsearch2[i].disabled = true
                        }
                        for (let i = 0; i < inputsearch3.length; i++) {
                            inputsearch3[i].disabled = true
                        }
                        break;
                    case 2:
                        for (let i = 0; i < inputsearch1.length; i++) {
                            inputsearch1[i].disabled = true
                        }
                        for (let i = 0; i < inputsearch2.length; i++) {
                            inputsearch2[i].disabled = false
                        }
                        for (let i = 0; i < inputsearch3.length; i++) {
                            inputsearch3[i].disabled = true
                        }
                        break;
                    case 3:
                        for (let i = 0; i < inputsearch1.length; i++) {
                            inputsearch1[i].disabled = true
                        }
                        for (let i = 0; i < inputsearch2.length; i++) {
                            inputsearch2[i].disabled = true
                        }
                        for (let i = 0; i < inputsearch3.length; i++) {
                            if (i == 1) continue;
                            inputsearch3[i].disabled = false
                        }
                        break;
                }

                inputsearch2[0].value = "";
                inputsearch3[1].value = "";
            }

            this.keyPressTag = function (event) {
                if (event.which === 13 && event.target.value != "") {
                    self.clickPostDataApi2();
                }
            };

            this.clickPostDataApi1 = function () {
                jsondata = {
                    fdate: inputsearch1[0].value,
                    tdate: inputsearch1[1].value,
                }

                document.getElementById("divLoading").style.display = "block";
                self.postDataApi1();
            }

            this.clickPostDataApi2 = function () {
                if (inputsearch2[0].value != "") {
                    inputsearch2[0].disabled = true;
                    document.getElementById("divLoading").style.display = "block";
                    const dataSplit1 = inputsearch2[0].value.split("|");

                    const validLengths = [7, 10, 11];
                    if (!validLengths.includes(dataSplit1.length)) {
                        document.getElementById("divLoading").style.display = "none";
                        inputsearch2[0].disabled = false;
                        inputsearch2[0].select();
                        return;
                    }

                    const dataSplit2 = dataSplit1[6].split("_");
                    if (dataSplit2.length !== 3) {
                        document.getElementById("divLoading").style.display = "none";
                        inputsearch2[0].disabled = false;
                        inputsearch2[0].select();
                        return;
                    }

                    jsondata = {
                        id: dataSplit2[1],
                        index: dataSplit2[2],
                    }

                    self.postDataApi2();
                }
            }

            this.clickPostDataApi3 = function () {
                jsondata = {
                    fdate: inputsearch3[0].value,
                }

                document.getElementById("divLoading").style.display = "block";
                self.postDataApi3();
            }

            this.keyPressUser = function (event) {
                if (event.which === 13 && login[0].value != "") {
                    self.clickGetDataApi1();
                }
            };

            this.clickGetDataApi1 = function () {
                if (login[0].value != "") {
                    document.getElementById("divLoading").style.display = "block";
                    login[0].blur();
                    self.getDataApi1();
                }
            }

            this.dataTable1 = function (data) {
                table1.clear();
                table1.rows.add(data);
                table1.draw();
            }

            this.dataTable2 = function (data) {
                table2.clear();
                table2.rows.add(data);
                table2.draw();
            }

            this.returnDataTable1 = function (data, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = r = '<button class="btn btn-primary" style="padding:0px 5px">Print</button>';
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = r = '<button class="btn btn-primary" style="padding:0px 5px">แสดงรายการ</button>';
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

            $('#inputFDate2').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputFDate2').on('change', '', function () {
                inputsearch3[1].value = "";
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var row = table1.row($(this).parents('tr'));
                var data = row.data();

                data.rePrint = (data.rePrint || 0) + 1;

                row.data(data).invalidate().draw(false);

                var jsondata = {
                    id: data.id + "|" + data.labelSubIndex + "|" + user + "|" + data.rePrint,
                    status: false
                };

                var jsonText = JSON.stringify(jsondata)
                var base64 = Base64.encode(jsonText);

                window.open('/viewsReport/R_PlanningsRePrintMCP.html?' + base64, '_blank');
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                self.dataTable1(data.datalist);
                inputsearch3[1].value = data.plateNo;
                $('#modalPlateNo').modal('hide');
            });

            document.getElementById("divLoading").style.display = "none";
        }]);

