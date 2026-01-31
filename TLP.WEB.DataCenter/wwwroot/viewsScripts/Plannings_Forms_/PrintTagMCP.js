//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window', "$timeout",
        function ($http, $scope, $window, $timeout) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }

            var user = "";

            var dataTabRemainMcp = {
                user: null,
                line: null,
                shopName: null,
                seq: null,
                productId: null,
                productName: null,
                productDetail: null,
                qty: 0,
                po: null,
            };

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.dataTagPrint = {
                id: [],
                user: null,
            };

            this.viewwarning = "";
            this.pendingTasks = 0;
            this.todayTasks = 0;
            this.nextTasks = 0;

            var login = document.getElementsByName("login");

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([2, 3, 4, 5, 6, 7, 8, 11, 12, 13, 14, 15, 16, 17,18], i);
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
                        "title": 'Print Tag Mcp',
                        "exportOptions": {
                            "columns": [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,18]
                        }
                    },
                    {
                        'text': 'Refresh',
                        'className': 'btn btn-primary mt-1 mb-1',
                        'action': function (e, dt, node, config) {
                            if (user != "") {
                                document.getElementById("divLoading").style.display = "block";
                                self.getDataApi2();
                            }
                        }
                    },
                    {
                        'text': 'Print All',
                        'className': 'btn btn-primary mt-1 mb-1',
                        'action': function (e, dt, node, config) {
                            if (self.dataTagPrint.id.length != 0) {
                                $scope.$apply();
                                $('#modalTablePrint').modal('show');
                            }
                        }
                    },
                    {
                        'text': 'Tag เศษ',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoadingTableScrap").style.display = "none";
                            var scrap = document.getElementsByName("inputScrap")
                            scrap[0].value = "";
                            scrap[1].value = "";
                            scrap[2].value = "";
                            scrap[3].value = "";
                            scrap[4].value = "";
                            scrap[5].value = "";
                            scrap[6].value = "";
                            scrap[3].disabled = true;
                            scrap[4].disabled = true;
                            scrap[5].disabled = true;
                            scrap[6].disabled = true;
                            $('#modalTagScrap').modal({
                                backdrop: 'static',
                                keyboard: false,
                            });
                        }
                    },
                ],
                columns: [
                    {
                        data: null,
                        render: function (data, type, row) {
                            return self.returnDataTable1(row, 0);
                        },
                    },
                    {
                        data: null,
                        render: function (data, type, row) {
                            return self.returnDataTable1(row, 1);
                        },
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
                    { data: 'po' },
                    { data: 'poItem' },
                    { data: 'doItem' },
                    { data: 'userInput' },
                    {
                        data: 'deliveryDate',
                        render: function (data) {
                            return moment(data).format("DD/MM/YYYY");
                        }
                    },
                    { data: 'deliveryTimeText' },
                    {
                        data: null,
                        render: function (data, type, row) {
                            if (!data.deliveryDateTrue) return '';
                            var today = moment().startOf('day');
                            var delivery = moment(data.deliveryDateTrue).startOf('day');
                            var diffDays = delivery.diff(today, 'days');

                            if (diffDays > 0)
                                return '<span class="badge bg-warning">' + diffDays + ' วันถัดไป</span>';
                            else if (diffDays < 0)
                                return '<span class="badge bg-danger">ผ่านมาแล้ว ' + Math.abs(diffDays) + 'วัน</span>';
                            else
                                return '<span class="badge bg-success">วันนี้</span>';
                        },
                    },
                    {
                        data: 'deliveryDateTrue',
                        render: function (data) {
                            return moment(data).format("DD/MM/YYYY");
                        },
                        visible: false
                    },
                ],
                createdRow: function (row, data, index) {
                    $('td:eq(7), td:eq(8)', row).css({
                        'text-align': 'left',
                        'padding-left': '4px'
                    });

                    $('td:eq(9), td:eq(10)', row).css({
                        'text-align': 'right',
                        'padding-right': '4px'
                    });
                },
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
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Get_PackingTagMCP_User?user=' + login[0].value
                }).then(function successCallback(response) {
                    for (var i = 0; i < login.length; i++) {
                        login[i].disabled = !login[i].disabled;
                    }

                    user = login[0].value

                    self.getDataApi2();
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
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Get_PrintTagMCP_ShowData'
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

            this.getDataApi3 = function () {
                var scrap = document.getElementsByName("inputScrap")
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Get_PrintTagMCP_PoNewTagRemain?po=' + scrap[0].value
                }).then(function successCallback(response) {
                    document.getElementById("divLoadingTableScrap").style.display = "none";
                    var scrap = document.getElementsByName("inputScrap")
                    scrap[1].value = response.data.productText;
                    scrap[2].value = response.data.productDetail;
                    scrap[3].disabled = false;
                    scrap[4].disabled = false;
                    scrap[5].disabled = false;
                    scrap[6].disabled = false;

                    dataTabRemainMcp.user = user;
                    dataTabRemainMcp.productId = response.data.productID;
                    dataTabRemainMcp.productName = response.data.productText;
                    dataTabRemainMcp.productDetail = response.data.productDetail;
                    dataTabRemainMcp.po = scrap[0].value;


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
                    document.getElementById("divLoadingTableScrap").style.display = "none";
                    var scrap = document.getElementsByName("inputScrap")
                    scrap[1].value = "";
                    scrap[2].value = "";
                    scrap[3].value = "";
                    scrap[4].value = "";
                    scrap[5].value = "";
                    scrap[6].value = "";
                    scrap[3].disabled = true;
                    scrap[4].disabled = true;
                    scrap[5].disabled = true;
                    scrap[6].disabled = true;
                });
            }

            this.postDataApi1 = function () {
                var data = JSON.stringify(self.dataTagPrint);
                $('#modalTablePrint').modal('hide');
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Post_PrintTagMCP_NewTagMcp'
                }).then(function successCallback(response) {
                    self.dataTable1(response.data.data);

                    self.dataTagPrint = {
                        id: [],
                        user: user,
                    };

                    var objData = {
                        id: response.data.runNumber,
                        status: true
                    }

                    var jsonText = JSON.stringify(objData)
                    var base64 = Base64.encode(jsonText);

                    window.open('/viewsReport/R_PlanningsRePrintMCP.html?' + base64, '_blank');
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

            this.postDataApi2 = function () {
                var data = JSON.stringify(dataTabRemainMcp);
                $('#modalTagScrap').modal('hide');
                $('#modalTagScrapConfirm').modal('hide');
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Post_PrintTagMCP_NewTagRemainMcp'
                }).then(function successCallback(response) {

                    dataTabRemainMcp = {
                        user: user,
                        line: null,
                        shopName: null,
                        seq: null,
                        productId: null,
                        productName: null,
                        productDetail: null,
                        qty: 0,
                        po: null,
                    };

                    var objData = {
                        id: response.data,
                        status: true
                    }

                    var jsonText = JSON.stringify(objData)
                    var base64 = Base64.encode(jsonText);

                    window.open('/viewsReport/R_PlanningsRePrintMCP.html?' + base64, '_blank');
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

            this.keyPressUser = function (event) {
                if (event.which === 13 && event.target.value != "") {
                    self.clickGetDataApi1();
                }
            };

            this.clickGetDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi1();
            }

            this.clickPostDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.postDataApi1();
            }

            this.blurPo = function () {
                var scrap = document.getElementsByName("inputScrap")
                if (scrap[0].value != "") {
                    document.getElementById("divLoadingTableScrap").style.display = "flex";
                    self.getDataApi3();
                } else {
                    scrap[1].value = "";
                    scrap[2].value = "";
                    scrap[3].value = "";
                    scrap[4].value = "";
                    scrap[5].value = "";
                    scrap[6].value = "";
                    scrap[3].disabled = true;
                    scrap[4].disabled = true;
                    scrap[5].disabled = true;
                    scrap[6].disabled = true;
                }
            };

            this.clickShowModalTagScrapConfirm = function () {
                var scrap = document.getElementsByName("inputScrap")
                var vw = "";

                if (scrap[6].value == "") {
                    vw = "กรุณาระบุ Seq";
                }

                if (scrap[5].value == "") {
                    vw = "กรุณาระบุ SHop Name";
                }

                if (scrap[4].value == "") {
                    vw = "กรุณาระบุ Line";
                }

                if (scrap[3].value == "") {
                    vw = "กรุณาระบุจำนวน";
                }

                if (scrap[2].value == "") {
                    vw = "ไม่พบ Product Detail";
                }

                if (scrap[1].value == "") {
                    vw = "ไม่พบ Product Name";
                }

                if (scrap[0].value == "") {
                    vw = "กรุณาระบุ PO";
                }

                if (vw == "") {
                    dataTabRemainMcp.line = scrap[4].value;
                    dataTabRemainMcp.shopName = scrap[5].value;
                    dataTabRemainMcp.seq = scrap[6].value;
                    dataTabRemainMcp.qty = scrap[3].value;
                    document.getElementById("divLoadingTableScrap").style.display = "flex";
                    $('#modalTagScrapConfirm').modal('show');
                } else {
                    $timeout(function () {
                        self.viewwarning = vw;
                    });
                    $('#modalTagScrapWarning').modal('show');
                }
            }

            this.dataTable1 = function (data) {
                table1.clear();
                table1.rows.add(data);
                table1.draw();

                var today = moment().startOf('day');
                self.pendingTasks = 0;
                self.todayTasks = 0;
                self.nextTasks = 0;

                data.forEach(function (item) {
                    if (!item.deliveryDateTrue) return;

                    var delivery = moment(item.deliveryDateTrue).startOf('day');
                    var diffDays = delivery.diff(today, 'days');

                    if (diffDays < 0) {
                        self.pendingTasks++; // งานที่ค้าง
                    } else if (diffDays === 0) {
                        self.todayTasks++; // งานวันนี้
                    } else {
                        self.nextTasks++; // งานถัดไป
                    }
                });
            }

            this.returnDataTable1 = function (data, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<div style="display: flex;align-items: center;justify-content: center;"><input type="checkbox" name="nameInputTable1"></div>';
                        break;
                    case 1:
                        r = '<button class="btn btn-primary" style="padding:0px 5px">Print</button>';
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) div input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.dataTagPrint.user = user;

                if (this.checked) {
                    if (self.dataTagPrint.id.indexOf(data.id) === -1) {
                        self.dataTagPrint.id.push(data.id);
                    }
                } else {
                    var idx = self.dataTagPrint.id.indexOf(data.id);
                    if (idx !== -1) {
                        self.dataTagPrint.id.splice(idx, 1);
                    }
                }
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button', function () { //2 >> 1
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.dataTagPrint.id = [];
                self.dataTagPrint = {
                    id: [data.id],
                    user: user,
                };
                $scope.$apply();
                $('#modalTablePrint').modal('show');
            });

            $('#modalTagScrapConfirm').on('hidden.bs.modal', function () {
                document.getElementById("divLoadingTableScrap").style.display = "none";
            });

            $('#modalTablePrint').on('hidden.bs.modal', function () {
                self.dataTagPrint.id = [];
            });

            document.getElementById("divLoading").style.display = "none";

        }]);

