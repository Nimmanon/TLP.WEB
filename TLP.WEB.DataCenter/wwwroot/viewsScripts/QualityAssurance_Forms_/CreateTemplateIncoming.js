// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var imageStart = 'data:image/png;base64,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';
            var getDataItemName = []; /*?*/
            var numberDimention = 0;
            var numberAppearance = 0;

            this.imageBase64 = '';
            this.dimention = [];
            this.appearance = [];
            this.messageData = '';

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.data = {
                'id': 0,
                'docType': 1,
                'itemType': '',
                'itemId': '',
                'itemName': '',
                'roHS_Version': '',
                'active': true,
                'createBy': '',
                'createDate': '',
                'qA_InspecTemplate_HeaderImageId': '',
                'qA_InspecTemplate_Topics': []
            }

            this.optionDataItemType = {
                data: [],
                getData: {}
            };

            this.optionDataTool = {
                data: [],
                getData: {}
            };

            this.getDataItemType = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetProductCategory/RM'
                }).then(function (response) {
                    self.optionDataItemType.data[0] = { 'value': '', 'text': 'กรุณาเลือก Type' };
                    for (var i = 0; i < response.data.length; i++) {
                        self.optionDataItemType.data[i + 1] = { 'value': '', 'text': '' };
                        self.optionDataItemType.data[i + 1].value = response.data[i].categoryId;
                        self.optionDataItemType.data[i + 1].text = response.data[i].categoryName;
                    }
                    self.optionDataItemType.getData = self.optionDataItemType.data[0];
                    self.getDataImage();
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

            this.getDataImage = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/InspecImage/FindByDocType/1'
                }).then(function (response) {
                    var optionDataImage = $('#optionDataImage').select2({ 'width': 'calc(100% - 120.83px)' });
                    var d = [];
                    var l = 0;
                    for (var i = 0; i < response.data.length; i++) {
                        if (response.data[i].active == true) {
                            d[l] = {
                                'val': response.data[i].id,
                                'text': response.data[i].imageReff
                            }
                            l++;
                        }
                    }
                    l = 0;
                    $.each(d, function () {
                        optionDataImage.append($("<option />").val(d[l].val).text(d[l].text));
                        l++;
                    });
                    self.data.qA_InspecTemplate_HeaderImageId = 1;
                    self.imageBase64 = imageStart;
                    self.GetDataTemplate();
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

            this.GetDataTemplate = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/TemplateHeader/FindByDocType/1'
                }).then(function successCallback(response) {
                    GetDataItemName = [];
                    GetDataItemName = response.data;
                    self.GetData_Tool();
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
                            self.optionDataTool.data[n] = { 'value': '', 'text': '' };
                            self.optionDataTool.data[n].value = response.data[i].id;
                            self.optionDataTool.data[n].text = response.data[i].measuringToolName + ' (' + response.data[i].measuringToolId + ')';
                            n++;
                        }
                    }
                    self.optionDataTool.getData = self.optionDataTool.data[0];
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

            this.getDataIdName = function () {
                if (self.optionDataItemType.getData.value != '') {
                    document.getElementById("loading").style.display = "block";
                    $http({
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json',
                            'x-csrf-token': 'fetch'
                        },
                        url: linkAPI() + '/apiTLP/QuerySap/GetProductDataTemplate/' + self.optionDataItemType.getData.value
                    }).then(function (response) {
                        var optionDataItemId = $('#optionDataItemId').select2({ 'width': 'calc(100% - 120.83px)' });
                        $("#optionDataItemId").empty();
                        var d = [];
                        for (var i = 0; i < response.data.length; i++) {
                            d[i] = {
                                'val': response.data[i].productXX,
                                'text': response.data[i].productXX + " | " + response.data[i].productName
                            }
                        }
                        var i = 0;
                        $.each(d, function () {
                            optionDataItemId.append($("<option />").val(d[i].val).text(d[i].text));
                            i++;
                        });
                        var t = $('#optionDataItemId :selected').text();
                        var r = t.split(' | ');
                        self.data.itemName = r[1];
                        self.data.itemId = $('#optionDataItemId').val();
                        var str = self.optionDataItemType.getData.text
                        var n = str.split(' ');
                        var nstr = n[1];
                        if (n.length > 2) {
                            for (var i = 2; i < n.length; i++) {
                                if (n[i] != '') {
                                    nstr += ' ' + n[i];
                                }
                            }
                        }
                        self.data.itemType = nstr;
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
                } else {
                    $('#optionDataItemId').empty();
                    self.data.itemName = '';
                    self.data.itemId = '';
                    self.data.itemType = '';
                }
            }

            this.clickAddDimention = function () {
                self.dimention[numberDimention] = {
                    'groupLineNumber': numberDimention + 1,
                    'topicDetail': '',
                    'min': '',
                    'max': '',
                    'qA_InspecMeasuring_ToolId': self.optionDataTool.getData,
                }
                numberDimention++;
            }

            this.clickDeleteDimention = function (n) {
                self.dimention.splice(n - 1, 1);
                numberDimention = self.dimention.length;
                for (var i = 0; i < numberDimention; i++) {
                    self.dimention[i].groupLineNumber = i + 1;
                }
            }

            this.clickAddAppearance = function () {
                self.appearance[numberAppearance] = {
                    'groupLineNumber': numberAppearance + 1,
                    'topicDetail': '',
                    'qA_InspecMeasuring_ToolId': self.optionDataTool.getData,
                }
                numberAppearance++;
            }

            this.clickDeleteAppearance = function (n) {
                self.appearance.splice(n - 1, 1);
                numberAppearance = self.appearance.length;
                for (var i = 0; i < numberAppearance; i++) {
                    self.appearance[i].groupLineNumber = i + 1;
                }
            }

            this.clickModalSave = function () {
                var l = 0;
                var n = 1;
                var d = 0;
                var a = 0;
                for (var i = 0; i < self.dimention.length; i++) {
                    if (self.dimention[i].topicDetail != '') {
                        var r = {
                            'id': 0,
                            'qA_InspecTemplate_HeaderId': 0,
                            'groupId': 1,
                            'groupLineNumber': n,
                            'topicDetail': self.dimention[i].topicDetail,
                            'min': self.dimention[i].min,
                            'max': self.dimention[i].max,
                            'remark': self.dimention[i].remark,
                            'qA_InspecMeasuring_ToolId': self.dimention[i].qA_InspecMeasuring_ToolId.value,
                            'createBy': '',
                            'createDate': '',
                        }
                        self.data.qA_InspecTemplate_Topics[l] = r;
                        l++;
                        n++;
                        d++;
                    }
                }
                n = 1;
                for (var i = 0; i < self.appearance.length; i++) {
                    if (self.appearance[i].topicDetail != '') {
                        var r = {
                            'id': 0,
                            'qA_InspecTemplate_HeaderId': 0,
                            'groupId': 2,
                            'groupLineNumber': n,
                            'topicDetail': self.appearance[i].topicDetail,
                            'min': '',
                            'max': '',
                            'remark': self.appearance[i].remark,
                            'qA_InspecMeasuring_ToolId': self.appearance[i].qA_InspecMeasuring_ToolId.value,
                            'createBy': '',
                            'createDate': '',
                        }
                        self.data.qA_InspecTemplate_Topics[l] = r;
                        l++;
                        n++;
                        a++
                    }
                }
                var v = ''
                if (self.data.itemType == '') {
                    v = 'กรุณาเลือก Type';
                }

                if (self.data.roHS_Version == '') {
                    v = 'กรุณาระบุ RoHS Version';
                }

                if (d == 0) {
                    v = 'กรุณาเพิ่มข้อมูลการวัดระยะ';
                }

                if (a == 0) {
                    v = 'กรุณาเพิ่มข้อมูลสภาพภายนอก';
                }

                if (v == '') {
                    for (var i = 0; i < getDataItemName.length; i++) {
                        if (getDataItemName[i].itemId = self.data.itemId) {
                            v = '1';
                        }
                    }
                    if (v == '1') {
                        $('#modalMessSaveWarning').modal('show');
                    } else {
                        $('#modalMessSave ').modal('show');
                    }
                } else {
                    self.messageData = v;
                    $('#modalWarningSave').modal('show');
                }
            }

            this.clickSave = function () {
                $('#modalMessSave').modal('hide');
                $('#modalMessSaveWarning').modal('hide');
                document.getElementById("loading").style.display = "block";
                var d = new Date();
                self.data.createBy = '3506';
                self.data.createDate = d.toISOString();
                for (var i = 0; i < self.data.qA_InspecTemplate_Topics.length; i++) {
                    self.data.qA_InspecTemplate_Topics[i].createBy = '3506';
                    self.data.qA_InspecTemplate_Topics[i].createDate = d.toISOString();
                }
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: self.data,
                    url: linkAPI() + '/apiTLP/TemplateHeader/'
                }).then(function (response) {
                    self.data = {
                        'id': 0,
                        'docType': 1,
                        'itemType': '',
                        'itemId': '',
                        'itemName': '',
                        'roHS_Version': '',
                        'active': true,
                        'createBy': '',
                        'createDate': '',
                        'qA_InspecTemplate_HeaderImageId': '',
                        'qA_InspecTemplate_Topics': []
                    }
                    self.dimention = [];
                    self.appearance = [];
                    self.imageBase64 = imageStart;
                    self.data.qA_InspecTemplate_HeaderImageId = 1;
                    $('#optionDataImage').prop('selectedIndex', 0).change();
                    $('#optionDataItemId').empty();
                    numberDimention = 0;
                    numberAppearance = 0;
                    self.optionDataItemType.getData = self.optionDataItemType.data[0];
                    document.getElementById("loading").style.display = "none";
                    self.messPass();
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

            $("#optionDataImage").on("select2:select", function (e) {
                var select_val = $('#optionDataImage').val()
                self.data.qA_InspecTemplate_HeaderImageId = select_val;
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/InspecImage/FindByImage/' + self.data.qA_InspecTemplate_HeaderImageId
                }).then(function (response) {
                    self.imageBase64 = response.data[0].imageBase64;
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
                });
            });

            this.messPass = function () {
                toastr.options = {
                    "positionClass": "toast-top-center",
                    "closeButton": false,
                    "debug": false,
                    "newestOnTop": false,
                    "progressBar": false,
                    "preventDuplicates": false,
                    "onclick": null,
                    "showDuration": "300",
                    "hideDuration": "1000",
                    "timeOut": "5000",
                    "extendedTimeOut": "1000",
                    "showEasing": "swing",
                    "hideEasing": "linear",
                    "showMethod": "fadeIn",
                    "hideMethod": "fadeOut"
                }
                toastr.success('ข้อมูลถูกบันทึกเสร็จแล้ว')
            }

            $("#optionDataItemId").on("select2:select", function () {
                var t = $('#optionDataItemId :selected').text();
                var r = t.split(' | ');
                self.data.itemName = r[1];
                self.data.itemId = $('#optionDataItemId').val();
                $scope.$apply()
            });

            self.getDataItemType();

        }]);