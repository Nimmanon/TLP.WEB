using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace TLP.WEB.DataCenter.Controllers
{
    public class PlanMachineCrimping_Controller : Controller
    {
        public IActionResult PlanMachineCrimping()
        {
            return View();
        }

        public IActionResult PlanMachineInprocess()
        {
            return View();
        }

        public IActionResult PlanMachineFinished()
        {
            return View();
        }

        public IActionResult WorkingLog()
        {
            return View();
        }

        public IActionResult RequestMaterial()
        {
            return View();
        }

        public IActionResult MachineWork()
        {
            return View();
        }
    }
}