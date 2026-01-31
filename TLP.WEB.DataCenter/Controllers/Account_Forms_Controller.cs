using Microsoft.AspNetCore.Mvc;

namespace TLP.WEB.DataCenter.Controllers
{
    public class Account_Forms_Controller : Controller
    {
        public IActionResult Invoice()
        {
            return View();
        }

        public IActionResult DocBilling()
        {
            return View();
        }

        public IActionResult Receipt()
        {
            return View();
        }

        public IActionResult CustomerInvoicePrintWithOutCust()
        {
            return View();
        }

        public IActionResult ImportPeriod()
        {
            return View();
        }

        public IActionResult ManagePeriod()
        {
            return View();
        }

        public IActionResult LinkGUID()
        {
            return View();
        }
    }
}
