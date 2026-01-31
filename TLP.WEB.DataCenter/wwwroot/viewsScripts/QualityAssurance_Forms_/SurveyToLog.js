// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var loop1 = 0;
            var dataGetApi1a2 = [];
            var dataGetApi3a4 = [];
            var dataGetApi5a6 = [];
            var sendDataPost1 = {};

            var dataGet = {
                "inspecIdGetApi3": "",
                "templateProductGetApi3": "",
                "identifiStockIdPostApi1": '',
                "quantityPostApi1": '',
            };

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([1, 2, 3, 4, 5, 6, 9], i);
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
                    { 'targets': [9], "type": "date-uk" },
                    { 'targets': [10], "visible": false },
                ],
                "order": [[1, "asc"]],
                "ordering": true,
                "orderCellsTop": true,
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                "columnDefs": [
                    { 'targets': [0], 'width': '5%' },
                    { 'targets': [1], 'width': '17.5%' },
                    { 'targets': [2], 'width': '5%' },
                    { 'targets': [3], 'width': '5%' },
                    { 'targets': [4], 'width': '17.5%' },
                    { 'targets': [5], 'width': '10%' },
                    { 'targets': [6], 'width': '10%' },
                    { 'targets': [7], 'width': '10%' },
                    { 'targets': [8], 'width': '10%' },
                    { 'targets': [9], 'width': '10%' },
                ],
                "ordering": false,
                "pageLength": -1,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            var table3 = $("#table3").DataTable({
                "columnDefs": [
                    { 'targets': [0], 'width': '5%' },
                    { 'targets': [1], 'width': '27.5%' },
                    { 'targets': [2], 'width': '17.5%' },
                    { 'targets': [3], 'width': '10%' },
                    { 'targets': [4], 'width': '10%' },
                    { 'targets': [5], 'width': '10%' },
                    { 'targets': [6], 'width': '10%' },
                    { 'targets': [7], 'width': '10%' },
                ],
                "ordering": false,
                "pageLength": -1,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            var table4 = $("#table4").DataTable({
                "columnDefs": [
                    { 'targets': [0], 'width': '5%' },
                    { 'targets': [1], 'width': '45%' },
                    { 'targets': [2], 'width': '10%' },
                    { 'targets': [3], 'width': '10%' },
                    { 'targets': [4], 'width': '10%' },
                    { 'targets': [5], 'width': '10%' },
                    { 'targets': [6], 'width': '10%' },
                ],
                "ordering": false,
                "pageLength": -1,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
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

            this.dataShow = {
                'itemType': '',
                'itemID': '',
                'itemName': '',
                'roHSVersion': '',
                'imageBase64': '',
            };

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickSearch1 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi1();
            }

            this.clickSearch2 = function () {
                if (document.getElementById('stockID').value != "") {
                    document.getElementById("divLoading").style.display = "block";
                    self.getDataApi2();
                }
            }

            this.getDataApi1 = function () {
                var fDate = document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var tDate = document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetIncomingInspecByDate/1/' + fDate + '/' + tDate,
                }).then(function (response) {
                    dataGetApi1a2 = [];
                    dataGetApi1a2 = response.data;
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

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetIncomingInspecByIdentifiedStockId/1/' + document.getElementById('stockID').value,
                }).then(function (response) {
                    dataGetApi1a2 = [];
                    dataGetApi1a2 = response.data;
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
                for (var i = 0; i < dataGetApi1a2.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable1(dataGetApi1a2[i], i, 0);
                    col[1] = dataGetApi1a2[i].inspecId;
                    col[2] = dataGetApi1a2[i].supplierId;
                    col[3] = dataGetApi1a2[i].supplierName;
                    col[4] = dataGetApi1a2[i].productId;
                    col[5] = dataGetApi1a2[i].productName;
                    col[6] = dataGetApi1a2[i].identifiedStockId;
                    col[7] = returnNumber(dataGetApi1a2[i].lotSize, 7);
                    col[8] = returnNumber(dataGetApi1a2[i].inspecQty, 7);
                    col[9] = dataGetApi1a2[i].inspecDate;
                    col[10] = JSON.stringify(dataGetApi1a2[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.getDataApi3 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/InspecActualData/GetInspecTemplate/' + dataGet.inspecIdGetApi3 + '/' + dataGet.templateProductGetApi3
                }).then(function (response) {
                    if (response.data != "") {
                        dataGetApi3a4 = [];
                        dataGetApi3a4 = response.data[0];
                        self.getDataApi4();
                    } else {
                        $(table1.row(dataGet.indexGetApi3).node()).css('background-color', '#b5f7b5');
                    }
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

            this.getDataApi4 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/InspecImage/FindByImage/' + dataGetApi3a4.qA_InspecTemplate_HeaderImageId,
                }).then(function (response) {
                    dataGetApi3a4.qA_InspecTemplate_HeaderImage = response.data[0].imageBase64;
                    self.htmlShow1();
                    $('#modalTemplateView').modal('show');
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

            this.htmlShow1 = function () {
                self.dataShow.itemType = dataGetApi3a4.itemType;
                self.dataShow.itemID = dataGetApi3a4.itemId;
                self.dataShow.itemName = dataGetApi3a4.itemName;
                self.dataShow.roHSVersion = dataGetApi3a4.roHS_Version;
                self.dataShow.imageBase64 = dataGetApi3a4.qA_InspecTemplate_HeaderImage;
                loop1 = 0;
                self.dataTable2();
                self.dataTable3();
                self.dataTable4();
            };

            this.dataTable2 = function () {
                var d = _.where(dataGetApi3a4.qA_InspecActual_TopicDatas, { groupId: 1 });
                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < d.length; i++) {
                    var col = [];
                    col[0] = d[i].groupLineNumber;
                    col[1] = d[i].topicDetail;
                    col[2] = d[i].min;
                    col[3] = d[i].max;
                    col[4] = self.returnDataTable2t4(d[i], i, 0);
                    col[5] = self.returnDataTable2t4(d[i], i, 1);
                    col[6] = self.returnDataTable2t4(d[i], i, 1);
                    col[7] = self.returnDataTable2t4(d[i], i, 1);
                    col[8] = self.returnDataTable2t4(d[i], i, 1);
                    col[9] = self.returnDataTable2t4(d[i], i, 1);
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw();
            }

            this.dataTable3 = function () {
                var d = _.where(dataGetApi3a4.qA_InspecActual_TopicDatas, { groupId: 2 });
                table3.clear().draw();
                var dataTable3 = [];
                for (var i = 0; i < d.length; i++) {
                    var col = [];
                    col[0] = d[i].groupLineNumber;
                    col[1] = d[i].topicDetail;
                    col[2] = self.returnDataTable2t4(d[i], i, 0);
                    col[3] = self.returnDataTable2t4(d[i], i, 1);
                    col[4] = self.returnDataTable2t4(d[i], i, 1);
                    col[5] = self.returnDataTable2t4(d[i], i, 1);
                    col[6] = self.returnDataTable2t4(d[i], i, 1);
                    col[7] = self.returnDataTable2t4(d[i], i, 1);
                    dataTable3[i] = col;
                }
                table3.rows.add(dataTable3).draw();
            }

            this.dataTable4 = function () {
                var d = _.where(dataGetApi3a4.qA_InspecActual_TopicDatas, { groupId: 3 });
                table4.clear().draw();
                var dataTable4 = [];
                for (var i = 0; i < d.length; i++) {
                    var col = [];
                    col[0] = d[i].groupLineNumber;
                    col[1] = d[i].topicDetail;
                    col[2] = self.returnDataTable2t4(d[i], i, 1);
                    col[3] = self.returnDataTable2t4(d[i], i, 1);
                    col[4] = self.returnDataTable2t4(d[i], i, 1);
                    col[5] = self.returnDataTable2t4(d[i], i, 1);
                    col[6] = self.returnDataTable2t4(d[i], i, 1);
                    dataTable4[i] = col;
                }
                table4.rows.add(dataTable4).draw();
            }

            this.getDataApi5 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/tool/'
                }).then(function successCallback(response) {
                    dataGetApi5a6 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        if (response.data[i].active == true) {
                            dataGetApi5a6[dataGetApi5a6.length] = response.data[i];
                        }
                    }
                    self.getDataApi6();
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

            this.getDataApi6 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ResultType'
                }).then(function successCallback(response) {
                    for (var i = 0; i < dataGetApi5a6.length; i++) {
                        var dataType = _.where(response.data, { id: dataGetApi5a6[i].qA_InspecMeasuring_ResultTypeId });
                        if (dataType[0].active == true) {
                            dataGetApi5a6[i].qA_InspecMeasuring_ResultType.qA_InspecMeasuring_ResultLists = dataType[0].qA_InspecMeasuring_ResultLists;
                        }
                    }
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

            this.clickCheckDataSave = function () {
                sendDataPost1 = {
                    "aqlQuantity": dataGetApi3a4.aqlQuantity,
                    "createBy": dataGetApi3a4.createBy,
                    "createDate": '',
                    "docType": dataGetApi3a4.docType,
                    "id": dataGetApi3a4.id,
                    "identifiStockId": dataGet.identifiStockIdPostApi1,
                    "inspecDate": dataGetApi3a4.inspecDate,
                    "itemId": dataGetApi3a4.itemId,
                    "itemName": dataGetApi3a4.itemName,
                    "itemType": dataGetApi3a4.itemType,
                    "qA_InspecActual_TopicDatas": dataGetApi3a4.qA_InspecActual_TopicDatas,
                    "qA_InspecSapIdReff": dataGetApi3a4.qA_InspecSapIdReff,
                    "qA_InspecTemplateReff": dataGetApi3a4.qA_InspecTemplateReff,
                    "qA_InspecTemplate_HeaderImage": null,
                    "qA_InspecTemplate_HeaderImageId": dataGetApi3a4.qA_InspecTemplate_HeaderImageId,
                    "quantity": dataGet.quantityPostApi1,
                    "roHS_Version": dataGetApi3a4.roHS_Version,
                    "supplierId": dataGetApi3a4.supplierId,
                    "supplierName": dataGetApi3a4.supplierName,
                    "systemGen": dataGetApi3a4.systemGen,
                };
                var d = document.getElementsByName('dataInput')
                var i = 0;
                var l1 = 0;
                var l2 = 0;
                var pass1 = true;
                var pass2 = true;
                do {
                    if (i < d.length) {
                        if (d[i].localName == "input" && (d[i].style.backgroundColor == "rgb(255, 198, 198)" || d[i].value == "")) {
                            pass1 = false;
                            pass2 = false;
                        } else {
                            switch (l2) {
                                case 0:
                                    sendDataPost1.qA_InspecActual_TopicDatas[l1].value_1 = d[i].value
                                    l2++;
                                    break;
                                case 1:
                                    sendDataPost1.qA_InspecActual_TopicDatas[l1].value_2 = d[i].value
                                    l2++;
                                    break;
                                case 2:
                                    sendDataPost1.qA_InspecActual_TopicDatas[l1].value_3 = d[i].value
                                    l2++;
                                    break;
                                case 3:
                                    sendDataPost1.qA_InspecActual_TopicDatas[l1].value_4 = d[i].value
                                    l2++;
                                    break;
                                case 4:
                                    sendDataPost1.qA_InspecActual_TopicDatas[l1].value_5 = d[i].value
                                    l1++;
                                    l2 = 0;
                                    break;
                            }
                        }
                        i++;
                    } else {
                        pass1 = false;
                    }
                } while (pass1)

                if (pass2) {
                    $('#modalMessSvae').modal('show');
                } else {
                    $('#modalMessWarning').modal('show');
                }
            }

            this.clickPostDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                sendDataPost1.createDate = new Date().toISOString();
                $('#modalMessSvae').modal('hide');
                document.getElementById("divModalLoading").style.display = "flex";
                self.postDataApi1();
            }

            this.postDataApi1 = function () {
                var d = JSON.stringify(sendDataPost1);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: d,
                    url: linkAPI() + '/apiTLP/InspecActualData/'
                }).then(function (response) {
                    $('#modalTemplateView').modal('hide');
                    $(table1.row(dataGet.indexGetApi3).node()).css('background-color', '#b5f7b5');
                    document.getElementById("divLoading").style.display = "none";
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
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.inspecCount == 0) {
                            r = '<button type="button" class="btn btn-primary py-0 px-1 m-1"><i class="fa-solid fa-folder-open"></i> New</button>';
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2t4 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        var d = _.where(dataGetApi5a6, { id: data.qA_InspecMeasuring_ToolId });
                        r = d[0].measuringToolName + " (" + d[0].measuringToolId + ")";
                        break;
                    case 1:
                        var d = _.where(dataGetApi5a6, { id: data.qA_InspecMeasuring_ToolId });
                        if (d[0].qA_InspecMeasuring_ResultType.typeList) {
                            r = ' <select class="form-control rounded-0 s" name="dataInput">';
                            for (var i = 0; i < d[0].qA_InspecMeasuring_ResultType.qA_InspecMeasuring_ResultLists.length; i++) {
                                r += '<option value="' + d[0].qA_InspecMeasuring_ResultType.qA_InspecMeasuring_ResultLists[i].value + '">' + d[0].qA_InspecMeasuring_ResultType.qA_InspecMeasuring_ResultLists[i].value + '</option>';
                            }
                            r += '</select >';
                        } else {
                            if (d[0].qA_InspecMeasuring_ResultType.typeDecimal_4Digit) {
                                r = '<input class="form-control rounded-0 text-right d" id="' + loop1 + '" style="background-color: #bdeaff" name="dataInput" onkeypress="return event.charCode >= 48 && event.charCode <= 57||  event.charCode == 46">';
                            }
                            if (d[0].qA_InspecMeasuring_ResultType.typeInt) {
                                r = '<input class="form-control rounded-0 text-right n" id="' + loop1 + '" style="background-color: #bdeaff" name="dataInput" onkeypress="return event.charCode >= 48 && event.charCode <= 57">';
                            }
                            if (d[0].qA_InspecMeasuring_ResultType.typeTextFree) {
                                r = '<input class="form-control rounded-0 text-right t" id="' + loop1 + '" style="background-color: #bdeaff" name="dataInput">';
                            }
                            loop1++;
                        }
                        break;
                }
                return r;
            }

            $('#radio1').on('change', '', function () {
                var input1 = document.getElementsByName('radio1');
                var input2 = document.getElementsByName('radio2');
                for (var i = 0; i < input1.length; i++) {
                    input1[i].disabled = false;
                }
                for (var i = 0; i < input2.length; i++) {
                    input2[i].disabled = true;
                    input2[i].value = "";
                }
                table1.clear().draw();
                setTimeout(function () { $scope.$apply(); }, 10);
            });

            $('#radio2').on('change', '', function () {
                var input1 = document.getElementsByName('radio1');
                var input2 = document.getElementsByName('radio2');
                for (var i = 0; i < input1.length; i++) {
                    input1[i].disabled = true;
                }
                for (var i = 0; i < input2.length; i++) {
                    input2[i].disabled = false;
                    input2[i].value = "";
                }
                input2[0].select();
                table1.clear().draw();
                setTimeout(function () { $scope.$apply(); }, 10);
            });

            $('#inputFDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputTDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                minDate: document.getElementById('inputFDate').value,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputFDate').on('change', '', function () {
                $('#inputTDate').daterangepicker({
                    autoApply: true,
                    singleDatePicker: true,
                    showDropdowns: true,
                    minDate: document.getElementById('inputFDate').value,
                    locale: {
                        format: 'DD/MM/YYYY'
                    }
                });
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#stockID').on('keyup', '', function (e) {
                if (e.keyCode == 13 && document.getElementById('stockID').value != "") {
                    self.getDataApi2();
                }
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[10]);
                document.getElementById("divLoading").style.display = "block";
                dataGet.inspecIdGetApi3 = d.inspecId;
                dataGet.templateProductGetApi3 = d.templateProduct;
                dataGet.indexGetApi3 = index;
                dataGet.quantityPostApi1 = d.lotSize;
                dataGet.identifiStockIdPostApi1 = d.identifiedStockId;
                self.getDataApi3();
            });

            $('#table2 tbody').on('keyup', '[name="dataInput"]', function (e) {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                var d = $(this).attr("class").split(' ');
                var pass = false;
                if (this.value == '') {
                    this.style.backgroundColor = "#ffc6c6";
                    pass = false;
                }
                switch (d[3]) {
                    case 'd':
                        try {
                            if (e.keyCode != 110) {
                                var d2 = eval(this.value);
                                if (parseFloat(d2) < parseFloat(data[2]) || parseFloat(d2) > parseFloat(data[3]) || this.value == '') {
                                    this.style.backgroundColor = "#ffc6c6";
                                    pass = false;
                                } else {
                                    this.value = d2;
                                    this.style.backgroundColor = "#baffca";
                                    pass = true;
                                }
                            }
                        } catch (err) {
                            this.style.backgroundColor = "#ffc6c6";
                            pass = false;
                        }
                        break;
                    case 'n':
                        if (parseFloat(this.value) < parseFloat(data[2]) || parseFloat(this.value) > parseFloat(data[3]) || this.value == '') {
                            this.style.backgroundColor = "#ffc6c6";
                            pass = false;
                        } else {
                            this.style.backgroundColor = "#baffca";
                            pass = true;
                        }
                        break;
                    case 't':
                        if (this.value == '') {
                            this.style.backgroundColor = "#ffc6c6";
                            pass = false;
                        } else {
                            this.style.backgroundColor = "#baffca";
                            pass = true;
                        }
                        break;
                }

                if (e.keyCode == 13 && pass) {
                    var d3 = document.getElementsByName('dataInput')
                    if ((parseInt(this.id) + 1) < d3.length) {
                        if (d3[parseInt(this.id) + 1].localName != "select") {
                            d3[parseInt(this.id) + 1].select();
                        }
                    }
                }
            });

            $('#table3 tbody').on('keyup', '[name="dataInput"]', function (e) {
                var d = $(this).attr("class").split(' ');
                var pass = false;
                try {
                    if (this.value == '') {
                        this.style.backgroundColor = "#ffc6c6";
                        pass = false;
                    } else {
                        if (d[3] != "t") {
                            var d2 = eval(this.value);
                        }
                    }
                } catch (err) {
                    this.style.backgroundColor = "#ffc6c6";
                    pass = false;
                }
            });

            $('#table4 tbody').on('keyup', '[name="dataInput"]', function (e) {
                var d = $(this).attr("class").split(' ');
                var pass = false;
                try {
                    if (this.value == '') {
                        this.style.backgroundColor = "#ffc6c6";
                        pass = false;
                    } else {
                        if (d[3] != "t") {
                            var d2 = eval(this.value);
                        }
                    }
                } catch (err) {
                    this.style.backgroundColor = "#ffc6c6";
                    pass = false;
                }
            });

            $('#table2 tbody').on('focusout', '[name="dataInput"]', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                var d = $(this).attr("class").split(' ');
                switch (d[3]) {
                    case 'd':
                        try {
                            var d2 = eval(this.value);
                            if (parseFloat(d2) < parseFloat(data[2]) || parseFloat(d2) > parseFloat(data[3]) || this.value == '') {
                                this.select();
                                this.style.backgroundColor = "#ffc6c6";
                            } else {
                                this.value = d2;
                                this.style.backgroundColor = "#baffca";
                            }
                        } catch (err) {
                            this.select();
                            this.style.backgroundColor = "#ffc6c6";
                        }
                        break;
                    case 'n':
                        if (parseFloat(this.value) < parseFloat(data[2]) || parseFloat(this.value) > parseFloat(data[3]) || this.value == '') {
                            this.select();
                            this.style.backgroundColor = "#ffc6c6";
                        } else {
                            this.style.backgroundColor = "#baffca";
                        }
                        break;
                    case 't':
                        if (this.value == '') {
                            this.select();
                            this.style.backgroundColor = "#ffc6c6";
                        } else {
                            this.style.backgroundColor = "#baffca";
                        }
                        break;
                }
            });

            $('#table3 tbody').on('focusout', '[name="dataInput"]', function () {
                var d = $(this).attr("class").split(' ');
                switch (d[3]) {
                    case 't':
                        if (this.value == '') {
                            this.select();
                            this.style.backgroundColor = "#ffc6c6";
                        } else {
                            this.style.backgroundColor = "#baffca";
                        }
                        break;
                }
            })

            $('#table4 tbody').on('focusout', '[name="dataInput"]', function () {
                var d = $(this).attr("class").split(' ');
                switch (d[3]) {
                    case 't':
                        if (this.value == '') {
                            this.select();
                            this.style.backgroundColor = "#ffc6c6";
                        } else {
                            this.style.backgroundColor = "#baffca";
                        }
                        break;
                }
            })

            self.getDataApi5();

        }]);