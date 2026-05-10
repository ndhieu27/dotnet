using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MyMvcApp.Data;
using MyMvcApp.Models;

namespace MyMvcApp.Controllers
{
    public class ProjectsController : Controller
    {
        private readonly ApplicationDbContext _db;
        public ProjectsController(ApplicationDbContext db) { _db = db; }

        public async Task<IActionResult> Index()
        {
            var list = await _db.Projects.ToListAsync();
            return View(list);
        }

        public IActionResult Create() => View();

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(Project p)
        {
            if(!ModelState.IsValid) return View(p);
            _db.Projects.Add(p);
            await _db.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        public async Task<IActionResult> Edit(int id)
        {
            var p = await _db.Projects.FindAsync(id);
            if(p==null) return NotFound();
            return View(p);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(Project p)
        {
            if(!ModelState.IsValid) return View(p);
            _db.Projects.Update(p);
            await _db.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        public async Task<IActionResult> Delete(int id)
        {
            var p = await _db.Projects.FindAsync(id);
            if(p==null) return NotFound();
            return View(p);
        }

        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int id)
        {
            var p = await _db.Projects.FindAsync(id);
            if(p!=null) { _db.Projects.Remove(p); await _db.SaveChangesAsync(); }
            return RedirectToAction(nameof(Index));
        }
    }
}
