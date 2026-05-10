using Microsoft.EntityFrameworkCore;
using MyMvcApp.Models;

namespace MyMvcApp.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        // Add DbSet<TEntity> properties here, for example:
        // public DbSet<MyEntity> MyEntities { get; set; } = null!;
        public DbSet<User> Users { get; set; } = null!;
        public DbSet<MyMvcApp.Models.Project> Projects { get; set; } = null!;
        public DbSet<MyMvcApp.Models.TaskItem> Tasks { get; set; } = null!;
    }
}