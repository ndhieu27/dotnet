document.addEventListener('DOMContentLoaded', function(){
  var open = document.getElementById('openCreateModal');
  if(!open) return;
  var modal = document.getElementById('projectModal');
  open.addEventListener('click', function(){ modal.style.display = 'flex'; });
  document.getElementById('projCancel').addEventListener('click', function(){ modal.style.display='none'; });
  document.getElementById('projSave').addEventListener('click', function(){
    var payload = { Name: document.getElementById('projName').value, Description: document.getElementById('projDesc').value, StartDate: document.getElementById('projStart').value || null, EndDate: document.getElementById('projEnd').value || null };
    fetch('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).then(r=>{
      if(r.ok) location.reload(); else alert('Create failed');
    });
  });
});
