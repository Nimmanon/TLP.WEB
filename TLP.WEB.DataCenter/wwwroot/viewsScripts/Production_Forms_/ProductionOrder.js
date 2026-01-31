// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;
            var dataAll1 = null;
            var dataAll2 = null;
            var dataTaskID = null;

            var dataPost = {
                "data_RecieveLog": {},
                "data_ChangeLog": {}
            };

            var table1 = $("#table1").DataTable({
                "createdRow": function (row, data, index) {
                    if (data[6] != '') {
                        $('td',row).eq(6).css({ 'color': 'red' })
                        $('td',row).eq(6).css({ 'font-weight': 'bold' })
                    }
                },
                "ordering": false,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.dataShow1 = {
                'productionOrderStatus': null,
                'productionOrderID': null,
                'productID': null,
                'productName': null,
                'fullFill': null,
                'keyRef': null,
                'openQty': null,
                'orderPlan': null,
                'zone': null,
                'location': null,
                'saveStock': false,
                'listLocation': null,
                'statusOfOrder': null,
            }

            this.dataShow2 = [];

            this.dataShow3 = {
                'zone': null,
                'location': null,
            }

            this.checkResetDataAll = function () {
                document.getElementById('userId').value = ''
                document.getElementById('userId').focus();
                document.getElementById('taskId').value = ''
                document.getElementById('taskId').disabled = true;
                dataAll1 = null;
                dataAll2 = null;
                dataTaskID = null;
                dataPost = {
                    "data_RecieveLog": {},
                    "data_ChangeLog": {}
                };
                self.dataShow1 = {
                    'productionOrderStatus': null,
                    'productionOrderID': null,
                    'productID': null,
                    'productName': null,
                    'fullFill': null,
                    'keyRef': null,
                    'openQty': null,
                    'orderPlan': null,
                    'zone': null,
                    'location': null,
                    'saveStock': false,
                    'listLocation': null,
                    'statusOfOrder': null,
                }
                self.dataShow3 = {
                    'zone': null,
                    'location': null,
                }
                table1.clear().draw();
                setTimeout(function () { $scope.$apply(); }, 100);
            }

            this.clickKeyUpUserId = function (n) {
                if (n.keyCode == 13 && document.getElementById('userId').value != '') {
                    document.getElementById("divLoading").style.display = "block";
                    self.getDataApi1();
                }
            }

            this.clickReset = function () {
                self.checkResetDataAll();
            }

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QueryBiosoft/FindEmployee/' + document.getElementById('userId').value,
                }).then(function successCallback(response) {
                    document.getElementById('taskId').disabled = false;
                    document.getElementById('taskId').focus();
                    dataAll1 = response.data;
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

            this.clickKeyUpTaskId = function (n) {
                if (n.keyCode == 13 && document.getElementById('taskId').value != '') {
                    document.getElementById("divLoading").style.display = "block";
                    self.dataShow1 = {
                        'productionOrderStatus': null,
                        'productionOrderID': null,
                        'productID': null,
                        'productName': null,
                        'fullFill': null,
                        'keyRef': null,
                        'openQty': null,
                        'orderPlan': null,
                        'zone': null,
                        'location': null,
                        'saveStock': false,
                        'listLocation': null,
                        'statusOfOrder': null,
                    }
                    self.dataShow3 = {
                        'zone': null,
                        'location': null,
                    }
                    table1.clear().draw();
                    self.getDataApi2();
                }
            }

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CrimpingTmpStock/Get_ProductionOrderByTaskID/' + document.getElementById('taskId').value,
                }).then(function successCallback(response) {
                    dataAll2 = response.data;
                    self.getDataShow();
                    self.dataTable1();
                    setTimeout(function () { $scope.$apply(); }, 100);
                    dataTaskID = document.getElementById('taskId').value;
                    dataPost = {
                        "data_RecieveLog": {},
                        "data_ChangeLog": {}
                    };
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

            this.getDataShow = function () {
                self.dataShow1.productionOrderStatus = dataAll2[0].productionOrderStatus;
                self.dataShow1.productionOrderID = dataAll2[0].productionOrderID;
                self.dataShow1.productID = dataAll2[0].productID;
                self.dataShow1.productName = dataAll2[0].productName;
                self.dataShow1.fullFill = dataAll2[0].fullFill;
                self.dataShow1.keyRef = dataAll2[0].keyRef;
                self.dataShow1.openQty = dataAll2[0].openQty;
                self.dataShow1.orderPlan = dataAll2[0].orderPlan;
                self.dataShow1.zone = dataAll2[0].zone;
                self.dataShow1.location = dataAll2[0].location;
                self.dataShow1.saveStock = dataAll2[0].saveStock
                self.dataShow1.listLocation = dataAll2[0].listLocation;
                self.dataShow1.statusOfOrder = dataAll2[0].statusOfOrder;

                if (self.dataShow1.statusOfOrder != null) {
                    document.getElementById('selectData1').value = self.dataShow1.statusOfOrder;
                }
            }

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataAll2[0].taskDetail.length; i++) {
                    var col = [];
                    col[0] = dataAll2[0].taskDetail[i].productionOrderID;
                    col[1] = dataAll2[0].taskDetail[i].taskID;
                    col[2] = dataAll2[0].taskDetail[i].operationID;
                    col[3] = dataAll2[0].taskDetail[i].resourceID;
                    col[4] = returnNumber(dataAll2[0].taskDetail[i].plannedQty, 7);
                    col[5] = returnNumber(dataAll2[0].taskDetail[i].totalConfirm, 7);
                    col[6] = self.returnDataTable1(dataAll2[0].taskDetail[i], i, 6);
                    col[7] = self.returnDataTable1(dataAll2[0].taskDetail[i], i, 7);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.clickSelectLocation = function () {
                self.dataShow2 = [];
                var group = _.union(_.pluck(self.dataShow1.listLocation, 'zone'));
                for (var i = 0; i < group.length; i++) {
                    var d = {
                        'group': group[i],
                        'data': _.where(self.dataShow1.listLocation, { zone: group[i] })
                    }

                    self.dataShow2[i] = d
                }
                $('#modalSelectLocation').modal('show');
            }

            this.clickGetZoneLocation = function (n1, n2) {
                Object.assign(dataPost.data_ChangeLog, { zone: n1 });
                Object.assign(dataPost.data_ChangeLog, { location: n2 });
                self.dataShow3 = {
                    'zone': n1,
                    'location': n2,
                }
                $('#modalSelectLocation').modal('hide');
            }

            this.clickPostData = function () {
                var r = '';
                Object.assign(dataPost.data_RecieveLog, { productionOrderID: self.dataShow1.productionOrderID });
                Object.assign(dataPost.data_RecieveLog, { taskID: dataTaskID });
                var d = _.where(dataAll2[0].taskDetail, { currentTask: true });
                Object.assign(dataPost.data_RecieveLog, { operationID: d[0].operationID });
                Object.assign(dataPost.data_RecieveLog, { revieveBy: dataAll1.code });

                if (self.dataShow1.zone == null && self.dataShow1.location == null && Object.keys(dataPost.data_ChangeLog).length === 0) {
                    r = 'กรุณาเลือก Location';
                } else if (dataAll2[0].statusOfOrder != document.getElementById('selectData1').value) {
                    Object.assign(dataPost.data_ChangeLog, { productionOrderID: self.dataShow1.productionOrderID });
                    Object.assign(dataPost.data_ChangeLog, { statusOfOrder: document.getElementById('selectData1').value });
                    if (!dataPost.data_ChangeLog['zone']) {
                        Object.assign(dataPost.data_ChangeLog, { zone: self.dataShow1.zone });
                    }
                    if (!dataPost.data_ChangeLog['location']) {
                        Object.assign(dataPost.data_ChangeLog, { location: self.dataShow1.location });
                    }
                }
                if (r == '') {
                    document.getElementById("divLoading").style.display = "block";
                    self.postDataApi1();
                } else {
                    $('#modalMess').modal('show');
                }
            }

            this.postDataApi1 = function () {
                var data = JSON.stringify(dataPost);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CrimpingTmpStock/RecieveCrimpingStock',
                    data: data,
                }).then(function successCallback(response) {
                    document.getElementById('taskId').value = ''
                    document.getElementById('taskId').focus();
                    dataAll2 = null;
                    dataTaskID = null;
                    dataPost = {
                        "data_RecieveLog": {},
                        "data_ChangeLog": {}
                    };
                    self.dataShow1 = {
                        'productionOrderStatus': null,
                        'productionOrderID': null,
                        'productID': null,
                        'productName': null,
                        'fullFill': null,
                        'keyRef': null,
                        'openQty': null,
                        'orderPlan': null,
                        'zone': null,
                        'location': null,
                        'saveStock': false,
                        'listLocation': null,
                        'statusOfOrder': null,
                    }
                    self.dataShow3 = {
                        'zone': null,
                        'location': null,
                    }
                    table1.clear().draw();
                    setTimeout(function () { $scope.$apply(); }, 100);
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

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 6:
                        if (data.openQty > 0) {
                            r = returnNumber(data.openQty, 7);
                        }
                        break;
                    case 7:
                        if (data.lastRecieve != '') {
                            r = returnDate(data.lastRecieve, 4);
                        }
                        break;
                }
                return r;
            }

            self.checkResetDataAll();

            document.getElementById("divLoading").style.display = "none";
        }]);
