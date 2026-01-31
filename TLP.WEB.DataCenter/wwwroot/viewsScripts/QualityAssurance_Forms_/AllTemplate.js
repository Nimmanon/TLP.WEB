// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var nd = 0;
            var na = 0;
            var dataDelete = [0, 0];
            var showmess = false;

            var table1 = $("#table1").DataTable({
                "autoWidth": false,
                "columnDefs": [
                    { "targets": [8], "visible": false },
                    { 'targets': [6, 7], 'orderable': false, },
                ],
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'ftr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            this.storeImage = [];
            this.imageBase64 = '';
            this.Dimention = [];
            this.Appearance = [];
            this.modalMessageWarning = '';

            this.optionDataTool = {
                options: [],
                select: {}
            };

            this.option = {
                options: [
                    { value: '1', text: 'Incoming' },
                    { value: '2', text: 'Outgoing' }
                ],
                select: { value: '1', text: 'Incoming' }
            };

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
                'docType': 0,
                'itemType': '',
                'itemId': '',
                'itemName': '',
                'roHS_Version': '',
                'active': true,
                'createBy': '3605',
                'createDate': '',
                'qA_InspecTemplate_HeaderImageId': '',
                'qA_InspecTemplate_Topics': []
            }

            this.getDataTable1 = function () {
                document.getElementById("loading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/TemplateHeader/FindByDocType/' + self.option.select.value
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    for (var i = 0; i < response.data.length; i++) {
                        table1.row.add([
                        /*0*/    response.data[i].itemId,
                        /*1*/    response.data[i].active == true ? "<div class=\"badge bg-success\" style=\"font-size: 100%;\">Active</div >" : "",
                        /*2*/    response.data[i].itemName,
                        /*3*/    response.data[i].itemType,
                        /*4*/    response.data[i].roHS_Version,
                        /*5*/    response.data[i].lastModifyDate != null ? new Date(response.data[i].lastModifyDate).toLocaleDateString('en-GB') : new Date(response.data[i].createDate).toLocaleDateString('en-GB'),
                        /*6*/    "<button type=\"button\" class=\"btn btn-success\" style='padding: 0px 5px'>View</button>",
                        /*7*/    "<button type=\"button\" class=\"btn btn-warning\" style='padding: 0px 5px'>Edit</button>",
                        /*8*/    JSON.stringify(response.data[i])
                        ]).draw(false);
                    }

                    if (showmess == true) {
                        showmess = false;
                        self.mess();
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

            this.getDataImage = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/InspecImage/FindByDocType/' + self.option.select.value
                }).then(function (response) {
                    var imgn = 0;
                    for (var i = 0; i < response.data.length; i++) {
                        if (response.data[i].active == true) {
                            self.storeImage[imgn] = { id: response.data[i].id, text: response.data[i].imageReff }
                            imgn++;
                        }
                    }
                    self.getDataTable1();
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

            this.getDataTool = function () {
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
                            self.optionDataTool.options[n] = { 'value': '', 'text': '' };
                            self.optionDataTool.options[n].value = response.data[i].id;
                            self.optionDataTool.options[n].text = response.data[i].measuringToolName + ' (' + response.data[i].measuringToolId + ')';
                            n++;
                        }
                    }
                    self.getDataImage();
                }, function (response) {
                    self.modalMessage.method = response.config.method;
                    self.modalMessage.url = response.config.method;
                    self.modalMessage.status = response.status;
                    self.modalMessage.statusText = response.statusText;
                    self.modalMessage.xhrStatus = response.xhrStatus;
                    self.modalMessage.data = response.data;
                    $('#modalError').modal('show');
                });
            }

            this.GetDataFullData = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/TemplateHeader/FindByHeaderId/' + self.data.id
                }).then(function (response) {
                    nd = 0;
                    na = 0;
                    self.Dimention = [];
                    self.Appearance = [];
                    self.imageBase64 = response.data[0].qA_InspecTemplate_HeaderImage.imageBase64;
                    for (var i = 0; i < response.data[0].qA_InspecTemplate_Topics.length; i++) {
                        if (response.data[0].qA_InspecTemplate_Topics[i].groupId == 1) {
                            self.Dimention[nd] = response.data[0].qA_InspecTemplate_Topics[i];
                            for (var l = 0; l < self.optionDataTool.options.length; l++) {
                                if (self.Dimention[nd].qA_InspecMeasuring_ToolId == self.optionDataTool.options[l].value) {
                                    self.Dimention[nd].qA_InspecMeasuring_ToolId = self.optionDataTool.options[l];
                                }
                            }
                            nd++;
                        } else {
                            self.Appearance[na] = response.data[0].qA_InspecTemplate_Topics[i];
                            for (var l = 0; l < self.optionDataTool.options.length; l++) {
                                if (self.Appearance[na].qA_InspecMeasuring_ToolId == self.optionDataTool.options[l].value) {
                                    self.Appearance[na].qA_InspecMeasuring_ToolId = self.optionDataTool.options[l];
                                }
                            }
                            na++;
                        }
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

            this.CheckAddDimention = function () {
                self.Dimention[nd] = {
                    'id': 0,
                    'qA_InspecTemplate_HeaderId': 0,
                    'groupId': 1,
                    'groupLineNumber': nd + 1,
                    'topicDetail': '',
                    'min': '',
                    'max': '',
                    'remark': '',
                    'qA_InspecMeasuring_ToolId': 0,
                    'createBy': '3605',
                    'createDate': '',
                }
                nd++;
            }

            this.CheckAddAppearance = function () {
                self.Appearance[na] = {
                    'id': 0,
                    'qA_InspecTemplate_HeaderId': 0,
                    'groupId': 2,
                    'groupLineNumber': na + 1,
                    'topicDetail': '',
                    'min': '',
                    'max': '',
                    'remark': '',
                    'qA_InspecMeasuring_ToolId': 0,
                    'createBy': '3605',
                    'createDate': '',
                }
                na++;
            }

            this.CheckDelete = function (n, m) {
                if (m == 1) {
                    if (self.Dimention[n - 1].id == 0) {
                        self.Dimention.splice(n - 1, 1);
                        nd = self.Dimention.length;
                        for (var i = 0; i < nd; i++) {
                            self.Dimention[i].groupLineNumber = i + 1;
                        }
                    } else {
                        dataDelete = [0, 0];
                        dataDelete[0] = self.Dimention[n - 1].id
                        dataDelete[1] = m
                        $('#modalDetails').modal('show');
                    }
                } else {
                    if (self.Appearance[n - 1].id == 0) {
                        self.Appearance.splice(n - 1, 1);
                        na = self.Dimention.length;
                        for (var i = 0; i < na; i++) {
                            self.Appearance[i].groupLineNumber = i + 1;
                        }
                    } else {
                        dataDelete = [0, 0];
                        dataDelete[0] = self.Appearance[n - 1].id
                        dataDelete[1] = m
                        $('#modalDetails').modal('show');
                    }
                }
            }

            this.clickDelete = function () {
                $http({
                    method: "DELETE",
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/TemplateTopic/' + dataDelete[0]
                }).then(function (response) {
                    if (dataDelete[1] == 1) {
                        self.Dimention.splice(n - 1, 1);
                        nd = self.Dimention.length;
                        for (var i = 0; i < nd; i++) {
                            self.Dimention[i].groupLineNumber = i + 1;
                        }
                    } else {
                        self.Appearance.splice(n - 1, 1);
                        na = self.Appearance.length;
                        for (var i = 0; i < na; i++) {
                            self.Appearance[i].groupLineNumber = i + 1;
                        }
                    }
                    $('#modalDetails').modal('hide');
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

            this.CheckSave = function () {
                var d = new Date();
                var r = '';
                self.data.createDate = d.toISOString();

                if (self.data.roHS_Version == "") {
                    r = 'กรุณาเลือก RoHS Version';
                }

                for (var i = 0; i < self.Dimention.length; i++) {
                    self.Dimention[i].groupLineNumber = i + 1;
                    if (self.Dimention[i].topicDetail == '') {
                        r = 'กรุณาระบบ วัดระยะ';
                    }
                    if (self.Dimention[i].min == null) {
                        r = 'กรุณาเลือก Min';
                    }
                    if (self.Dimention[i].max == null || self.Dimention[i].max == 0 ) {
                        r = 'กรุณาเลือก Max';
                    }
                    self.Dimention[i].createBy = '3605';
                    delete self.Dimention[i].qA_InspecMeasuring_Tool;
                    self.data.qA_InspecTemplate_Topics[i] = self.Dimention[i]
                }

                for (var i = 0; i < self.Appearance.length; i++) {
                    self.Appearance[i].groupLineNumber = i + 1;
                    if (self.Appearance[i].topicDetail == '') {
                        r = 'กรุณาระบบ สภาพภายนอก';
                    }
                    self.Appearance[i].createBy = '3605';
                    delete self.Appearance[i].qA_InspecMeasuring_Tool;
                    self.data.qA_InspecTemplate_Topics[self.Dimention.length + i] = self.Appearance[i]
                }

                for (var i = 0; i < self.data.qA_InspecTemplate_Topics.length; i++) {
                    self.data.qA_InspecTemplate_Topics[i].qA_InspecMeasuring_ToolId = self.data.qA_InspecTemplate_Topics[i].qA_InspecMeasuring_ToolId.value;
                }

                if (r == '') {
                    $('#modalPrimaryS').modal('show');
                } else {
                    self.modalMessageWarning = r;
                    $('#modalWarning').modal('show');
                }
            }

            this.SaveData = function () {
                $('#modalPrimaryS').modal('hide');
                $('#modalEditData').modal('hide');
                document.getElementById("loading").style.display = "block";
                var d = new Date();
                self.data.createDate = d.toISOString();
                for (var i = 0; i < self.data.qA_InspecTemplate_Topics.length; i++) {
                    if (self.data.qA_InspecTemplate_Topics[i].createDate == '') {
                        self.data.qA_InspecTemplate_Topics[i].createDate = d.toISOString();
                    }
                }
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: self.data,
                    url: linkAPI() + '/apiTLP/TemplateHeader/'
                }).then(function (response) {
                    showmess = true;
                    document.getElementById("loading").style.display = "none";
                    //document.getElementById("loading").style.display = "block";
                    //self.getDataTable1();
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

            this.mess = function () {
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

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input class="search" type="text" placeholder="Search" style="width: 100%;background:#bdeaff" /></div>');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(7) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[8])
                self.data.id = d.id
                self.data.docType = d.docType
                self.data.itemId = d.itemId
                self.data.itemType = d.itemType
                self.data.itemName = d.itemName
                self.data.roHS_Version = d.roHS_Version
                self.data.active = d.active
                self.data.qA_InspecTemplate_HeaderImageId = d.qA_InspecTemplate_HeaderImageId

                var optionsImgView = $('#OptionDataImageView').select2({ width: 'calc(100% - 116px)' });
                optionsImgView.empty();

                $.each(self.storeImage, function () {
                    if (this.id == self.data.qA_InspecTemplate_HeaderImageId) {
                        optionsImgView.append($("<option selected />").val(this.id).text(this.text));
                    } else {
                        optionsImgView.append($("<option />").val(this.id).text(this.text));
                    }
                });
                self.GetDataFullData();
                $scope.$apply();
                $('#modalViewDataDisabled').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(8) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[8])
                self.data.id = d.id
                self.data.docType = d.docType
                self.data.itemId = d.itemId
                self.data.itemType = d.itemType
                self.data.itemName = d.itemName
                self.data.roHS_Version = d.roHS_Version
                self.data.active = d.active
                self.data.qA_InspecTemplate_HeaderImageId = d.qA_InspecTemplate_HeaderImageId

                var optionsImgEdit = $('#OptionDataImageEdit').select2({ width: 'calc(100% - 116px)' });
                optionsImgEdit.empty();

                $.each(self.storeImage, function () {
                    if (this.id == self.data.qA_InspecTemplate_HeaderImageId) {
                        optionsImgEdit.append($("<option selected />").val(this.id).text(this.text));
                    } else {
                        optionsImgEdit.append($("<option />").val(this.id).text(this.text));
                    }
                });
                self.GetDataFullData();
                $scope.$apply();
                $('#modalEditData').modal('show');
            });

            $('#OptionDataImageEdit').on('change', function (e) {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/InspecImage/FindByImage/' + $('#OptionDataImageEdit').val()
                }).then(function (response) {
                    self.data.qA_InspecTemplate_HeaderImageId = response.data[0].id;
                    self.imageBase64 = response.data[0].imageBase64;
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
            });

            self.getDataTool();
        }]);



