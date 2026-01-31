// Controllers.js
var app = angular.module("myApp", ['ngCookies'])
    .controller("MainController", [
        "$http", '$scope', '$cookies',
        function ($http, $scope, $cookies) {
            var self = this;

            this.userPass = {
                "employeeID": "",
                "username": "",
                "password": ""
            }

            this.checkUserPass = function () {
                if ((self.userPass.employeeID != '' && self.userPass.username != '' && self.userPass.password != '') || self.userPass.username != 'tlp') {
                    document.getElementById("divLoading").style.display = "block";
                    self.postDataApi1();
                } else {
                    $('#modalWarning').modal('show');
                }
            }

            this.postDataApi1 = function () {
                var data = JSON.stringify(self.userPass)
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Auth/ResetPassword',
                    data: data,
                }).then(function successCallback(response) {
                    dataAll1 = response.data;
                    location.replace("/InformationTechnology/login")
                }, function (response) {
                    $('#modalWarning').modal('show');
                    console.log(response);
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.clickBack = function () {
                location.replace("/InformationTechnology/login")
            }

            document.getElementById("divLoading").style.display = "none";

        }]);