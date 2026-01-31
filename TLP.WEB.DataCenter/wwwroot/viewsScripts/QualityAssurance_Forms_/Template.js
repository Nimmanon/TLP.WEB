// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var dataApi1 = [];
            var dataApi2 = [];
            var dataApi3 = [];
            var dataApi4 = [];
            var dataApi5 = [];
            var dataApi6 = [];
            var dataSeva1 = {};
            var variable1 = {
                'id1': '',
                'id2': '',
                'tr': '',
                'table': '',
            }

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([1, 3, 4, 5, 6], i);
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
                "columnDefs": [
                    { 'targets': [0], 'orderable': false, },
                    { 'targets': [6], "type": "date-uk" },
                    { 'targets': [7], "visible": false },
                ],
                "buttons": [
                    {
                        'text': '<i class="fa-solid fa-folder-open"></i> New',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            var input1 = document.getElementsByName('input1')
                            input1[1].disabled = true;
                            input1[2].disabled = true;
                            input1[2].value = "";
                            input1[3].value = "";
                            input1[5].checked = true;
                            $("#select2Data3").empty();
                            table2.clear().draw();
                            table3.clear().draw();
                            self.reData();
                            self.newShowData1();
                            $('#modalNewTemplate').modal({
                                backdrop: 'static',
                                keyboard: false,
                            });

                        }
                    }
                ],
                "order": [[1, "asc"]],
                "ordering": true,
                "orderCellsTop": true,
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                "columnDefs": [
                    { 'targets': [6], "visible": false },
                ],
                "buttons": [
                    {
                        'text': 'เพิ่มวัดระยะ',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.newDataTable2();
                        }
                    }
                ],
                "ordering": false,
                "pageLength": -1,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            var table3 = $("#table3").DataTable({
                "columnDefs": [
                    { 'targets': [4], "visible": false },
                ],
                "buttons": [
                    {
                        'text': 'เพิ่มสภาพภายนอก',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.newDataTable3();
                        }
                    }
                ],
                "ordering": false,
                "pageLength": -1,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            var table4 = $("#table4").DataTable({
                "columnDefs": [
                    { 'targets': [6], "visible": false },
                ],
                "buttons": [
                    {
                        'text': 'เพิ่มวัดระยะ',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.newDataTable4();
                        }
                    }
                ],
                "ordering": false,
                "pageLength": -1,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            var table5 = $("#table5").DataTable({
                "columnDefs": [
                    { 'targets': [4], "visible": false },
                ],
                "buttons": [
                    {
                        'text': 'เพิ่มสภาพภายนอก',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.newDataTable5();
                        }
                    }
                ],
                "ordering": false,
                "pageLength": -1,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            jQuery.extend(jQuery.fn.dataTableExt.oSort, {
                // DD/MM/YYYY
                "date-uk-pre": function (a) {
                    var ukDatea = a.split("/");
                    return (ukDatea[2] + ukDatea[1] + ukDatea[0]) * 1;
                },

                "date-uk-asc": function (a, b) {
                    return a < b ? -1 : a > b ? 1 : 0;
                },

                "date-uk-desc": function (a, b) {
                    return a < b ? 1 : a > b ? -1 : 0;
                }
            });

            this.messageData = '';

            this.showData1 = {};

            this.showData2 = {
                'image': '',
            };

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
                    url: linkAPI() + '/apiTLP/TemplateHeader/FindByDocType/' + document.getElementById('selectTemplate').value,
                }).then(function (response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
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
            } // table

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/InspecImage/FindByDocType/1',
                }).then(function (response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
                    self.getDataApi1();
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
            } // Image Name

            this.getDataApi3_1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/InspecImage/FindByImage/' + $('#select2Data1').val(),
                }).then(function (response) {
                    self.showData2.image = response.data[0].imageBase64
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
            } // Image

            this.getDataApi3_2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/InspecImage/FindByImage/' + $('#select2Data4').val(),
                }).then(function (response) {
                    self.showData2.image = response.data[0].imageBase64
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
            } // Image

            this.getDataApi4 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetProductCategory/RM'
                }).then(function (response) {
                    dataApi3 = [];
                    dataApi3 = response.data;
                    self.getDataApi2();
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
            } // Item Type

            this.getDataApi5 = function () {
                document.getElementById("divModalLoading").style.display = "flex";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetProductDataTemplate/' + $('#select2Data2').val(),
                }).then(function (response) {
                    dataApi4 = [];
                    dataApi4 = response.data;
                    self.select2Data3();
                    var input1 = document.getElementsByName('input1')
                    var split1 = $('#select2Data3 option:selected').text().split(' | ');
                    input1[2].value = split1[1];
                    document.getElementById("divModalLoading").style.display = "none";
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
                    document.getElementById("divModalLoading").style.display = "none";
                });
            } // Item Id และ Item Name

            this.getDataApi6 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/tool/'
                }).then(function successCallback(response) {
                    dataApi5 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        if (response.data[i].active == true) {
                            dataApi5[dataApi5.length] = response.data[i];
                        }
                    }
                    self.getDataApi4();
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
            } //Tool

            this.getDataApi7 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/TemplateHeader/FindByHeaderId/' + variable1.id1,
                }).then(function (response) {
                    dataApi6 = [];
                    dataApi6 = response.data[0];
                    self.editDataTemplate();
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
            } // DataAll

            this.select2Data1 = function () {
                var select2Data1 = $('#select2Data1').select2({ 'width': 'calc(100% - 67.31px)' });
                $("#select2Data1").empty();
                var l = 0;
                var data1 = [];
                for (var i = 0; i < dataApi2.length; i++) {
                    if (dataApi2[i].active == true) {
                        data1[data1.length] = {
                            'val': dataApi2[i].id,
                            'text': dataApi2[i].imageReff,
                        }
                    }
                }

                $.each(data1, function () {
                    select2Data1.append($("<option />").val(data1[l].val).text(data1[l].text));
                    l++;
                });
            }

            this.select2Data4 = function () {
                var select2Data4 = $('#select2Data4').select2({ 'width': 'calc(100% - 67.31px)' });
                $("#select2Data4").empty();
                var l = 0;
                var data1 = [];
                for (var i = 0; i < dataApi2.length; i++) {
                    if (dataApi2[i].active == true) {
                        data1[data1.length] = {
                            'val': dataApi2[i].id,
                            'text': dataApi2[i].imageReff,
                        }
                    }
                }

                $.each(data1, function () {
                    select2Data4.append($("<option />").val(data1[l].val).text(data1[l].text));
                    l++;
                });
            }

            this.select2Data2 = function () {
                var select2Data2 = $('#select2Data2').select2({ 'width': 'calc(100% - 92.14px)' });
                $("#select2Data2").empty();
                var l = 0;
                var data1 = [];
                data1[0] = {
                    'val': '',
                    'text': '----- กรุณาเลือกประเภท -----'
                }

                for (var i = 0; i < dataApi3.length; i++) {
                    data1[data1.length] = {
                        'val': dataApi3[i].categoryId,
                        'text': dataApi3[i].categoryName,
                    }
                }

                $.each(data1, function () {
                    select2Data2.append($("<option />").val(data1[l].val).text(data1[l].text));
                    l++;
                });
            }

            this.select2Data3 = function () {
                var select2Data3 = $('#select2Data3').select2({ 'width': 'calc(100% - 92.14px)' });
                $("#select2Data3").empty();
                var l = 0;
                var data1 = [];
                for (var i = 0; i < dataApi4.length; i++) {
                    data1[data1.length] = {
                        'val': dataApi4[i].productXX,
                        'text': dataApi4[i].productXX + ' | ' + dataApi4[i].productName,
                    }
                }
                $.each(data1, function () {
                    select2Data3.append($("<option />").val(data1[l].val).text(data1[l].text));
                    l++;
                });
            }

            this.newShowData1 = function () {
                self.select2Data1();
                self.getDataApi3_1();
                self.select2Data2();
            }

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataApi1.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable1(dataApi1[i], i, 0);
                    col[1] = dataApi1[i].itemId;
                    col[2] = self.returnDataTable1(dataApi1[i], i, 2);
                    col[3] = dataApi1[i].itemName;
                    col[4] = dataApi1[i].itemType;
                    col[5] = dataApi1[i].roHS_Version;
                    col[6] = self.returnDataTable1(dataApi1[i], i, 6);
                    col[7] = JSON.stringify(dataApi1[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.newDataTable2 = function () {
                table2.row.add([
                    '<input class="form-control" name="input2" />',
                    '<input class="form-control text-right" name="input2" oninput="this.value = this.value.replace(/[^0-9.]/g, \'\')"  />',
                    '<input class="form-control text-right" name="input2" oninput="this.value = this.value.replace(/[^0-9.]/g, \'\')"  />',
                    self.newTable2Tool(),
                    '<input class="form-control" name="input2" />',
                    '<button class="btn btn-danger">ลบ</button>',
                    '',
                ]).draw(false);
            }

            this.newTable2Tool = function () {
                var r = '<select class="form-control" name="input2">';
                for (var i = 0; i < dataApi5.length; i++) {
                    r += '<option value="' + dataApi5[i].id + '">' + dataApi5[i].measuringToolName + ' (' + dataApi5[i].measuringToolId + ')</option>';
                }
                r += '</select >';
                return r;
            }

            this.newDataTable3 = function () {
                table3.row.add([
                    '<input class="form-control" name="input3" />',
                    self.newTable3Tool(),
                    '<input class="form-control" name="input3" />',
                    '<button class="btn btn-danger">ลบ</button>',
                    '',
                ]).draw(false);
            }

            this.newTable3Tool = function () {
                var r = '<select class="form-control" name="input3">';
                for (var i = 0; i < dataApi5.length; i++) {
                    r += '<option value="' + dataApi5[i].id + '">' + dataApi5[i].measuringToolName + ' (' + dataApi5[i].measuringToolId + ')</option>';
                }
                r += '</select >';
                return r;
            }

            this.newDataTable4 = function () {
                table4.row.add([
                    '<input class="form-control" name="input2" />',
                    '<input class="form-control text-right" name="input2" oninput="this.value = this.value.replace(/[^0-9.]/g, \'\')"  />',
                    '<input class="form-control text-right" name="input2" oninput="this.value = this.value.replace(/[^0-9.]/g, \'\')"  />',
                    self.newTable4Tool(),
                    '<input class="form-control" name="input2" />',
                    '<button class="btn btn-danger">ลบ</button>',
                    '',
                ]).draw(false);
            }

            this.newTable4Tool = function () {
                var r = '<select class="form-control" name="input2">';
                for (var i = 0; i < dataApi5.length; i++) {
                    r += '<option value="' + dataApi5[i].id + '">' + dataApi5[i].measuringToolName + ' (' + dataApi5[i].measuringToolId + ')</option>';
                }
                r += '</select >';
                return r;
            }

            this.newDataTable5 = function () {
                table5.row.add([
                    '<input class="form-control" name="input3" />',
                    self.newTable5Tool(),
                    '<input class="form-control" name="input3" />',
                    '<button class="btn btn-danger">ลบ</button>',
                    '',
                ]).draw(false);
            }

            this.newTable5Tool = function () {
                var r = '<select class="form-control" name="input3">';
                for (var i = 0; i < dataApi5.length; i++) {
                    r += '<option value="' + dataApi5[i].id + '">' + dataApi5[i].measuringToolName + ' (' + dataApi5[i].measuringToolId + ')</option>';
                }
                r += '</select >';
                return r;
            }

            this.clickModalSave1 = function () {
                var r = '';
                var data1 = document.getElementsByName('input1')
                var data2 = document.getElementsByName('input2')
                var data3 = document.getElementsByName('input3')

                var split1 = $('#select2Data3 option:selected').text().split(' | ');


                if ($('#select2Data2').val() == '') {
                    r = 'กรุณาเลือก Type';
                }

                if (data1[3].value == '') {
                    r = 'กรุณาระบุ RoHS Version';
                }

                if (table2.data().length == 0) {
                    r = 'กรุณาเพิ่มข้อมูลการวัดระยะ';
                }

                if (table3.data().length == 0) {
                    r = 'กรุณาเพิ่มข้อมูลสภาพภายนอก';
                }

                if (r == "") {
                    dataSeva1 = {
                        createBy: "3605",
                        createDate: "",//วันที่
                        docType: 1,
                        id: 0,
                        active: data1[5].checked,
                        itemId: split1[0],
                        itemName: split1[1],
                        itemType: $('#select2Data2 option:selected').text(),
                        qA_InspecTemplate_HeaderImageId: $('#select2Data1').val(),//image
                        roHS_Version: data1[3].value,
                        qA_InspecTemplate_Topics: [],
                    }
                    for (var i = 0; i < table2.data().length; i++) {
                        if (data2[i * 5 + 0].value == '') {
                            r = 'กรุณากรอกข้อมูลให้ครบ';
                        }
                        dataSeva1.qA_InspecTemplate_Topics[dataSeva1.qA_InspecTemplate_Topics.length] = {
                            createBy: "3605",
                            createDate: "",//วันที่
                            groupId: 1,// 1,2
                            groupLineNumber: i + 1,
                            id: 0,
                            lastModifyBy: null,//new ไม่มี
                            lastModifyDate: null,//new ไม่มี
                            qA_InspecTemplate_Header: null,//new ไม่มี
                            qA_InspecTemplate_HeaderId: 0,
                            topicDetail: data2[i * 5 + 0].value,
                            min: data2[i * 5 + 1].value,
                            max: data2[i * 5 + 2].value,
                            qA_InspecMeasuring_ToolId: data2[i * 5 + 3].value,
                            remark: data2[i * 5 + 4].value,
                        }
                    }

                    for (var i = 0; i < table3.data().length; i++) {
                        if (data3[i * 3 + 0].value == '') {
                            r = 'กรุณากรอกข้อมูลให้ครบ';
                        }
                        dataSeva1.qA_InspecTemplate_Topics[dataSeva1.qA_InspecTemplate_Topics.length] = {
                            createBy: "3605",
                            createDate: "",//วันที่
                            groupId: 2,// 1,2
                            groupLineNumber: i + 1,
                            id: 0,
                            lastModifyBy: null,//new ไม่มี
                            lastModifyDate: null,//new ไม่มี
                            qA_InspecTemplate_Header: null,//new ไม่มี
                            qA_InspecTemplate_HeaderId: 0,
                            min: null,
                            max: null,
                            topicDetail: data3[i * 3 + 0].value,
                            qA_InspecMeasuring_ToolId: data3[i * 3 + 1].value,
                            remark: data3[i * 3 + 2].value,
                        }
                    }

                    if (r == '') {
                        var data4 = _.contains(_.pluck(dataApi1, 'itemId'), dataSeva1.itemId)
                        if (data4) {
                            $('#modalSave1').modal('show');
                        } else {
                            $('#modalSave2').modal('show');
                        }
                    } else {
                        self.messageData = r;
                        $('#modalWarn').modal('show');
                    }
                } else {
                    self.messageData = r;
                    $('#modalWarn').modal('show');
                }
            }

            this.clickModalSave2 = function () {
                var r = '';
                var data1 = document.getElementsByName('input4')
                var data2 = document.getElementsByName('input2')
                var data3 = document.getElementsByName('input3')

                if ($('#select2Data2').val() == '') {
                    r = 'กรุณาเลือก Type';
                }

                if (data1[3].value == '') {
                    r = 'กรุณาระบุ RoHS Version';
                }

                if (table4.data().length == 0) {
                    r = 'กรุณาเพิ่มข้อมูลการวัดระยะ';
                }

                if (table5.data().length == 0) {
                    r = 'กรุณาเพิ่มข้อมูลสภาพภายนอก';
                }

                if (r == "") {
                    dataSeva1 = {
                        createBy: "3605",
                        createDate: "",//วันที่
                        docType: 1,
                        id: dataApi6.id,
                        active: data1[5].checked,
                        itemId: data1[1].value,
                        itemName: data1[2].value,
                        itemType: data1[0].value,
                        qA_InspecTemplate_HeaderImageId: $('#select2Data4').val(),//image
                        roHS_Version: data1[3].value,
                        qA_InspecTemplate_Topics: [],
                    }
                    for (var i = 0; i < table4.data().length; i++) {
                        if (data2[i * 5 + 0].value == '') {
                            r = 'กรุณากรอกข้อมูลให้ครบ';
                        }
                        var id = 0;
                        if (table4.row(i).data()[6] != '') {
                            id = table4.row(i).data()[6];
                        }

                        dataSeva1.qA_InspecTemplate_Topics[dataSeva1.qA_InspecTemplate_Topics.length] = {
                            createBy: "3605",
                            createDate: "",//วันที่
                            groupId: 1,// 1,2
                            groupLineNumber: i + 1,
                            id: id,
                            lastModifyBy: null,//new ไม่มี
                            lastModifyDate: null,//new ไม่มี
                            qA_InspecTemplate_Header: null,//new ไม่มี
                            qA_InspecTemplate_HeaderId: 0,
                            topicDetail: data2[i * 5 + 0].value,
                            min: data2[i * 5 + 1].value,
                            max: data2[i * 5 + 2].value,
                            qA_InspecMeasuring_ToolId: data2[i * 5 + 3].value,
                            remark: data2[i * 5 + 4].value,
                        }
                    }

                    for (var i = 0; i < table5.data().length; i++) {
                        if (data3[i * 3 + 0].value == '') {
                            r = 'กรุณากรอกข้อมูลให้ครบ';
                        }
                        var id = 0;
                        if (table5.row(i).data()[4] != '') {
                            id = table5.row(i).data()[4];
                        }
                        dataSeva1.qA_InspecTemplate_Topics[dataSeva1.qA_InspecTemplate_Topics.length] = {
                            createBy: "3605",
                            createDate: "",//วันที่
                            groupId: 2,// 1,2
                            groupLineNumber: i + 1,
                            id: id,
                            lastModifyBy: null,//new ไม่มี
                            lastModifyDate: null,//new ไม่มี
                            qA_InspecTemplate_Header: null,//new ไม่มี
                            qA_InspecTemplate_HeaderId: 0,
                            min: null,
                            max: null,
                            topicDetail: data3[i * 3 + 0].value,
                            qA_InspecMeasuring_ToolId: data3[i * 3 + 1].value,
                            remark: data3[i * 3 + 2].value,
                        }
                    }

                    if (r == '') {
                        var data4 = _.contains(_.pluck(dataApi1, 'itemId'), dataSeva1.itemId)
                        if (data4) {
                            $('#modalSave1').modal('show');
                        } else {
                            $('#modalSave2').modal('show');
                        }
                    } else {
                        self.messageData = r;
                        $('#modalWarn').modal('show');
                    }
                } else {
                    self.messageData = r;
                    $('#modalWarn').modal('show');
                }
            }

            this.clickSave = function () {
                $('#modalSave1').modal('hide');
                $('#modalSave2').modal('hide');
                $('#modalNewTemplate').modal('hide');
                $('#modalEditTemplate').modal('hide');

                var d = new Date();
                dataSeva1.createDate = d.toISOString();
                for (var i = 0; i < dataSeva1.qA_InspecTemplate_Topics.length; i++) {
                    dataSeva1.qA_InspecTemplate_Topics[i].createDate = d.toISOString();
                }

                self.postDataApi1();
            }

            this.postDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var data = JSON.stringify(dataSeva1);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/TemplateHeader/'
                }).then(function (response) {
                    self.getDataApi1();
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

            this.editDataTemplate = function () {
                var input4 = document.getElementsByName('input4')
                input4[0].value = dataApi6.itemType;
                input4[1].value = dataApi6.itemId;
                input4[2].value = dataApi6.itemName;
                input4[3].value = dataApi6.roHS_Version;
                input4[5].value = dataApi6.active;
                self.reData();

                self.select2Data4();
                $('#select2Data4').val(dataApi6.qA_InspecTemplate_HeaderImageId);
                self.getDataApi3_2();
                self.dataTable4();
                self.dataTable5();

                $('#modalEditTemplate').modal({
                    backdrop: 'static',
                    keyboard: false,
                });
            }

            this.dataTable4 = function () {
                var data1 = _.where(dataApi6.qA_InspecTemplate_Topics, { 'groupId': 1 })
                table4.clear().draw();
                var dataTable4 = [];
                for (var i = 0; i < data1.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable2(data1[i], i, 0);
                    col[1] = self.returnDataTable2(data1[i], i, 1);
                    col[2] = self.returnDataTable2(data1[i], i, 2);
                    col[3] = self.returnDataTable2(data1[i], i, 4);
                    col[4] = self.returnDataTable2(data1[i], i, 3);
                    col[5] = '<button class="btn btn-danger">ลบ</button>';
                    col[6] = data1[i].id;
                    dataTable4[i] = col;
                }
                table4.rows.add(dataTable4).draw();
            }

            this.dataTable5 = function () {
                var data1 = _.where(dataApi6.qA_InspecTemplate_Topics, { 'groupId': 2 })
                table5.clear().draw();
                var dataTable5 = [];
                for (var i = 0; i < data1.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable3(data1[i], i, 0);
                    col[1] = self.returnDataTable3(data1[i], i, 2);
                    col[2] = self.returnDataTable3(data1[i], i, 1);
                    col[3] = '<button class="btn btn-danger">ลบ</button>';
                    col[4] = data1[i].id;
                    dataTable5[i] = col;
                }
                table5.rows.add(dataTable5).draw();
            }

            this.clickDelete = function () {
                self.deleteDataApi1();
            }

            this.deleteDataApi1 = function () {
                $http({
                    method: "DELETE",
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/TemplateTopic/' + variable1.id2
                }).then(function (response) {
                    if (variable1.table == "table2") {
                        table4.row(variable1.tr).remove().draw();
                    } else if (variable1.table == "table3") {
                        table5.row(variable1.tr).remove().draw();
                    }
                    $('#modalDelete').modal('hide');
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

            this.reData = function () {
                self.showData1 = {
                    'id': 0,
                    'docType': 1,
                    'itemType': '',
                    'itemId': '',
                    'itemName': '',
                    'roHS_Version': '',
                    'active': true,
                    'createBy': '',
                    'createDate': '',
                    'qA_InspecTemplate_HeaderImageId': 1,
                    'qA_InspecTemplate_Topics': []
                }
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button type="button" class="btn btn-warning" style="padding: 0px 5px"><i class="fa-solid fa-pen"></i> Edit</button>';
                        break;
                    case 2:
                        if (data.active) {
                            r = '<div class="badge bg-success" style="font-size: 100%;">Active</div>';
                        }
                        break;
                    case 6:
                        if (data.lastModifyDate != null) {
                            r = returnDate(data.lastModifyDate, 0)
                        } else {
                            r = returnDate(data.createDate, 0)
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.topicDetail != null) {
                            r = '<input class="form-control" name="input2" value="' + data.topicDetail + '" />';
                        } else {
                            r = '<input class="form-control" name="input2" />';
                        }
                        break;
                    case 1:
                        if (data.min != null) {
                            r = '<input class="form-control text-right" name="input2" oninput="this.value = this.value.replace(/[^0-9.]/g, \'\')" value="' + data.min + '"  />';
                        } else {
                            r = '<input class="form-control text-right" name="input2" oninput="this.value = this.value.replace(/[^0-9.]/g, \'\')" />';
                        }
                        break;
                    case 2:
                        if (data.max != null) {
                            r = '<input class="form-control text-right" name="input2" oninput="this.value = this.value.replace(/[^0-9.]/g, \'\')" value="' + data.max + '"  />';
                        } else {
                            r = '<input class="form-control text-right" name="input2" oninput="this.value = this.value.replace(/[^0-9.]/g, \'\')" />';
                        }
                        break;
                    case 3:
                        if (data.remark != null) {
                            r = '<input class="form-control" name="input2" value="' + data.remark + '" />';
                        } else {
                            r = '<input class="form-control" name="input2" />';
                        }
                        break;
                    case 4:
                        var r = '<select class="form-control" name="input2">';
                        for (var i = 0; i < dataApi5.length; i++) {
                            if (dataApi5[i].id == data.qA_InspecMeasuring_ToolId) {
                                r += '<option value="' + dataApi5[i].id + '" selected>' + dataApi5[i].measuringToolName + ' (' + dataApi5[i].measuringToolId + ')</option>';
                            }
                            else {
                                r += '<option value="' + dataApi5[i].id + '">' + dataApi5[i].measuringToolName + ' (' + dataApi5[i].measuringToolId + ')</option>';
                            }

                        }
                        r += '</select >';
                        break;


                }
                return r;
            }

            this.returnDataTable3 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.topicDetail != null) {
                            r = '<input class="form-control" name="input3" value="' + data.topicDetail + '" />';
                        } else {
                            r = '<input class="form-control" name="input3" />';
                        }
                        break;
                    case 1:
                        if (data.remark != null) {
                            r = '<input class="form-control" name="input3" value="' + data.remark + '" />';
                        } else {
                            r = '<input class="form-control" name="input3" />';
                        }
                        break;
                    case 2:
                        var r = '<select class="form-control" name="input3">';
                        for (var i = 0; i < dataApi5.length; i++) {
                            if (dataApi5[i].id == data.qA_InspecMeasuring_ToolId) {
                                r += '<option value="' + dataApi5[i].id + '" selected>' + dataApi5[i].measuringToolName + ' (' + dataApi5[i].measuringToolId + ')</option>';
                            }
                            else {
                                r += '<option value="' + dataApi5[i].id + '">' + dataApi5[i].measuringToolName + ' (' + dataApi5[i].measuringToolId + ')</option>';
                            }

                        }
                        r += '</select >';
                        break;


                }
                return r;
            }

            $('#select2Data1').on('change', '', function () {
                self.getDataApi3_1();
            });

            $('#select2Data4').on('change', '', function () {
                self.getDataApi3_2();
            });

            $('#select2Data2').on('change', '', function () {
                var input1 = document.getElementsByName('input1')
                if ($('#select2Data2').val() != '') {
                    input1[1].disabled = false;
                    self.getDataApi5();
                } else {
                    $("#select2Data3").empty();
                    input1[2].value = "";
                    input1[1].disabled = true;
                }
            });

            $('#select2Data3').on('change', '', function () {
                var input1 = document.getElementsByName('input1')
                var split1 = $('#select2Data3 option:selected').text().split(' | ');
                input1[2].value = split1[1];
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var JsonText = JSON.parse(data[7]);
                variable1.id1 = JsonText.id;
                self.getDataApi7();
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(6) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data1 = table2.row(index).data();
                table2.row($(this).parents('tr')).remove().draw();
            });

            $('#table3 tbody').on('click', 'tr td:nth-of-type(4) button', function () {
                var index = table3.row($(this).parents('tr')).index();
                var data1 = table3.row(index).data();
                table3.row($(this).parents('tr')).remove().draw();
            });

            $('#table4 tbody').on('click', 'tr td:nth-of-type(6) button', function () {
                var index = table4.row($(this).parents('tr')).index();
                var data1 = table4.row(index).data();
                if (data1[6] != '') {
                    variable1.id2 = data[7];
                    variable1.tr = $(this).parents('tr');
                    variable1.table = 'table2';
                    $('#modalDelete').modal('show');
                } else {
                    table4.row($(this).parents('tr')).remove().draw();
                }
            });

            $('#table5 tbody').on('click', 'tr td:nth-of-type(4) button', function () {
                var index = table5.row($(this).parents('tr')).index();
                var data1 = table5.row(index).data();
                if (data1[4] != '') {
                    variable1.id2 = data[5];
                    variable1.tr = $(this).parents('tr');
                    variable1.table = 'table3';
                    $('#modalDelete').modal('show');
                } else {
                    table5.row($(this).parents('tr')).remove().draw();
                }
            });

            self.getDataApi6();

        }]);


