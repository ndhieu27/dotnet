// Utility to generate unique id
function uid(prefix){ return prefix + Math.random().toString(36).substr(2,9); }

// Init Sortable on each .card-list
function initSortable(){
  document.querySelectorAll('.card-list').forEach(function(el){
    new Sortable(el, {
      group: 'shared-cards',
      animation: 150,
      ghostClass: 'dragging',
      swapThreshold: 0.7,
      onEnd: function(evt){
        var card = evt.item;
        var id = card.dataset.id;
        var toStatus = evt.to.dataset.status;
        var order = Array.from(evt.to.children).map(c=>c.dataset.id);
        console.log('moved', id, 'to', toStatus, 'order', order);
        // TODO: send AJAX to persist (id, toStatus, order)
      }
    });
  });
}

// Add card handlers
function initAddCard(){
  document.querySelectorAll('.list').forEach(function(list){
    var input = list.querySelector('.new-card-input');
    var btn = list.querySelector('.add-btn');
    var addBtn = list.querySelector('.list-add-btn');
    // show modal when small plus button clicked
    if(addBtn){
      addBtn.addEventListener('click', function(){
        // open modal in create mode
        currentCard = null; // indicate create
        document.getElementById('cardTitle').value = '';
        document.getElementById('cardDesc').value = '';
        document.getElementById('cardDue').value = '';
        document.getElementById('cardPriority').value = '0';
        // store target list on modal
        document.getElementById('modalBackdrop').dataset.targetStatus = list.dataset.status;
        document.getElementById('modalBackdrop').style.display = 'flex';
      });
    }
    btn.addEventListener('click', function(){ addCard(list, input.value.trim()); input.value = ''; list.querySelector('.add-card').classList.remove('active'); });
    input.addEventListener('keydown', function(e){ if(e.key=== 'Enter'){ addCard(list, input.value.trim()); input.value=''; list.querySelector('.add-card').classList.remove('active'); } });
  });
}

function addCard(list, text){
  if(!text) return;
  var ul = list.querySelector('.card-list');
  var id = uid('c');
  var li = document.createElement('li');
  li.className = 'card'; li.dataset.id = id;
  li.innerHTML = '<div class="title">'+escapeHtml(text)+'</div><div class="meta"></div>';
  li.addEventListener('dblclick', openEditModal);
  ul.appendChild(li);
}

function addCardWithData(list, title, desc, due, priority){
  if(!title) return;
  var ul = list.querySelector('.card-list');
  var id = uid('c');
  var li = document.createElement('li');
  li.className = 'card'; li.dataset.id = id;
  li.dataset.desc = desc || '';
  li.dataset.due = due || '';
  li.dataset.priority = priority || '0';
  var meta = '';
  if(due) meta += 'Due: '+escapeHtml(due)+' ';
  if(priority) meta += 'Priority: '+ (priority==2? 'High': priority==1? 'Medium':'Low');
  li.innerHTML = '<div class="title">'+escapeHtml(title)+'</div><div class="meta">'+meta+'</div>';
  li.addEventListener('dblclick', openEditModal);
  ul.appendChild(li);
}

// Edit modal
var currentCard = null;
function initCardModal(){
  document.querySelectorAll('.card').forEach(function(c){ c.addEventListener('dblclick', openEditModal); });
  document.getElementById('closeModal').addEventListener('click', function(){ document.getElementById('modalBackdrop').style.display='none'; currentCard=null; });
  document.getElementById('saveCard').addEventListener('click', function(){
    var title = document.getElementById('cardTitle').value.trim();
    var desc = document.getElementById('cardDesc').value.trim();
    var due = document.getElementById('cardDue').value;
    var priority = document.getElementById('cardPriority').value;
    if(currentCard){
      // edit existing
      if(title) currentCard.querySelector('.title').innerText = title;
      currentCard.dataset.desc = desc;
      currentCard.dataset.due = due;
      currentCard.dataset.priority = priority;
    } else {
      // create new card in target list
      var target = document.getElementById('modalBackdrop').dataset.targetStatus;
      var list = document.querySelector('.list[data-status="'+target+'"]');
      if(list){ addCardWithData(list, title, desc, due, priority); }
    }
    document.getElementById('modalBackdrop').style.display='none';
    currentCard = null;
    // TODO: persist changes
  });
}

function openEditModal(e){
  var card = e.currentTarget || e.target.closest('.card');
  currentCard = card;
  document.getElementById('cardTitle').value = card.querySelector('.title')?.innerText || '';
  document.getElementById('cardDesc').value = card.dataset.desc || '';
  document.getElementById('cardDue').value = card.dataset.due || '';
  document.getElementById('modalBackdrop').style.display = 'flex';
}

// Helper
function escapeHtml(str){ return String(str).replace(/[&<>"']/g, function(s){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[s]; }); }

// Init everything
document.addEventListener('DOMContentLoaded', function(){ initSortable(); initAddCard(); initCardModal(); });

// Load projects into select and handle selection
document.addEventListener('DOMContentLoaded', function(){
  var sel = document.getElementById('projectSelect');
  var name = document.getElementById('selectedProjectName');
  if(!sel) return;
  fetch('/api/projects').then(r=>r.json()).then(list=>{
    list.forEach(function(p){
      var opt = document.createElement('option'); opt.value = p.id; opt.text = p.name;
      sel.appendChild(opt);
    });
  }).catch(()=>{});
  sel.addEventListener('change', function(){
    var id = sel.value;
    if(!id){ name.innerText = ''; clearBoard(); return; }
    name.innerText = sel.options[sel.selectedIndex].text;
    loadTasksForProject(id);
  });
});

function clearBoard(){ document.querySelectorAll('.card-list').forEach(function(ul){ ul.innerHTML = ''; }); }

function loadTasksForProject(projectId){
  // TODO: call API to load tasks for selected project
  clearBoard();
  var ul = document.querySelector('.card-list[data-status="new"]');
  if(ul){ ul.innerHTML = '<li class="card" data-id="sample"><div class="title">Sample task for project '+escapeHtml(projectId)+'</div></li>'; }
}
