using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MyMvcApp.Models
{
    public class TaskItem
    {
        [Column("id")]
        public int Id { get; set; }

        [Required]
        [Column("title")]
        public string Title { get; set; } = string.Empty;

        [Column("description")]
        public string? Description { get; set; }

        [Column("duedate")]
        public DateTime? DueDate { get; set; }

        [Column("priority")]
        public int Priority { get; set; }

        [Column("projectid")]
        public int ProjectId { get; set; }

        [Column("status")]
        public string Status { get; set; } = "new"; // new, processing, complete, done
    }
}
