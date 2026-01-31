//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window', "$timeout",
        function ($http, $scope, $window, $timeout) {
            var self = this;

            var user = "";
            var dataCheckTag = {
                plateno: null,
                idarea:[],
                user: null,
            };

            var login = document.getElementsByName("login");
            var inputplateno = document.getElementsByName("inputplateno");
            var btnwork = document.getElementsByName("btnwork");

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([1,2], i);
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
                        "title": 'Check Delivery MCP',
                        "exportOptions": {
                            "columns": [1,2,3]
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
                    { data: 'name' },
                    { data: 'create_ByUser' },
                    {
                        data: 'update_ByDate',
                        render: function (data) {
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

                    return self.getDataApi2();

                }).then(function () {

                    self.startFormPlateNo();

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

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Get_CheckPlateNoMCP_ShowData'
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

            this.postDataApi1 = function () {
                var data = JSON.stringify(dataCheckTag);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Post_CheckPlateNoMCP_EndPlateNo'
                }).then(function successCallback(response) {
                    self.startFormPlateNo();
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

            this.keyPressPlateNo = function (event) {
                if (event.which === 13 && inputplateno[0].value != "") {
                    self.clickStartWork();
                }
            };

            this.clickStartWork = function () {
                if (inputplateno[0].value != "") {
                    inputplateno[0].disabled = true;
                    dataCheckTag.plateno = inputplateno[0].value
                    dataCheckTag.user = user
                    self.endFormPlateNo();
                    table1.rows().invalidate().draw(false);
                }
            }

            this.clickPostDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.postDataApi1();
            }

            this.startFormPlateNo = function () {
                inputplateno[0].disabled = false;
                inputplateno[0].select();
                btnwork[0].hidden = false;
                btnwork[1].hidden = true;
                document.getElementById("btnend").disabled = true;
                dataCheckTag = {
                    plateno: null,
                    idarea: [],
                    user: null,
                };
            }

            this.endFormPlateNo = function () {
                inputplateno[0].disabled = true;
                btnwork[0].hidden = true;
                btnwork[1].hidden = false;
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
                        if (dataCheckTag.plateno != null) {
                            r = '<div style="display: flex;align-items: center;justify-content: center;"><input type="checkbox"></div>';
                        }
                        break;
                    case 1:
                        r = '<button class="btn btn-danger" style="padding:0px 5px">Cancel</button>';
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) div input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();

                if (this.checked) {
                    if (dataCheckTag.idarea.indexOf(data.id) === -1) {
                        dataCheckTag.idarea.push(data.id);
                    }
                } else {
                    var idx = dataCheckTag.idarea.indexOf(data.id);
                    if (idx !== -1) {
                        dataCheckTag.idarea.splice(idx, 1);
                    }
                }

                if (dataCheckTag.idarea.length != 0) {
                    document.getElementById("btnend").disabled = false;
                } else {
                    document.getElementById("btnend").disabled = true;
                }
            });

            document.getElementById("divLoading").style.display = "none";

        }]);

