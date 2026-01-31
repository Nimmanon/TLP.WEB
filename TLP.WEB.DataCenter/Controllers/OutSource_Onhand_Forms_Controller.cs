using Microsoft.AspNetCore.Mvc;

namespace TLP.WEB.DataCenter.Controllers
{
    public class OutSource_Onhand_Forms_Controller : Controller
    {
        public IActionResult ViewStockDetail()
        {
            return View();
        }
        public IActionResult IssueStock()
        {
            return View();
        }
        public IActionResult ReceiveStock()
        {
            return View();
        }
        public IActionResult PurchaseOrderRemain()
        {
            return View();
        }
        public IActionResult StockOverView()
        {
            return View();
        }

        public IActionResult PrintTag()
        {
            return View();
        }
    }
}