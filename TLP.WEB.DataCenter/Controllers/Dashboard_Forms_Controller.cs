using Microsoft.AspNetCore.Mvc;

namespace TLP.WEB.DataCenter.Controllers
{
    public class Dashboard_Forms_Controller : Controller
    {
        public IActionResult DashboardDataToilet()
        {
            return View();
        }

        public IActionResult ProductionConfirmByTime()
        {
            return View();
        }

        public IActionResult ProductionConfirmByCust()
        {
            return View();
        }

        public IActionResult ProductionConfirmByLine()
        {
            return View();
        }

        public IActionResult ProductionCrimping()
        {
            return View();
        }

        public IActionResult ProductionWorkingTransByLine()
        {
            return View();
        }

        public IActionResult ProductionShopFloorError()
        {
            return View();
        }

        public IActionResult SummarySalesInvoice()
        {
            return View();
        }

        public IActionResult SalesCostReport()
        {
            return View();
        }

        public IActionResult BudgetSalesCostReport()
        {
            return View();
        }

        public IActionResult ProductionAgeing()
        {
            return View();
        }

        public IActionResult ProductionConfirmMatAndTime()
        {
            return View();
        }

        public IActionResult ProductionWorkingTime()
        {
            return View();
        }

        public IActionResult PurchaseOrderAgeing()
        {
            return View();
        }

        public IActionResult AttendanceByMonth()
        {
            return View();
        }

        public IActionResult SalesOrderAgeing()
        {
            return View();
        }

        public IActionResult AttendanceByDepartment()
        {
            return View();
        }

        public IActionResult AttendanceByDepartmentExtend()
        {
            return View();
        }

        public IActionResult AttendanceByEmployee()
        {
            return View();
        }

        public IActionResult MachineData()
        {
            return View();
        }

        public IActionResult ProductionConfirmMatAndOrderID()
        {
            return View();
        }

        public IActionResult MachineDataByDate()
        {
            return View();
        }

        public IActionResult Accounting()
        {
            return View();
        }

        public IActionResult Inventory()
        {
            return View();
        }

        public IActionResult ProductionAssembly()
        {
            return View();
        }

        public IActionResult Crimping()
        {
            return View();
        }

        public bool Login(string pass)
        {
            var r = true;
            if (pass == "3553")
            {
                r = true;
            }
            else
            {
                r = false;
            }
            return r;
        }

    }
}
