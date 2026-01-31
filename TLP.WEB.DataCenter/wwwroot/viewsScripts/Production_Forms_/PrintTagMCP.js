//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;

            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }

            var user = "";
            var idtable1 = [];
            var idtable2 = [];
            var typetable = false;
            var listidtag = {};

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            var login = document.getElementsByName("login");

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([2,3,4,5,6,7,8,11,12], i);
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
                        text: 'Pring All',
                        className: 'btn btn-primary mt-1 mb-1',
                        enabled: false,
                        'action': function (e, dt, node, config) {
                            typetable = true;
                            $('#modalPrintTag').modal('show');
                        }
                    }
                ],
                columns: [
                    {
                        data: null,
                        render: function (data, type, row) {
                            return self.returnDataTable1(row, 0);
                        }
                    },
                    {
                        data: null,
                        render: function (data, type, row) {
                            return self.returnDataTable1(row, 1);
                        }
                    },
                    { data: 'productionOrderIDMCP' },
                    { data: 'line' },
                    { data: 'shopName' },
                    { data: 'seq' },
                    { data: 'productID' },
                    { data: 'productName' },
                    { data: 'productDetail' },
                    { data: 'labelQty' },
                    { data: 'stdPack' },
                    { data: 'productionOrderIDTLP' },
                    { data: 'statusName' }
                ],
                ordering: false,
                orderCellsTop: true,
                pageLength: 25,
                autoWidth: false,
                dom: "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PDPackingTagMCP/Get_PrintTagMCP_DataDetail'
                }).then(function successCallback(response) {
                    self.dataTable1(response.data);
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

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PDPackingTagMCP/Get_RePackingTagMCP_User?user=' + login[0].value
                }).then(function successCallback(response) {
                    for (var i = 0; i < login.length; i++) {
                        login[i].disabled = true;
                    }
                    user = login[0].value
                    table1.rows().invalidate().draw(false);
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

            this.postDataApi1 = function () {
                var data = JSON.stringify(listidtag);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PDPackingTagMCP/Post_PrintTagMCP_PrintTag',
                    data: data,
                }).then(function successCallback(response) {
                    idtable1 = [];
                    idtable2 = [];
                    var objData = {
                        id: response.data,
                        status: true
                    }

                    var jsonText = JSON.stringify(objData)
                    var base64 = Base64.encode(jsonText);

                    window.open('/viewsReport/R_ProductionTagMCP.html?' + base64, '_blank');

                    return self.getDataApi1();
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

            this.keyPressUser = function (event) {
                if (event.which === 13) {
                    self.clickGetDataApi2();
                }
            };

            this.clickGetDataApi2 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi2();
            }

            this.clickModalPrintTag = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalPrintTag').modal('hide');
                listidtag = {};
                if (typetable) {
                    listidtag = {
                        id: idtable1,
                        user: user,
                    };
                } else {
                    listidtag = {
                        id: idtable2,
                        user: user,
                    };
                }
                self.postDataApi1();
            }

            this.dataTable1 = function (data) {
                table1.clear();
                table1.rows.add(data);
                table1.draw();
            }

            this.returnDataTable1 = function (data, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (user != "") {
                            r = '<div style="display: flex;align-items: center;justify-content: center;"><input type="checkbox"></div>';
                        }
                        break;
                    case 1:
                        if (user != "") {
                            r = '<button class="btn btn-primary" style="padding:0px 5px">Print</button>';
                        }
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) div input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();

                if (this.checked) {
                    if (idtable1.indexOf(data.id) === -1) {
                        idtable1.push(data.id);
                    }
                } else {
                    var idx = idtable1.indexOf(data.id);
                    if (idx !== -1) {
                        idtable1.splice(idx, 1);
                    }
                }

                if (idtable1.length == 0) {
                    table1.button(0).enable(false);
                } else {
                    table1.button(0).enable();
                }

                console.log(idtable1);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                typetable = false;
                idtable2 = [data.id]

                $('#modalPrintTag').modal('show');

            });

            self.getDataApi1();

        }]);