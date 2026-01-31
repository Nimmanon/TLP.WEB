using Microsoft.AspNetCore.Mvc;

namespace TLP.WEB.DataCenter.Controllers
{
    public class Marketing_Forms_Controller : Controller
    {
        public IActionResult GenerateNewFinishGood()
        {
            return View();
        }
        public IActionResult ProductCostEstimates()
        {
            return View();
        }
        public IActionResult ProductBomDetail()
        {
            return View();
        }
    }
}
