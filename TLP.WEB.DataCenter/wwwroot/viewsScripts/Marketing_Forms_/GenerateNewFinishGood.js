// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;

            var table1 = $("#table1").DataTable({
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [2], 'orderable': false, },
                ],
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",//ftlpi f = ค้นหา , t = ตารางแต่ไม่หายจะไปอยู่ล่างสุด,l = จำนวนการแสดงข้อมูล , p = ดูหน้าข้อมูลถัดไปหรือกลับไป ,i แสดงจำนวนและตำแหน่งข้อมูล
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getMaterial = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetProductCategory/FG'
                }).then(function successCallback(response) {
                    var optionMaterial = $('#selectMaterial').select2({ 'width': 'calc(100% - 101.86px)' });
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
                        optionMaterial.append($("<option />").val(d[i].val).text(d[i].text));
                        i++;
                    });
                    self.getCustomer();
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

            this.getCustomer = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetProductMakerAndCustomer/PD'
                }).then(function successCallback(response) {
                    var optionCustomer = $('#selectCustomer').select2({ 'width': 'calc(100% - 62.98px)' });
                    var d = [];
                    d[0] = {
                        'val': '',
                        'text': '----- กรุณาเลือกลูกค้า -----'
                    }
                    for (var i = 0; i < response.data.length; i++) {
                        d[i + 1] = {
                            'val': response.data[i].makerId,
                            'text': response.data[i].makerName,
                        }
                    }
                    var i = 0;
                    $.each(d, function () {
                        optionCustomer.append($("<option />").val(d[i].val).text(d[i].text));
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

            this.buttonClickSearch = function () {
                if ($('#selectMaterial').val() == '' || $('#selectCustomer').val() == '') {
                    $('#modalMessageWarning').modal('show');
                } else {
                    self.getDataTable1();
                }
            }

            this.getDataTable1 = function () {
                    document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetNewProductId/FG/' + $('#selectMaterial').val() + '/' + $('#selectCustomer').val()
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = response.data[i].productTypeName;
                        col[1] = response.data[i].newProductId;
                        col[2] = self.returnDataTable1(response.data[i], i, 2);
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
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 2:
                        r = '<button type="button" class="btn btn-default" style="padding: 0px 5px;"><i class="fas fa-copy" style="font-size: 14px;"></i></button>';
                        break
                }
                return r;
            }

            self.getMaterial();

            $('#table1 tbody').on('click', 'tr td:nth-of-type(3) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var textArea = document.createElement("textarea");
                textArea.value = data[1];
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand("Copy");
                document.body.removeChild(textArea);
            });
        }]);
