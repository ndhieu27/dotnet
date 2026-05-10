using Microsoft.AspNetCore.Mvc;
using MyMvcApp.Data;
using MyMvcApp.Models;
using System.Threading.Tasks;
using System.Linq;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace MyMvcApp.Controllers
{
    public class AccountController : Controller
    {
        private readonly ApplicationDbContext _db;

        public AccountController(ApplicationDbContext db)
        {
            _db = db;
        }

        // GET: /Account/Login
        [HttpGet]
        public IActionResult Login()
        {
            return View();
        }

        // POST: /Account/Login
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Login(LoginViewModel model)
        {
            if (!ModelState.IsValid)
                return View(model);

            // Simple authentication demo: match by username or email and exact password value.
            var user = await Task.Run(() => _db.Users.FirstOrDefault(u =>
                u.Username == model.UserNameOrEmail || u.Email == model.UserNameOrEmail));

            if (user == null || user.Password != model.Password)
            {
                ModelState.AddModelError(string.Empty, "Invalid credentials. Username or password is incorrect.");
                return View(model);
            }

            // For demo purposes set a cookie with the username. Replace with proper authentication in production.
            Response.Cookies.Append("username", user.Username);

            return RedirectToAction("Index", "Home");
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Logout()
        {
            // remove the demo cookie used for authentication
            Response.Cookies.Delete("username");
            return RedirectToAction("Index", "Home");
        }
    }
}
