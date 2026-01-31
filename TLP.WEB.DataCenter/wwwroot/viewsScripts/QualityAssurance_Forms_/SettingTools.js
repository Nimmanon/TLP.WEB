// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;

            this.modalMessageWarning = '';
            this.data = {};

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
                        text: '+ สร้างเครื่องมือวัด',
                        className: 'btn btn-primary',
                        action: function (e, dt, node, config) {
                            self.data = {
                                "id": 0,
                                "measuringToolId": '',
                                "measuringToolName": '',
                                "qA_InspecMeasuring_ResultTypeId": '',
                                "active": true,
                                "createBy": "3605",
                                "createDate": '',
                            }
                            self.clickNewEditData();
                        }
                    }
                ],
                "columnDefs": [
                    { 'targets': [4], 'orderable': false, },
                    { "targets": [5], "visible": false }
                ],
                "order": [[0, "asc"]],
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'btn mb-1'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataAll = function () {
                self.getDataType();
                self.getDataTable1();
            }

            this.getDataType = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ResultType'
                }).then(function successCallback(response) {
                    var optionResult = $('#selectResult').select2({ 'width': 'calc(100% - 170px)' });
                    var d = [];
                    d[0] = {
                        'val': '',
                        'text': '----- เลือกชนิดข้อมูล -----'
                    }
                    for (var i = 0; i < response.data.length; i++) {
                        d[i + 1] = {
                            'val': response.data[i].id,
                            'text': response.data[i].measuringResultTypeName,
                        }
                    }
                    var i = 0;
                    $.each(d, function () {
                        optionResult.append($("<option />").val(d[i].val).text(d[i].text));
                        i++;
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
                    document.getElementById("loading").style.display = "none";
                });
            }

            this.getDataTable1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/tool/'
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    if (response.data != null) {
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = response.data[i].measuringToolId;
                            col[1] = response.data[i].measuringToolName;
                            col[2] = response.data[i].qA_InspecMeasuring_ResultType.measuringResultTypeName;
                            col[3] = self.returnDataTable1(response.data[i], i, 3);
                            col[4] = self.returnDataTable1(response.data[i], i, 4);
                            col[5] = JSON.stringify(response.data[i]);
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
                    document.getElementById("loading").style.display = "none";
                });
            }

            this.clickNewEditData = function () {
                document.getElementById('active').checked = self.data.active;
                $('#modalNewEditData').modal('show');
                setTimeout(function () { $scope.$apply(); }, 100);
            }

            this.checkData = function () {
                var r = '';
                if (self.data.measuringToolId == "") {
                    r = 'ระบุ Tool Id';
                }
                if (self.data.measuringToolName == "") {
                    r = 'ระบุ Tool Name';
                }
                if ($('#selectResult').val() != '') {
                    self.data.qA_InspecMeasuring_ResultTypeId = $('#selectResult').val();
                }
                if (r == '') {
                    $('#modalSave').modal('show');
                    $('#modalNewEditData').modal('hide');
                } else {
                    self.modalMessageWarning = r;
                    $('#modalMessageWarning').modal('show');
                }
            }

            this.SaveData = function () {
                var d = new Date();
                document.getElementById("divLoading").style.display = "block";
                $('#modalSave').modal('hide');
                self.data.createDate = returnDate(d, 6);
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
                    url: linkAPI() + '/apiTLP/Tool',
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
                    case 3:
                        if (data.active == true) {
                            r = '<div class="badge bg-success" style="font-size: 100%;">Active</div >';
                        }
                        break;
                    case 4:
                        r = '<button type="button" class="btn btn-warning" style="padding: 0px 5px">Edit</button>';
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(5) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[5]);
                self.data = {
                    "id": d.id,
                    "measuringToolId": d.measuringToolId,
                    "measuringToolName": d.measuringToolName,
                    "qA_InspecMeasuring_ResultTypeId": d.qA_InspecMeasuring_ResultTypeId,
                    "active": d.active,
                    "createBy": "3605",
                    "createDate": d.createDate,
                }
                $('#selectResult').val(self.data.qA_InspecMeasuring_ResultTypeId).trigger('change');
                self.clickNewEditData();
            });

            self.getDataAll();
        }]);
