//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {

            var self = this;

            this.data2 = 'atfa'

            this.data = [{
                d1: '00',
                d2: 'asdfsadf asdfasfd ',
                d3: '02',
            }, {
                d1: '10',
                d2: '11',
                d3: '12',
            }]

            function measureText(text) {
                let div = document.createElement("div");
                div.innerText = text;
                //div.style.whiteSpace = 'nowrap';
                div.style.width = '50px';
                document.body.appendChild(div);
                let height = div.scrollHeight;
                document.body.removeChild(div);
                return height;
            }
            console.log("Text Height: " + measureText(self.data2)); //

            document.getElementById("divLoading").style.display = "none";

        }]);