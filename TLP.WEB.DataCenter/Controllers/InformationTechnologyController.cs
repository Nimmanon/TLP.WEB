using Microsoft.AspNetCore.Mvc;
using System;
using System.IO;
using System.Web;
using System.Net;

namespace TLP.WEB.DataCenter.Controllers
{

    public class InformationTechnologyController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        public IActionResult TestCode()
        {
            return View();
        }

        public IActionResult Menu()
        {
            return View();
        }

        public IActionResult Login()
        {
            return View();
        }

        public IActionResult RecoverPassword()
        {

            return View();
        }

        public IActionResult AccessPermission()
        {
            return View();
        }

        public IActionResult ExcelToSoap()
        {
            return View();
        }

        public IActionResult GetExcelLoopText()
        {
            return View();
        }

        public IActionResult InputOrderID()
        {
            //ViewBag.Title = Dns.GetHostEntry(HttpContext.Connection.RemoteIpAddress);
            //ViewBag.Title = Dns.GetHostEntry(HttpContext.Connection.RemoteIpAddress).HostName;
            //ViewBag.Title += "," + System.Security.Principal.WindowsIdentity.GetCurrent().Name;
            //ViewBag.Title += "," + System.Net.Dns.GetHostName();
            //ViewBag.Title += "," + System.Environment.GetEnvironmentVariable("COMPUTERNAME");
            //ViewBag.Title += "," + Dns.GetHostEntry(HttpContext.Connection.RemoteIpAddress).HostName;
            return View();
        }

        public IActionResult InputDemandSales()
        {
            return View();
        }

        public IActionResult InputCreateIdentifiedStock()
        {
            return View();
        }

        public IActionResult TestCode2()
        {
            return View();
        }

        public IActionResult TestCode3()
        {
            return View();
        }

        public IActionResult TestCode4()
        {
            return View();
        }

        public IActionResult TestCode5()
        {
            return View();
        }

        public IActionResult TestCode6()
        {
            return View();
        }

        public IActionResult TestCode7()
        {
            return View();
        }
    }
}
