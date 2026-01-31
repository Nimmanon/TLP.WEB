//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var dataGetApi1 = [];
            var dataGetApi2 = [];
            var sendGetData1 = {
                'index': '',
            };
            var sendGetData2 = {
                'index': '',
            };
            var sendpostData1 = {
                'loginID': '',
                'pageMasterID': '',
                'active': '',
                'userID': '',
            };

            var table1 = $("#table1").DataTable({
                "columnDefs": [
                    { 'targets': [3], "visible": false },
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": -1,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            var table2 = $("#table2").DataTable({
                "columnDefs": [
                    { 'targets': [0], 'width': "15%", },
                    { 'targets': [1], 'width': "30%", },
                    { 'targets': [2], 'width': "30%", },
                    { 'targets': [3], 'width': "25%", },
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": -1,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            this.dataShow2 = null;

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
                    url: linkAPI() + '/apiTLP/Auth/UserLogin'
                }).then(function successCallback(response) {
                    dataGetApi1 = [];
                    dataGetApi1 = response.data;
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
                for (var i = 0; i < dataGetApi1.length; i++) {
                    var col = [];
                    col[0] = dataGetApi1[i].employeeID;
                    col[1] = dataGetApi1[i].username;
                    col[2] = self.returnDataTable1(dataGetApi1[i], i, 2);
                    col[3] = dataGetApi1[i].id;
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Auth/UserDetail?LoginID=' + sendGetData2.index,
                }).then(function successCallback(response) {
                    dataGetApi2 = [];
                    dataGetApi2 = response.data;
                    self.dataShow2 = dataGetApi2;
                    self.dataTable2();
                    $("#table2 tbody tr td [name='my-checkbox2']").bootstrapSwitch();
                    $("#switch1").bootstrapSwitch('disabled', false);
                    $("#switch1").bootstrapSwitch('state', self.dataShow2.user.activeUser);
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

            this.dataTable2 = function () {
                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < dataGetApi2.role.length; i++) {
                    var col = [];
                    col[0] = dataGetApi2.role[i].id;
                    col[1] = dataGetApi2.role[i].menuName;
                    col[2] = dataGetApi2.role[i].pageDescription;
                    col[3] = self.returnDataTable2(dataGetApi2.role[i], i, 3);
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw();
            }

            this.putDataApi1 = function () {
                var json = JSON.stringify(self.dataShow2.user);
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Auth/ChangeActive',
                    data: json,
                }).then(function successCallback(response) {
                    dataGetApi1[sendGetData1.index].activeUser = self.dataShow2.user.activeUser;
                    if (self.dataShow2.user.activeUser) {
                        $("[name='my-checkbox2']").bootstrapSwitch('disabled', false);
                    } else {
                        $("[name='my-checkbox2']").bootstrapSwitch('disabled', true);
                    }
                    table1.rows(sendGetData1.index).every(function (rowIdx, tableLoop, rowLoop) {
                        var d = this.data();
                        d[2] = self.returnDataTable1(dataGetApi1[sendGetData1.index], sendGetData1.index, 2);
                        this.data(d)
                    });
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

            this.postDataApi1 = function () {
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Auth/ChangeRole?LoginID=' + sendpostData1.loginID + '&PageMasterID=' + sendpostData1.pageMasterID + '&active=' + sendpostData1.active + '&UserID=' + sendpostData1.userID,
                }).then(function successCallback(response) {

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

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 2:
                        if (data.activeUser) {
                            r = '<span class="badge badge-success" style="font-size: 14px">สามารถใช้งานได้</span>';
                        } else {
                            r = '<span class="badge badge-danger" style="font-size: 14px">ไม่สามารถใช้งานได้</span>';
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 3:
                        if (data.roleActive) {
                            r = '<input type="checkbox" class="form-control" id="switch2-' + index+'" name="my-checkbox2" data-off-color="danger" data-on-color="success" checked>';
                        } else {
                            r = '<input type="checkbox" class="form-control" id="switch2-' + index +'" name="my-checkbox2" data-off-color="danger" data-on-color="success">';
                        }
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                sendGetData1.index = index;
                table1.$('tr.bg-info').removeClass('bg-info');
                $(this).closest('tr').addClass('bg-info');
                sendGetData2.index = data[3]
                sendpostData1.loginID = data[3];
                self.getDataApi2();
            });

            $('#table2 tbody').on('switchChange.bootstrapSwitch', 'input[name="my-checkbox2"]', function (event, state) {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                sendpostData1.pageMasterID = data[0];
                sendpostData1.active = document.getElementById("switch2-" + index).checked
                sendpostData1.userID = "3605"//jsonUserId;//_Layout
                self.postDataApi1();
            });

            $("#switch1").on('change.bootstrapSwitch', '', function (e) {
                self.dataShow2.user.activeUser = e.target.checked;
                self.putDataApi1();
            });

            $("[name='my-checkbox']").bootstrapSwitch();

            self.getDataApi1();
        }]);

