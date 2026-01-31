//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            document.getElementById("loading").style.display = "none";
            var self = this;
            var myVar;
            this.orderId = ''
            this.data = [];

            this.alarm = false;
            this.color = 0;

            this.timeout = function () {
                if (self.alarm == true) {
                    clearTimeout(myVar);
                    myVar = setTimeout(function () {
                        if (self.color == 0) {
                            self.color = 1;
                        } else {
                            self.color = 0;
                        }
                        self.timeout();
                        $scope.$apply()
                    }, 1000);
                } else {
                    clearTimeout(myVar);
                    self.color = 0;
                }
            }

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.keyPressEnter = function (e) {
                if (e.charCode == 13) {
                    $('#modalInputOrderId').modal('hide');
                    self.getDataTable()
                }
            }

            this.getDataTable = function () {
                document.getElementById("loading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionInspec/GetInspecByOrder/' + self.orderId,
                }).then(function successCallback(response) {

                    if (response.data.length != 0) {
                        self.data = response.data;
                        document.getElementById("loading").style.display = "none";
                    } else {
                        clearTimeout(myVar);
                        myVar = setTimeout(function () {
                            self.orderId = '';
                            $('#modalInputOrderId').modal('show');
                            document.getElementById("loading").style.display = "none";
                            $scope.$apply()
                        }, 2000);
                    }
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

            this.clickOrderId = function () {
                self.data = [];
                self.orderId = '';
                $('#modalInputOrderId').modal('show');
            }

            $('#modalInputOrderId').modal({
                backdrop: 'static',
                keyboard: false,
            });

        }]);

