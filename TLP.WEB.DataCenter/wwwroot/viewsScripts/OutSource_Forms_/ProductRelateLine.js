//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var deleteData = '';

            var editData = {
                'id': 0,
                'productId': '',
                'shortName': '',
                'sendToLine': '',
            }

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input type="text" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").DataTable({
                "initComplete": function () {
                    this.api().columns().every(function () {
                        var that = this;
                        $('input', this.footer()).on('keyup change clear', function () {
                            if (that.search() !== this.value) {
                                that
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    });
                },
                "autoWidth": false,
                "pageLength": 25,
                "columnDefs": [
                    { 'targets': [0], 'width': "10%", },
                    { 'targets': [1], 'width': "30%", },
                    { 'targets': [2], 'width': "30%", },
                    { 'targets': [3], 'width': "10%", },
                    { 'targets': [4], 'width': "10%", },
                    { 'targets': [5], 'width': "10%", },
                    { "targets": [6, 7], "visible": false },
                ],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Product Relate Line',
                        "exportOptions": {
                            "columns": [0, 1, 2, 7]
                        }
                    },
                ],
                "dom": "<'row'<'mb-1 ml-2'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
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

            this.optionDataGroup = {
                options: [
                    { value: '', text: 'เลือกกลุ่ม' },
                ],
                select: {},
            };

            this.optionDataLine = {
                options: [
                    { 'value': 'LINE 1', 'text': 'LINE 1', },
                    { 'value': 'LINE 2', 'text': 'LINE 2', },
                    { 'value': 'LINE 3', 'text': 'LINE 3', },
                    { 'value': 'LINE 4', 'text': 'LINE 4', },
                    { 'value': 'LINE 5', 'text': 'LINE 5', },
                    { 'value': 'LINE 6', 'text': 'LINE 6', },
                    { 'value': 'LINE 7', 'text': 'LINE 7', },
                    { 'value': 'LINE 8', 'text': 'LINE 8', },
                ],
                select: { 'value': 'LINE 1', 'text': 'LINE 1', },
            };

            this.getProductOS = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_ProductRelate/GetProductOS'
                }).then(function successCallback(response) {
                    var optionProductOS = $('#selectProductOS').select2({ width: 'calc(100% - 91px)' });
                    $.each(response.data, function () {
                        optionProductOS.append($("<option />").val(this.productId).text(this.productId + ' - ' + this.productName));
                    });
                    self.getGroup();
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

            this.getGroup = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OutSource/GetOutSource'
                }).then(function successCallback(response) {
                    for (var i = 0; i < response.data.length; i++) {
                        var d = {
                            'value': response.data[i].shotName,
                            'text': response.data[i].shotName,
                        }
                        self.optionDataGroup.options[i + 1] = d;
                    }
                    self.optionDataGroup.select = self.optionDataGroup.options[0];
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

            this.getDataTable1 = function () {
                if (self.optionDataGroup.select.value != '') {
                    document.getElementById("divLoading").style.display = "block";
                    $http({
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json',
                            'x-csrf-token': 'fetch'
                        },
                        url: linkAPI() + '/apiTLP/OS_ProductRelate/ProductRelateLine_GetByGroup/' + self.optionDataGroup.select.value
                    }).then(function successCallback(response) {
                        table1.clear().draw();
                        document.getElementById("btnCreate").style.display = "block";
                        var dataTable1 = [];
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = response.data[i].shotName;
                            col[1] = response.data[i].productId;
                            col[2] = response.data[i].productName;
                            col[3] = response.data[i].line;
                            col[4] = self.returnDataTable1(response.data[i], i, 4);
                            col[5] = self.returnDataTable1(response.data[i], i, 5);
                            col[6] = response.data[i].id;
                            col[7] = response.data[i].line;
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
                } else {
                    table1.clear().draw();
                    document.getElementById("btnCreate").style.display = "none";
                }
            }

            this.selectLine = function (n, m) {
                var r = '<select id="s' + n + '" style="width:100%;font-size:17px">';
                if (m == "LINE 1") {
                    r += '<option value="LINE 1" selected>LINE 1</option>'
                } else {
                    r += '<option value="LINE 1">LINE 1</option>'
                }
                if (m == "LINE 2") {
                    r += '<option value="LINE 2" selected>LINE 2</option>'
                } else {
                    r += '<option value="LINE 2">LINE 2</option>'
                }
                if (m == "LINE 3") {
                    r += '<option value="LINE 3" selected>LINE 3</option>'
                } else {
                    r += '<option value="LINE 3">LINE 3</option>'
                }
                if (m == "LINE 4") {
                    r += '<option value="LINE 4" selected>LINE 4</option>'
                } else {
                    r += '<option value="LINE 4">LINE 4</option>'
                }
                if (m == "LINE 5") {
                    r += '<option value="LINE 5" selected>LINE 5</option>'
                } else {
                    r += '<option value="LINE 5">LINE 5</option>'
                }
                if (m == "LINE 6") {
                    r += '<option value="LINE 6" selected>LINE 6</option>'
                } else {
                    r += '<option value="LINE 6">LINE 6</option>'
                }
                if (m == "LINE 7") {
                    r += '<option value="LINE 7" selected>LINE 7</option>'
                } else {
                    r += '<option value="LINE 7">LINE 7</option>'
                }
                if (m == "LINE 8") {
                    r += '<option value="LINE 8" selected>LINE 8</option>'
                } else {
                    r += '<option value="LINE 8">LINE 8</option>'
                }
                r += '</select>';
                return r;
            }

            this.clickEditData = function () {
                $('#modalEdit').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_ProductRelate',
                    data: editData,
                }).then(function successCallback(response) {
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

            this.clickDeleteData = function () {
                $('#modalDelete').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_ProductRelate/' + deleteData,
                }).then(function successCallback(response) {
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

            this.clickSaveData = function () {
                document.getElementById("divLoading").style.display = "block";
                var data = {
                    'id': 0,
                    'productId': $('#selectProductOS').val(),
                    'shortName': self.optionDataGroup.select.value,
                    'sendToLine': self.optionDataLine.select.value,
                }
                $('#modalDataSave').modal('hide');
                $('#modalSave').modal('hide');
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_ProductRelate/CreateOs_ProductRelateLine',
                    data: data
                }).then(function successCallback(response) {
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

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 4:
                        r = '<button class="btn btn-warning" style="padding: 0px 5px">Edit</button>';
                        break;
                    case 5:
                        r = '<button class="btn btn-danger" style="padding: 0px 5px">Delete</button>';
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(5) .btn-warning', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                table1.rows(index).every(function (rowIdx, tableLoop, rowLoop) {
                    var d = this.data();
                    data[7] = data[3];
                    data[3] = self.selectLine(data[6], data[3]);
                    data[4] = '<button class="btn btn-primary" style="padding:0px 5px">Save</button> <button class="btn btn-danger" style="padding:0px 5px">Cancel</button>';
                    this.data(d)
                })
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(5) .btn-primary', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                editData = {
                    'id': 0,
                    'productId': '',
                    'shortName': '',
                    'sendToLine': '',
                }
                editData.id = data[6];
                editData.productId = data[1];
                editData.shortName = data[0];
                editData.sendToLine = document.getElementById('s' + data[6]).value;
                $('#modalEdit').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(5) .btn-danger', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                table1.rows(index).every(function (rowIdx, tableLoop, rowLoop) {
                    var d = this.data();
                    data[3] = data[7];
                    data[4] = '<button class="btn btn-warning" style="padding:0px 5px">Edit</button>';
                    this.data(d)
                })
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(6) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                deleteData = '';
                deleteData = data[6];
                $('#modalDelete').modal('show');
            });

            self.getProductOS();
        }]);

