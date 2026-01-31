// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var dataDelete = '';

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input class="search" type="text" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").DataTable({
                "initComplete": function () {
                    this.api().columns().every(function () {
                        var that = this;
                        $('input.search', this.footer()).on('keyup change clear', function () {
                            if (that.search() !== this.value) {
                                that
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    });
                },
                'buttons': [
                    {
                        text: '+ สร้างชนิดข้อมูลใหม่',
                        className: 'btn btn-primary',
                        action: function (e, dt, node, config) {
                            self.data = {
                                "id": 0,
                                "measuringResultTypeName": "",
                                "typeInt": false,
                                "typeDecimal_4Digit": false,
                                "typeTextFree": false,
                                "typeList": false,
                                "typeInt_List": false,
                                "typeDecimal_4Digit_List": false,
                                "typeTextFree_List": false,
                                "active": true,
                                "createBy": "3605",
                                "createDate": "",
                                "qA_InspecMeasuring_ResultLists": []
                            }
                            self.clickNewEditData();
                        }
                    }
                ],
                "columnDefs": [
                    { 'targets': [2, 3, 4, 5, 6, 7, 8], 'orderable': false, },
                    { "targets": [9, 10], "visible": false }
                ],
                "order": [[0, "asc"]],
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'btn mb-1'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table2 = $("#table2").DataTable({
                'buttons': [
                    {
                        text: '+ สร้าง',
                        className: 'btn btn-primary',
                        action: function (e, dt, node, config) {
                            self.clickNewListData();
                        }
                    }
                ],
                "columnDefs": [
                    { "targets": [2], "visible": false }
                ],
                "ordering": false,
                "autoWidth": false,
                "dom": "<'row'<'btn mb-1'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'>",
            });

            this.data = {};
            this.modalMessageWarning = '';

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataTable1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ResultType'
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    if (response.data != null) {
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = response.data[i].measuringResultTypeName;
                            col[1] = self.returnDataTable1(response.data[i], i, 1);
                            col[2] = self.returnDataTable1(response.data[i], i, 2);
                            col[3] = self.returnDataTable1(response.data[i], i, 3);
                            col[4] = self.returnDataTable1(response.data[i], i, 4);
                            col[5] = self.returnDataTable1(response.data[i], i, 5);
                            col[6] = self.returnDataTable1(response.data[i], i, 6);
                            col[7] = self.returnDataTable1(response.data[i], i, 7);
                            col[8] = self.returnDataTable1(response.data[i], i, 8);
                            col[9] = JSON.stringify(response.data[i]);
                            col[10] = JSON.stringify(response.data[i].qA_InspecMeasuring_ResultLists);
                            dataTable1[i] = col;
                        }
                    }
                    table1.rows.add(dataTable1).draw();
                    document.getElementById("loading").style.display = "none";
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
                    document.getElementById("loading").style.display = "none";
                });
            }

            this.clickNewEditData = function () {
                document.getElementById('typeInt').checked = self.data.typeInt;
                document.getElementById('typeDecimal_4Digit').checked = self.data.typeDecimal_4Digit;
                document.getElementById('typeTextFree').checked = self.data.typeTextFree;
                document.getElementById('typeInt_List').checked = self.data.typeInt_List;
                document.getElementById('typeDecimal_4Digit_List').checked = self.data.typeDecimal_4Digit_List;
                document.getElementById('typeTextFree_List').checked = self.data.typeTextFree_List;
                document.getElementById('active').checked = self.data.active;

                if (self.data.typeInt_List == true || self.data.typeDecimal_4Digit_List == true || self.data.typeTextFree_List == true) {
                    document.getElementById('addList').style.display = 'block';
                    table2.clear().draw();
                    var dataTable2 = [];
                    if (self.data.qA_InspecMeasuring_ResultLists.length != 0) {
                        for (var i = 0; i < self.data.qA_InspecMeasuring_ResultLists.length; i++) {
                            var col = [];
                            col[0] = self.returnDataTable2(self.data.qA_InspecMeasuring_ResultLists[i], i, '1.0');
                            col[1] = self.returnDataTable2(self.data.qA_InspecMeasuring_ResultLists[i], i, 2);
                            col[2] = JSON.stringify(self.data.qA_InspecMeasuring_ResultLists[i]);
                            dataTable2[i] = col;
                        }
                    }
                    table2.rows.add(dataTable2).draw();
                } else {
                    document.getElementById('addList').style.display = 'none';
                }
                setTimeout(function () { $scope.$apply(); }, 100);
                $('#modalNewEditData').modal('show');
            }

            this.clickNewListData = function () {
                var addResult = {
                    id: 0,
                    qA_InspecMeasuring_ResultTypeId: 0,
                    listSortNum: 0,
                    value: "",
                    createBy: "3605",
                    createDate: ''
                }
                self.data.qA_InspecMeasuring_ResultLists[self.data.qA_InspecMeasuring_ResultLists.length] = addResult;
                table2.clear().draw();
                var dataTable2 = [];
                if (self.data.qA_InspecMeasuring_ResultLists.length != 0) {
                    for (var i = 0; i < self.data.qA_InspecMeasuring_ResultLists.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable2(self.data.qA_InspecMeasuring_ResultLists[i], i, '2.0');
                        col[1] = self.returnDataTable2(self.data.qA_InspecMeasuring_ResultLists[i], i, 2);
                        col[2] = JSON.stringify(self.data.qA_InspecMeasuring_ResultLists[i]);
                        dataTable2[i] = col;
                    }
                }
                table2.rows.add(dataTable2).draw();
            }

            this.clickRemoveList = function (n) {
                    if (self.data.id == 0) {
                        self.data.qA_InspecMeasuring_ResultLists.splice(n, 1);
                        table2.clear().draw();
                        var dataTable2 = [];
                        if (self.data.qA_InspecMeasuring_ResultLists.length != 0) {
                            for (var i = 0; i < self.data.qA_InspecMeasuring_ResultLists.length; i++) {
                                var col = [];
                                col[0] = self.returnDataTable2(self.data.qA_InspecMeasuring_ResultLists[i], i, '2.0');
                                col[1] = self.returnDataTable2(self.data.qA_InspecMeasuring_ResultLists[i], i, 2);
                                col[2] = JSON.stringify(self.data.qA_InspecMeasuring_ResultLists[i]);
                                dataTable2[i] = col;
                            }
                        }
                        table2.rows.add(dataTable2).draw();
                    } else {
                        dataDelete = '';
                        if (self.data.qA_InspecMeasuring_ResultLists[n].id != 0) {
                            dataDelete = self.data.qA_InspecMeasuring_ResultLists[n].id
                            $('#modalDeleteTable2').modal('show');
                        } else {
                            self.data.qA_InspecMeasuring_ResultLists.splice(n, 1);
                        }
                    }
            }

            this.clickDeleteData = function () {
                $('#modalDeleteTable2').modal('hide');
                $http({
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    method: "DELETE",
                    url: linkAPI() + '/apiTLP/Resultlist/' + dataDelete,
                }).then(function (response) {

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
                    document.getElementById("loading").style.display = "none";
                });
            }

            this.clickModalSave = function () {
                var r = '';
                if (self.data.measuringResultTypeName == "") {
                    r = 'ระบุ Name'
                }

                self.data.active = document.getElementById('active').checked;

                if (self.data.typeInt_List == true || self.data.typeDecimal_4Digit_List == true || self.data.typeTextFree_List == true) {
                    if (self.data.qA_InspecMeasuring_ResultLists.length != 0) {
                        var ld = [];
                        for (var i = 0; i < self.data.qA_InspecMeasuring_ResultLists.length; i++) {
                            if (self.data.qA_InspecMeasuring_ResultLists[i].value != "") {
                                self.data.qA_InspecMeasuring_ResultLists[i].listSortNum = ld.length + 1
                                ld[ld.length] = self.data.qA_InspecMeasuring_ResultLists[i]
                            }
                        }
                        self.data.qA_InspecMeasuring_ResultLists = [];
                        self.data.qA_InspecMeasuring_ResultLists = ld;
                    } else {
                        r = 'ระบุ List ข้อมูล'
                    }
                }
                if (self.data.typeInt == false && self.data.typeDecimal_4Digit == false && self.data.typeTextFree == false && self.data.typeInt_List == false && self.data.typeDecimal_4Digit_List == false && self.data.typeTextFree_List == false) {
                    r = 'ระบุ Type ข้อมูล'
                }
                if (r == '') {
                    $('#modalSave').modal('show');
                } else {
                    self.modalMessageWarning = r;
                    $('#modalMessageWarning').modal('show');
                }
            }

            this.clickSave = function () {
                var d = new Date();
                document.getElementById("loading").style.display = "block";
                $('#modalSave').modal('hide');
                $('#modalNewEditData').modal('hide');
                self.data.createDate = returnDate(d, 6);
                if (self.data.qA_InspecMeasuring_ResultLists.length != 0) {
                    for (var i = 0; i < self.data.qA_InspecMeasuring_ResultLists.length; i++) {
                        self.data.qA_InspecMeasuring_ResultLists[i].createDate = returnDate(d, 6);
                    }
                    self.data.qA_InspecMeasuring_ResultLists = JSON.stringify(self.data.qA_InspecMeasuring_ResultLists);
                }
                var method = "POST";
                if (self.data.id == 0) {
                    method = "POST";
                } else {
                    method = "PUT";
                }
                var textData = JSON.stringify(self.data);
                $http({
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    method: method,
                    data: textData,
                    url: linkAPI() + '/apiTLP/ResultType',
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
                    document.getElementById("loading").style.display = "none";
                });
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 1:
                        if (data.active == true) {
                            r = '<div class="badge bg-success" style="font-size: 100%;">Active</div >';
                        }
                        break;
                    case 2:
                        if (data.typeInt == true) {
                            r = '<input type="radio" style="width: 22px;height: 22px;vertical-align: middle;" name="r' + index + '" checked disabled>';
                        } else {
                            r = '<input type="radio" style="width: 22px;height: 22px;vertical-align: middle;" name="r' + index + '" disabled>';
                        }
                        break;
                    case 3:
                        if (data.typeDecimal_4Digit == true) {
                            r = '<input type="radio" style="width: 22px;height: 22px;vertical-align: middle;" name="r' + index + '" checked disabled>';
                        } else {
                            r = '<input type="radio" style="width: 22px;height: 22px;vertical-align: middle;" name="r' + index + '" disabled>';
                        }
                        break;
                    case 4:
                        if (data.typeTextFree == true) {
                            r = '<input type="radio" style="width: 22px;height: 22px;vertical-align: middle;" name="r' + index + '" checked disabled>';
                        } else {
                            r = '<input type="radio" style="width: 22px;height: 22px;vertical-align: middle;" name="r' + index + '" disabled>';
                        }
                        break;
                    case 5:
                        if (data.typeInt_List == true) {
                            r = '<input type="radio" style="width: 22px;height: 22px;vertical-align: middle;" name="r' + index + '" checked disabled>';
                        } else {
                            r = '<input type="radio" style="width: 22px;height: 22px;vertical-align: middle;" name="r' + index + '" disabled>';
                        }
                        break;
                    case 6:
                        if (data.typeDecimal_4Digit_List == true) {
                            r = '<input type="radio" style="width: 22px;height: 22px;vertical-align: middle;" name="r' + index + '" checked disabled>';
                        } else {
                            r = '<input type="radio" style="width: 22px;height: 22px;vertical-align: middle;" name="r' + index + '" disabled>';
                        }
                        break;
                    case 7:
                        if (data.typeTextFree_List == true) {
                            r = '<input type="radio" style="width: 22px;height: 22px;vertical-align: middle;" name="r' + index + '" checked disabled>';
                        } else {
                            r = '<input type="radio" style="width: 22px;height: 22px;vertical-align: middle;" name="r' + index + '" disabled>';
                        }
                        break;
                    case 8:
                        r = '<button type="button" class="btn btn-warning" style="padding: 0px 5px">Edit</button>';
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case '1.0':
                        r = '<input type="text" class="form-control" id="input' + index + '" value="' + data.value + '">';
                        break;
                    case '2.0':
                        r = '<input type="text" class="form-control" id="input' + index + '">';
                        break;
                    case 2:
                        r = '<button type="button" class="btn btn-danger" style="padding: 0px 5px">Delete</button>'
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(9) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[9]);
                d.qA_InspecMeasuring_ResultLists = JSON.parse(data[10]);
                self.data = {
                    "id": d.id,
                    "measuringResultTypeName": d.measuringResultTypeName,
                    "typeInt": d.typeInt,
                    "typeDecimal_4Digit": d.typeDecimal_4Digit,
                    "typeTextFree": d.typeTextFree,
                    "typeList": d.typeList,
                    "typeInt_List": d.typeInt_List,
                    "typeDecimal_4Digit_List": d.typeDecimal_4Digit_List,
                    "typeTextFree_List": d.typeTextFree_List,
                    "active": d.active,
                    "createBy": d.createBy,
                    "createDate": d.createDate,
                    "qA_InspecMeasuring_ResultLists": d.qA_InspecMeasuring_ResultLists,
                }
                self.clickNewEditData();
            });

            $('#typeInt').on('click', '', function () {
                self.data.typeInt = true
                self.data.typeDecimal_4Digit = false
                self.data.typeTextFree = false
                self.data.typeInt_List = false
                self.data.typeDecimal_4Digit_List = false
                self.data.typeTextFree_List = false
                self.data.typeList = false
                document.getElementById('addList').style.display = 'none';
            });

            $('#typeDecimal_4Digit').on('click', '', function () {
                self.data.typeInt = false
                self.data.typeDecimal_4Digit = true
                self.data.typeTextFree = false
                self.data.typeInt_List = false
                self.data.typeDecimal_4Digit_List = false
                self.data.typeTextFree_List = false
                self.data.typeList = false
                document.getElementById('addList').style.display = 'none';
            });

            $('#typeTextFree').on('click', '', function () {
                self.data.typeInt = false
                self.data.typeDecimal_4Digit = false
                self.data.typeTextFree = true
                self.data.typeInt_List = false
                self.data.typeDecimal_4Digit_List = false
                self.data.typeTextFree_List = false
                self.data.typeList = false
                document.getElementById('addList').style.display = 'none';
            });

            $('#typeInt_List').on('click', '', function () {
                self.data.typeInt = false
                self.data.typeDecimal_4Digit = false
                self.data.typeTextFree = false
                self.data.typeInt_List = true
                self.data.typeDecimal_4Digit_List = false
                self.data.typeTextFree_List = false
                self.data.typeList = true
                document.getElementById('addList').style.display = ' block';
            });

            $('#typeDecimal_4Digit_List').on('click', '', function () {
                self.data.typeInt = false
                self.data.typeDecimal_4Digit = false
                self.data.typeTextFree = false
                self.data.typeInt_List = false
                self.data.typeDecimal_4Digit_List = true
                self.data.typeTextFree_List = false
                self.data.typeList = true
                document.getElementById('addList').style.display = ' block';
            });

            $('#typeTextFree_List').on('click', '', function () {
                self.data.typeInt = false
                self.data.typeDecimal_4Digit = false
                self.data.typeTextFree = false
                self.data.typeInt_List = false
                self.data.typeDecimal_4Digit_List = false
                self.data.typeTextFree_List = true
                self.data.typeList = true
                document.getElementById('addList').style.display = ' block';
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                self.clickRemoveList(index)
            });

            self.getDataTable1();

        }]);
