// Controllers.js
var app = angular.module("myApp", ['ngCookies'])
    .controller("MainController", [
        "$http", '$scope', '$cookies',
        function ($http, $scope, $cookies) {
            var self = this;
            var dataAll1 = null;

            this.userPass = {
                "employeeID": "-",
                //"username": "tlp",
                //"password": "1234"
                "username": "admin06",
                "password": "admin06",
            }

            this.checkUserPass = function () {
                if (self.userPass.username != '' && self.userPass.password != '') {
                    document.getElementById("divLoading").style.display = "block";
                    self.postDataApi1();
                } else {
                    $('#modalWarning').modal('show');
                }
            }

            this.postDataApi1 = function () {
                var data = JSON.stringify(self.userPass)
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Auth/Login',
                    data: data,
                }).then(function successCallback(response) {
                    dataAll1 = response.data;
                    var base64Url = dataAll1.split('.')[1];
                    var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
                    var jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
                        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
                    }).join(''));
                    var date1 = new Date(JSON.parse(jsonPayload).exp * 1000);
                    var expires = dataAll1 + "; expires=" + date1.toGMTString();
                    document.cookie = "tlp=" + expires + "; path=/";
                    location.replace("/InformationTechnology/Index")
                }, function (response) {
                    $('#modalWarning').modal('show');
                    console.log(response);
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.clickNextReset = function () {
                location.replace("/InformationTechnology/RecoverPassword")
            }

            document.getElementById("divLoading").style.display = "none";

        }]);