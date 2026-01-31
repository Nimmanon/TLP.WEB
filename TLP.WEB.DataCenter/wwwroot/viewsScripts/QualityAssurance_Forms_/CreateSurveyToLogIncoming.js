// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var d = new Date();
            var currentDate = d.getDate().toString().padStart(2, '0') + "/" + (d.getMonth() + 1).toString().padStart(2, '0') + "/" + d.getFullYear().toString();
            var numberDimention = 0;
            var numberAppearance = 0;
            var cssBG = '';
            var identifiStockId = '';
            var quantity = '';

            this.fDate = currentDate;
            this.tDate = currentDate;
            this.getResponseDataNew = {};
            this.imageBase64 = '';
            this.messageDataWarning = '';
            this.Dimention = [];
            this.Appearance = [];
            this.Judgement = [];

            this.OptionDataTool = {
                options: []
            };

            this.data = {
                "aqlQuantity": "",
                "createBy": "",
                "createDate": "",
                "docType": "",
                "docType": "",
                "id": "",
                "identifiStockId": "",
                "inspecDate": "",
                "itemId": "",
                "itemName": "",
                "itemType": "",
                "qA_InspecActual_TopicDatas": [],
                "qA_InspecSapIdReff": null,
                "qA_InspecTemplateReff": null,
                "qA_InspecTemplate_HeaderImage": null,
                "qA_InspecTemplate_HeaderImageId": null,
                "quantity": null,
                "roHS_Version": "",
                "supplierId": "",
                "supplierName": "",
                "systemGen": true
            };

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            var table1 = $("#table1").DataTable({
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [9], 'orderable': false, },
                    { "targets": [10,11], "visible": false },
                ],
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'ftr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            this.getDataTable = function () {
                document.getElementById("loading").style.display = "block";
                var fDate = '';
                var tDate = '';
                fDate = "/" + (self.fDate == "" ? currentDate : self.fDate.toString().replace('/', '%2F').replace('/', '%2F'));
                tDate = "/" + (self.tDate == "" ? currentDate : self.tDate.toString().replace('/', '%2F').replace('/', '%2F'));
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetIncomingInspecByDate/1' + fDate + tDate
                }).then(function (response) {
                    table1.clear().draw();
                    for (var i = 0; i < response.data.length; i++) {
                        table1.row.add([
                        /*0*/   response.data[i].inspecId,
                        /*1*/   response.data[i].supplierId,
                        /*2*/   response.data[i].supplierName,
                        /*3*/   response.data[i].productId,
                        /*4*/   response.data[i].productName,
                        /*5*/   response.data[i].identifiedStockId,
                        /*6*/   response.data[i].lotSize,
                        /*7*/   response.data[i].inspecQty,
                        /*8*/   response.data[i].inspecDate,
                        /*9*/   response.data[i].inspecCount != 0 ? "" : "<button type=\"button\" class='btn btn-primary' style='padding: 0px 5px'>New</button>",
                        /*10*/  response.data[i].inspecId,
                        /*11*/  response.data[i].templateProduct,
                        ]).draw(false);
                    }
                    document.getElementById("loading").style.display = "none";
                }, function (response) {
                    self.modalMessage.method = response.config.method;
                    self.modalMessage.url = response.config.method;
                    self.modalMessage.status = response.status;
                    self.modalMessage.statusText = response.statusText;
                    self.modalMessage.xhrStatus = response.xhrStatus;
                    self.modalMessage.data = response.data;
                    $('#modalError').modal('show');
                    document.getElementById("loading").style.display = "none";
                });
            }

            //this.getIdentifiStickId = function (n) {
            //    $http({
            //        method: 'GET',
            //        headers: {
            //            'Content-Type': 'application/json',
            //            'Accept': 'application/json',
            //            'x-csrf-token': 'fetch'
            //        },
            //        url: linkAPI() + '/apiTLP/QuerySap/GetInspecLot/' + n
            //    }).then(function successCallback(response) {
            //        identifiStockId = response.data[0].identifiedStockID;
            //        quantity = response.data[0].lotSizeQuantity
            //    }, function (response) {
            //        self.modalMessage.method = response.config.method;
            //        self.modalMessage.url = response.config.method;
            //        self.modalMessage.status = response.status;
            //        self.modalMessage.statusText = response.statusText;
            //        self.modalMessage.xhrStatus = response.xhrStatus;
            //        self.modalMessage.data = response.data;
            //        $('#modalError').modal('show');
            //        document.getElementById("loading").style.display = "none";
            //    });
            //}

            this.getDataNew = function (n, m ,o) {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/InspecActualData/GetInspecTemplate/' + n + '/' + m
                }).then(function (response) {
                    self.getResponseDataNew = {};
                    self.Dimention = [];
                    self.Appearance = [];
                    self.Judgement = [];
                    numberDimention = 0;
                    numberAppearance = 0;
                    if (response.data.length != 0) {
                        self.getResponseDataNew = response.data[0];
                        for (var i = 0; i < self.getResponseDataNew.qA_InspecActual_TopicDatas.length; i++) {
                            if (self.getResponseDataNew.qA_InspecActual_TopicDatas[i].groupId == 1) {
                                self.Dimention[numberDimention] = self.getResponseDataNew.qA_InspecActual_TopicDatas[i];
                                Object.assign(self.Dimention[numberDimention], { bgc: ['', '', '', '', ''] });
                                for (var l = 0; l < self.OptionDataTool.options.length; l++) {
                                    if (self.Dimention[numberDimention].qA_InspecMeasuring_ToolId == self.OptionDataTool.options[l].value) {
                                        self.Dimention[numberDimention].qA_InspecMeasuring_ToolId = self.OptionDataTool.options[l];
                                    }
                                }
                                if (self.Dimention[numberDimention].qA_InspecMeasuring_ToolId.ResultLists.length != 0) {
                                    self.Dimention[numberDimention].value_1 = self.Dimention[numberDimention].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                    self.Dimention[numberDimention].value_2 = self.Dimention[numberDimention].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                    self.Dimention[numberDimention].value_3 = self.Dimention[numberDimention].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                    self.Dimention[numberDimention].value_4 = self.Dimention[numberDimention].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                    self.Dimention[numberDimention].value_5 = self.Dimention[numberDimention].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                }
                                numberDimention++;
                            }

                            if (self.getResponseDataNew.qA_InspecActual_TopicDatas[i].groupId == 2) {
                                self.Appearance[numberAppearance] = self.getResponseDataNew.qA_InspecActual_TopicDatas[i];
                                Object.assign(self.Appearance[numberAppearance], { bgc: ['', '', '', '', ''] });
                                for (var l = 0; l < self.OptionDataTool.options.length; l++) {
                                    if (self.Appearance[numberAppearance].qA_InspecMeasuring_ToolId == self.OptionDataTool.options[l].value) {
                                        self.Appearance[numberAppearance].qA_InspecMeasuring_ToolId = self.OptionDataTool.options[l];
                                    }
                                }
                                if (self.Appearance[numberAppearance].qA_InspecMeasuring_ToolId.ResultLists.length != 0) {
                                    self.Appearance[numberAppearance].value_1 = self.Appearance[numberAppearance].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                    self.Appearance[numberAppearance].value_2 = self.Appearance[numberAppearance].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                    self.Appearance[numberAppearance].value_3 = self.Appearance[numberAppearance].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                    self.Appearance[numberAppearance].value_4 = self.Appearance[numberAppearance].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                    self.Appearance[numberAppearance].value_5 = self.Appearance[numberAppearance].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                }
                                numberAppearance++;
                            }

                            if (self.getResponseDataNew.qA_InspecActual_TopicDatas[i].groupId == 3) {
                                self.Judgement[0] = self.getResponseDataNew.qA_InspecActual_TopicDatas[i];
                                Object.assign(self.Judgement[0], { bgc: ['', '', '', '', ''] });
                                for (var l = 0; l < self.OptionDataTool.options.length; l++) {
                                    if (self.Judgement[0].qA_InspecMeasuring_ToolId == self.OptionDataTool.options[l].value) {
                                        self.Judgement[0].qA_InspecMeasuring_ToolId = self.OptionDataTool.options[l];
                                    }
                                }
                                if (self.Judgement[0].qA_InspecMeasuring_ToolId.ResultLists.length != 0) {
                                    self.Judgement[0].value_1 = self.Judgement[0].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                    self.Judgement[0].value_2 = self.Judgement[0].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                    self.Judgement[0].value_3 = self.Judgement[0].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                    self.Judgement[0].value_4 = self.Judgement[0].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                    self.Judgement[0].value_5 = self.Judgement[0].qA_InspecMeasuring_ToolId.ResultLists[0].value;
                                }
                            }
                        }
                        self.image(self.getResponseDataNew.qA_InspecTemplate_HeaderImageId);
                    } else {
                        self.messageDataWarning = 'ไม่มีข้อมูล Product Name ' + o + ' หรือ Inspec Id ถูกตรวจแล้ว';
                        $('#modalWarning').modal('show');
                        document.getElementById("loading").style.display = "none";
                    }
                }, function (response) {
                    self.modalMessage.method = response.config.method;
                    self.modalMessage.url = response.config.method;
                    self.modalMessage.status = response.status;
                    self.modalMessage.statusText = response.statusText;
                    self.modalMessage.xhrStatus = response.xhrStatus;
                    self.modalMessage.data = response.data;
                    $('#modalError').modal('show');
                    document.getElementById("loading").style.display = "none";
                });
            }

            this.image = function (n) {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/InspecImage/FindByImage/' + n
                }).then(function (response) {
                    self.imageBase64 = response.data[0].imageBase64;
                    $('#modalTemplateView').modal('show');
                    document.getElementById("loading").style.display = "none";
                }, function (response) {
                    self.modalMessage.method = response.config.method;
                    self.modalMessage.url = response.config.method;
                    self.modalMessage.status = response.status;
                    self.modalMessage.statusText = response.statusText;
                    self.modalMessage.xhrStatus = response.xhrStatus;
                    self.modalMessage.data = response.data;
                    $('#modalError').modal('show');
                    document.getElementById("loading").style.display = "none";
                });
            }

            this.GetData_Tool = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/tool/'
                }).then(function successCallback(response) {
                    var n = 0;
                    for (var i = 0; i < response.data.length; i++) {
                        if (response.data[i].active == true) {
                            self.OptionDataTool.options[n] = { 'value': '', 'text': '', 'ResultTypeId': '', 'Type': '', 'ResultLists': [] };
                            self.OptionDataTool.options[n].value = response.data[i].id;
                            self.OptionDataTool.options[n].text = response.data[i].measuringToolName + ' (' + response.data[i].measuringToolId + ')';
                            self.OptionDataTool.options[n].ResultTypeId = response.data[i].qA_InspecMeasuring_ResultTypeId;
                            n++;
                        }
                    }
                    self.GetData_Type();
                }, function (response) {
                    self.modalMessage.method = response.config.method;
                    self.modalMessage.url = response.config.method;
                    self.modalMessage.status = response.status;
                    self.modalMessage.statusText = response.statusText;
                    self.modalMessage.xhrStatus = response.xhrStatus;
                    self.modalMessage.data = response.data;
                    $('#modalError').modal('show');
                    document.getElementById("loading").style.display = "none";
                });
            }

            this.GetData_Type = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ResultType'
                }).then(function successCallback(response) {
                    for (var i = 0; i < self.OptionDataTool.options.length; i++) {
                        for (var l = 0; l < response.data.length; l++) {
                            if (self.OptionDataTool.options[i].ResultTypeId == response.data[l].id) {
                                if (response.data[l].typeInt == true || response.data[l].typeDecimal_4Digit == true) {
                                    self.OptionDataTool.options[i].Type = 0;
                                }
                                if (response.data[l].typeTextFree == true) {
                                    self.OptionDataTool.options[i].Type = 1;
                                }
                                if (response.data[l].typeList == true) {
                                    self.OptionDataTool.options[i].Type = 2;
                                }
                                self.OptionDataTool.options[i].ResultLists = response.data[l].qA_InspecMeasuring_ResultLists
                            }
                        }
                    }
                    self.getDataTable();
                }, function (response) {
                    self.modalMessage.method = response.config.method;
                    self.modalMessage.url = response.config.method;
                    self.modalMessage.status = response.status;
                    self.modalMessage.statusText = response.statusText;
                    self.modalMessage.xhrStatus = response.xhrStatus;
                    self.modalMessage.data = response.data;
                    $('#modalError').modal('show');
                    document.getElementById("loading").style.display = "none";
                });
            }

            this.keyEvent = function (event) {
                var id = event.path[0].id
                var name = ['', 0]
                name[0] = id.substr(0, (id.length - 1))
                name[1] = parseInt(id.substr(-1)) + 1
                var key = event.keyCode;
                if (key == 13 && name[1] <= 5) {
                    document.getElementById(name[0] + name[1].toString()).focus()
                }
            }

            this.divChangeItemValueDimention = function (d, min, max, n, m) {
                if (d >= min && d <= max) {
                    self.Dimention[m].bgc[n] = { "background-color": "green", "color": "white" };
                }
                else if (d == null) {
                    self.Dimention[m].bgc[n] = { "background-color": "white", "color": "black" };
                }
                else {
                    self.Dimention[m].bgc[n] = { "background-color": "red", "color": "white" };
                }
            }

            this.divChangeItemValueAppearance = function (d, min, max, n, m) {
                if (d >= min && d <= max) {
                    self.Appearance[m].bgc[n] = { "background-color": "green", "color": "white" };
                }
                else if (d == null) {
                    self.Appearance[m].bgc[n] = { "background-color": "white", "color": "black" };
                }
                else {
                    self.Appearance[m].bgc[n] = { "background-color": "red", "color": "white" };
                }
            }

            this.divChangeItemValueJudgement = function (d, min, max, n, m) {
                if (d >= min && d <= max) {
                    self.Judgement[m].bgc[n] = { "background-color": "green", "color": "white" };
                }
                else if (d == null) {
                    self.Judgement[m].bgc[n] = { "background-color": "white", "color": "black" };
                }
                else {
                    self.Judgement[m].bgc[n] = { "background-color": "red", "color": "white" };
                }
            }

            this.GetReportData = function () {
                //window.location.replace("/viewsReport/R_Inspecion_Incoming_Temp.html?Njc="); 46
                window.open('/viewsReport/R_Inspecion_Incoming_Temp.html?Njc=', '_blank');
            }

            this.GetReportDataFull = function () {
                //window.location.replace("/viewsReport/R_Inspecion_Incoming_Temp.html?Njc="); 10
                window.open('/viewsReport/R_Inspecion_Incoming_Actual.html?MTA=', '_blank');
            }

            this.clickGetDataSave = function () {
                var v = '';
                self.data = {
                    "aqlQuantity":"",
                    "createBy": "",
                    "createDate": "",
                    "docType": "",
                    "id": "",
                    "identifiStockId": identifiStockId,
                    "inspecDate": "",
                    "itemId": "",
                    "itemName": "",
                    "itemType": "",
                    "qA_InspecActual_TopicDatas": [],
                    "qA_InspecSapIdReff": null,
                    "qA_InspecTemplateReff": null,
                    "qA_InspecTemplate_HeaderImage": null,
                    "qA_InspecTemplate_HeaderImageId": null,
                    "quantity": quantity,
                    "roHS_Version": "",
                    "supplierId": "",
                    "supplierName": "",
                    "systemGen": true
                };
                self.data.aqlQuantity = self.getResponseDataNew.aqlQuantity
                self.data.createBy = self.getResponseDataNew.createBy;
                self.data.createDate = self.getResponseDataNew.createDate;
                self.data.docType = self.getResponseDataNew.docType;
                self.data.id = self.getResponseDataNew.id;
                self.data.inspecDate = self.getResponseDataNew.inspecDate;
                self.data.itemId = self.getResponseDataNew.itemId;
                self.data.itemName = self.getResponseDataNew.itemName;
                self.data.itemType = self.getResponseDataNew.itemType;
                self.data.qA_InspecSapIdReff = self.getResponseDataNew.qA_InspecSapIdReff;
                self.data.qA_InspecTemplateReff = self.getResponseDataNew.qA_InspecTemplateReff;
                self.data.qA_InspecTemplate_HeaderImageId = self.getResponseDataNew.qA_InspecTemplate_HeaderImageId;
                self.data.roHS_Version = self.getResponseDataNew.roHS_Version;
                self.data.supplierId = self.getResponseDataNew.supplierId;
                self.data.supplierName = self.getResponseDataNew.supplierName;
                self.data.systemGen = self.getResponseDataNew.systemGen;

                for (var i = 0; i < self.Dimention.length; i++) {
                    delete self.Dimention[i].bgc;
                    self.data.qA_InspecActual_TopicDatas[i] = self.Dimention[i];
                    self.data.qA_InspecActual_TopicDatas[i].qA_InspecMeasuring_ToolId = self.data.qA_InspecActual_TopicDatas[i].qA_InspecMeasuring_ToolId.value;
                    if (self.Dimention[i].value_1 == null || self.Dimention[i].value_2 == null || self.Dimention[i].value_3 == null || self.Dimention[i].value_4 == null || self.Dimention[i].value_5 == null) {
                        v = 'กรุณาระบุข้อมูลให้ครบ'
                    }
                }

                for (var i = 0; i < self.Appearance.length; i++) {
                    delete self.Appearance[i].bgc;
                    self.data.qA_InspecActual_TopicDatas[self.Dimention.length + i] = self.Appearance[i];
                    self.data.qA_InspecActual_TopicDatas[self.Dimention.length + i].qA_InspecMeasuring_ToolId = self.data.qA_InspecActual_TopicDatas[self.Dimention.length + i].qA_InspecMeasuring_ToolId.value;
                    if (self.Appearance[i].value_1 == null || self.Appearance[i].value_2 == null || self.Appearance[i].value_3 == null || self.Appearance[i].value_4 == null || self.Appearance[i].value_5 == null) {
                        v = 'กรุณาระบุข้อมูลให้ครบ'
                    }
                }

                delete self.Judgement[0].bgc;
                self.data.qA_InspecActual_TopicDatas[self.Dimention.length + self.Appearance.length] = self.Judgement[0];
                self.data.qA_InspecActual_TopicDatas[self.Dimention.length + self.Appearance.length].qA_InspecMeasuring_ToolId = self.data.qA_InspecActual_TopicDatas[self.Dimention.length + self.Appearance.length].qA_InspecMeasuring_ToolId.value;
                if (self.Judgement[0].value_1 == null || self.Judgement[0].value_2 == null || self.Judgement[0].value_3 == null || self.Judgement[0].value_4 == null || self.Judgement[0].value_5 == null) {
                    v = 'กรุณาระบุข้อมูลให้ครบ'
                }
                
                if (v == '') {
                    $('#modalSave').modal('show');
                } else {
                    self.messageDataWarning = v;
                    $('#modalWarning').modal('show');
                }
            }

            this.clickSave = function () {
                document.getElementById("loading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: self.data,
                    url: linkAPI() + '/apiTLP/InspecActualData/'
                }).then(function (response) {
                    $('#modalSave').modal('hide');
                    $('#modalTemplateView').modal('hide');
                    cssBG.css('background-color', "#b5f7b5");
                    document.getElementById("loading").style.display = "none";
                }, function (response) {
                    self.modalMessage.method = response.config.method;
                    self.modalMessage.url = response.config.method;
                    self.modalMessage.status = response.status;
                    self.modalMessage.statusText = response.statusText;
                    self.modalMessage.xhrStatus = response.xhrStatus;
                    self.modalMessage.data = response.data;
                    $('#modalError').modal('show');
                    document.getElementById("loading").style.display = "none";
                });
            }

            $('#reservation').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            },
                function (start, end, label) {
                    self.fDate = start.format('DD/MM/YYYY');
                    self.tDate = end.format('DD/MM/YYYY');
                }
            );

            $('#table1 tbody').on('click', 'tr td:nth-of-type(10) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                cssBG = $(this).parents('tr');
                //table1.row(index).css("background-color", "#ff9797");
                document.getElementById("loading").style.display = "block";
                //self.getIdentifiStickId(data[10]);
                identifiStockId = data[5]
                quantity = data[6]
                self.getDataNew(data[10], data[11],data[4]);
            });

            self.GetData_Tool();
        }]);