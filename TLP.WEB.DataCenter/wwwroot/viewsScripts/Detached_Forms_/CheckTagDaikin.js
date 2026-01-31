//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var calendar = new FullCalendar.Calendar(document.getElementById('calendar'), {
                plugins: ['bootstrap', 'interaction', 'dayGrid', 'timeGrid'],
                header: {
                    left: 'prev,next today',
                    center: 'title',
                    right: '',
                },
                dateClick: function (info) {
                    //alert('Date: ' + info.dateStr);
                    self.clickNumber(info.dateStr);
                },
                locale: "th",
                contentHeight: $(window).height() * 0.74,
                titleFormat: { year: 'numeric', month: 'long'} ,
            });

            calendar.render();

            this.clickNumber = function (n) {
                document.getElementById('divID1').style.display = "none";
                document.getElementById('divID2').style.display = "block";
            }

        }]);