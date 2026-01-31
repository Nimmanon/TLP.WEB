 
var show = 0;//0 = 90 ,1 = 99

function lightDark() {
    var r = '';
    switch (show) {
        case 0:
            r = "sidebar-dark-primary";
            break;
        case 1:
            r = "sidebar-light-primary";
            break;
    }
    return r;
}

function linkAPI() {
    var r = '';
    switch (show) {
        case 0:
            //r = 'http://192.168.0.88:90';
            //r = 'http://192.168.0.13:90';
            //r = 'http://192.168.0.20:5000';
            //r = 'http://192.168.30.124:90';
            //r = 'http://192.168.0.18:90';
            //r = 'http://192.168.0.18:91';
            r = 'http://192.168.0.13:90';
            break;
        case 1:
            r = 'http://192.168.0.88:99';
            break;
    }
    return r;
}

function linkAPIMobile() {
    var r = '';
    switch (show) {
        case 0:
            //r = 'http://192.168.0.88:98';
            //r = 'http://192.168.30.124:91';
            //r = 'http://192.168.0.18:92';
            r = 'http://192.168.0.13:91';
            break;
        case 1:
            r = 'http://192.168.0.88:97';
            break;
    }
    return r;
}

function returnDate(n, m) {
    var r = '';
    if (n != null) {
        switch (m) {
            case 0:// DD/MM/YYYY = 09/12/2021
                r = new Date(n).toLocaleDateString('en-GB')
                break;
            case 1:// YYYY-MM-DD = 2021-12-09
                var split = n;
                var arratSplit = split.split('/');
                r = arratSplit[2] + '-' + arratSplit[1] + '-' + arratSplit[0]
                break;
            case 2:// YYYY-MM-DDTHH:MM:SS = 2021-12-09T00:00:00
                var split = n;
                var arratSplit = split.split('/');
                r = arratSplit[2] + '-' + arratSplit[1] + '-' + arratSplit[0] + 'T00:00:00'
                break;
            case 3://  DD/MM/YY = 09/12/21
                r = new Date(n).toLocaleDateString('en-GB', { day: "2-digit", month: "2-digit", year: "2-digit" })
                break;
            case 4://  DD/MM/YYYY HH:MM:SS = 09/12/2021 12:10:20
                r = new Date(n).toLocaleString('pt-BR').replace(',', '')
                break;
            case 5:// 12/02/2022 10:10:20 = number 
                var array1 = n.split(" ");
                var arrayDate = array1[0].split("/");
                var arrayTime = array1[1].split(":");
                var d = new Date(arrayDate[2], arrayDate[1], arrayDate[0], arrayTime[0], arrayTime[1], arrayTime[2])//new Date(year, month, day, hours, minutes, seconds)
                r = d.getTime();
                break;
            case 6://  new Date YYYY-MM-DDTHH:MM:SS = 2021-12-09T00:00:00;
                var a = n;
                a.setHours(a.getHours() + 7);
                r = a.toISOString();
                break;
            case 7:// MM/DD/YYYY => DD/MM/YYYY = 12/24/2021 => 24/12/2021 || 4/24/2021 => 24/04/2021
                var split = n;
                var arratSplit = split.split('/');
                if (arratSplit[1].length != 2) {
                    arratSplit[1] = '0' + arratSplit[1];
                }
                if (arratSplit[0].length != 2) {
                    arratSplit[0] = '0' + arratSplit[0];
                }
                r = arratSplit[1] + '/' + arratSplit[0] + '/' + arratSplit[2];
                break;
            case 8:// new Date() => YYYYMMDDHHMMSS
                r = n.getFullYear().toString()

                if ((n.getMonth() + 1).toString().length == 1) {
                    r += '0' + (n.getMonth() + 1).toString()
                } else {
                    r += (n.getMonth() + 1).toString()
                }

                if (n.getDate().toString().length == 1) {
                    r += '0' + n.getDate().toString()
                } else {
                    r += n.getDate().toString()
                }

                if (n.getHours().toString().length == 1) {
                    r += '0' + n.getHours().toString()
                } else {
                    r += n.getHours().toString()
                }

                if (n.getMinutes().toString().length == 1) {
                    r += '0' + n.getMinutes().toString()
                } else {
                    r += n.getMinutes().toString()
                }

                if (n.getSeconds().toString().length == 1) {
                    r += '0' + n.getSeconds().toString()
                } else {
                    r += n.getSeconds().toString()
                }
                break;
            case 9:// YYYY-MM-DDTHH:MM:SS = 2021-12-09T00:00:00Z
                var split = n;
                var arratSplit = split.split('/');
                r = arratSplit[2] + '-' + arratSplit[1] + '-' + arratSplit[0] + 'T00:00:00Z'
                break;
            case 10:// DD-MM-YYYY = DD/MM/YYYY
                var split = n;
                var arratSplit = split.split('-');
                r = new Date(arratSplit[2] + '-' + arratSplit[1] + '-' + arratSplit[0] + 'T00:00:00Z').toLocaleDateString('en-GB');
                break;
            case 11://YYYY-MM-DDTHH:MM:SS = 2021-12-09T07:07:20Z
                var array1 = n.split(" ");
                var arrayDate = array1[0].split("/");
                var arrayTime = array1[1].split(":");
                r = arrayDate[2] + '-' + arrayDate[1] + '-' + arrayDate[0] + 'T' + arrayTime[0] + ":" + arrayTime[1] + ":" + arrayTime[2]
                break;
        }
    }
    return r;
}

function returnNumber(n, m) {
    var r = '';
    if ((n != null && n != '') || n == 0) {
        n = n.toString();
        n = n.replace(/[^0-9\.\-]+/g, '')
        switch (m) {
            case 0://#,### string
                n = parseFloat(n).toFixed(0);
                r = n.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
                break;
            case 1://#,###.## string
                n = parseFloat(n).toFixed(2);
                r = n.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
                break;
            case 2://#### int
                r = parseInt(n);
                break;
            case 3://####.## float
                r = parseFloat(n);
                break;
            case 4://#,###.# string
                n = parseFloat(n).toFixed(1);
                r = n.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
                break;
            case 5://#,###.#### string
                n = parseFloat(n).toFixed(4);
                r = n.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
                break;
            case 6://#,###.### string
                n = parseFloat(n).toFixed(3);
                r = n.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
                break;
            case 7://#,###.### string auto
                n = parseFloat(n);
                r = n.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
                break;
            case 8://######## string = 000000??
                n = parseInt(n);
                r = n.toString().padStart(8, '0');
                break;
            case 9://######## string = 000000??.??????
                n = parseFloat(n).toFixed(6);
                var a = n.split('.');
                r = a[0].toString().padStart(8, '0') + '.' + a[1];
                break;
        }
    }
    return r;
}

