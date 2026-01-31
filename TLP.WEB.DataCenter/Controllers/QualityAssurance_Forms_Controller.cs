using Microsoft.AspNetCore.Mvc;

namespace TLP.WEB.DataCenter.Controllers
{
    public class QualityAssurance_Forms_Controller : Controller
    {
        public IActionResult InspectionMenu()
        {
            return View();
        }
        public IActionResult SettingResultType()
        {
            return View();
        }
        public IActionResult SettingTools()
        {
            return View();
        }
        public IActionResult IamgeTemplate()
        {
            return View();
        }
       
        public IActionResult FindByActual()
        {
            return View();
        }
        
        public IActionResult ProcessControl()
        {
            return View();
        }
        public IActionResult OpenTaskPrintControl()
        {
            return View();
        }

        public IActionResult InspectionImage()
        {
            return View();
        }

        public IActionResult ProductionInspec()
        {
            return View();
        }

        public IActionResult ProductData()
        {
            return View();
        }

        public IActionResult SurveyToLog()
        {
            return View();
        }

        public IActionResult Template()
        {
            return View();
        }

        public IActionResult PackingWeightFG()
        {
            return View();
        }

        public IActionResult AllTemplate()
        {
            return View();
        }

        public IActionResult CreateTemplateIncoming()
        {
            return View();
        }

        public IActionResult CreateSurveyToLogIncoming()
        {
            return View();
        }

        public IActionResult CreateSurveyToLogStockId()
        {
            return View();
        }
    }
}