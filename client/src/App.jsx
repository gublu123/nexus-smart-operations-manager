import { useEffect, useState } from 'react';
import { Navigate, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import { Activity, Boxes, CheckSquare, LayoutDashboard, LogOut, Menu, Package, Plus, Search, Wrench } from 'lucide-react';
import api from './services/api';

function Auth({ onLogin }) {
  const [mode,setMode] = useState('login');
  const [form,setForm] = useState({name:'',email:'',password:''});
  const [error,setError] = useState('');
  const submit = async e => { e.preventDefault(); setError(''); try {
    const {data} = await api.post(`/auth/${mode}`,form);
    localStorage.setItem('nexus_token',data.token); onLogin(data.user);
  } catch(err) { setError(err.response?.data?.message || 'Unable to authenticate'); } };
  return <main className="auth-shell"><div className="auth-card"><div className="brand-mark">N</div><p className="eyebrow">NEXUS WORKSPACE</p><h1>{mode==='login'?'Welcome back':'Create your workspace'}</h1><p className="muted">Your operations, connected.</p><form onSubmit={submit}>
    {mode==='register' && <input placeholder="Full name" required minLength="2" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>}
    <input type="email" placeholder="Email address" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
    <input type="password" placeholder="Password (8+ characters)" required minLength="8" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
    {error && <p className="error">{error}</p>}<button className="primary full">{mode==='login'?'Sign in':'Create account'}</button>
  </form><button className="text-button" onClick={()=>setMode(mode==='login'?'register':'login')}>{mode==='login'?'New to NEXUS? Create an account':'Already registered? Sign in'}</button></div></main>;
}

function AppShell({user,onLogout,children}) {
 const links=[['Overview','/',LayoutDashboard],['Tasks','/tasks',CheckSquare],['Inventory','/inventory',Boxes],['Maintenance','/maintenance',Wrench]];
 return <div className="app-shell"><aside className="sidebar"><div className="logo"><span className="brand-mark small">N</span><span>NEXUS</span></div><div className="workspace"><span className="avatar">{user.name?.[0]?.toUpperCase()}</span><span><b>{user.name}</b><small>Workspace admin</small></span></div><p className="nav-label">WORKSPACE</p><nav>{links.map(([label,path,Icon])=><NavLink key={path} to={path} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}><Icon size={18}/>{label}</NavLink>)}</nav><div className="sidebar-bottom"><div className="online"><i/> All systems operational</div><button className="logout" onClick={onLogout}><LogOut size={17}/> Sign out</button></div></aside><main className="main"><header className="topbar"><div><span className="muted">Workspace / </span><b>Operations</b></div><div className="top-actions"><button className="icon-button"><Search size={18}/></button><span className="avatar">{user.name?.[0]?.toUpperCase()}</span></div></header><div className="content">{children}</div></main></div>;
}

function Dashboard() {
 const [stats,setStats]=useState({tasks:0,inventory:0,completed:0,openTasks:0,lowStock:0});
 const [tasks,setTasks]=useState([]);
 const [error,setError]=useState('');
 useEffect(()=>{Promise.all([api.get('/dashboard/stats'),api.get('/tasks')]).then(([s,t])=>{setStats(s.data);setTasks(t.data.slice(0,5));}).catch(()=>setError('Could not load dashboard data. Check your API connection.'));},[]);
 const cards=[['Total tasks',stats.tasks,CheckSquare,'blue'],['Open tasks',stats.openTasks,Activity,'violet'],['Completed',stats.completed,CheckSquare,'green'],['Inventory items',stats.inventory,Package,'orange']];
 return <><div className="page-heading"><div><p className="eyebrow">MONDAY, YOUR WORKSPACE</p><h1>Overview</h1><p className="muted">Here’s what’s happening across your operations.</p></div><span className="date-pill">Live workspace</span></div>{error&&<p className="error">{error}</p>}<section className="stat-grid">{cards.map(([label,value,Icon,tone])=><article className="stat-card" key={label}><div className="stat-top"><span>{label}</span><span className={`stat-icon ${tone}`}><Icon size={18}/></span></div><strong>{value}</strong><small className="muted">Across your workspace</small></article>)}</section><section className="dashboard-grid"><article className="panel task-panel"><div className="panel-heading"><div><h2>Recent tasks</h2><p className="muted">Your latest work items</p></div><NavLink className="subtle-link" to="/tasks">View all →</NavLink></div>{tasks.length===0?<div className="empty"><CheckSquare size={25}/><b>No tasks yet</b><span>Create your first task to get started.</span></div>:tasks.map(t=><div className="task-row" key={t._id}><div className="task-dot"/><div className="task-info"><b>{t.title}</b><small>{t.description || 'No description'}</small></div><span className={`status ${t.status}`}>{t.status}</span></div>)}</article><article className="panel health-panel"><div className="panel-heading"><div><h2>Inventory health</h2><p className="muted">Equipment snapshot</p></div><Package size={19}/></div><div className="health-number">{stats.lowStock}<small> items</small></div><p className="muted">Items with quantity at or below 2</p><div className="health-bar"><span style={{width:`${stats.inventory?Math.min(100,stats.lowStock/stats.inventory*100):0}%`}}/></div><p className="health-foot"><span className="dot orange-dot"/> Low stock watchlist</p></article></section></>;
}

function ResourcePage({type}) {
 const isTask=type==='tasks'; const endpoint=isTask?'/tasks':'/inventory';
 const [items,setItems]=useState([]),[form,setForm]=useState({}),[error,setError]=useState(''),[loading,setLoading]=useState(true);
 const load=()=>api.get(endpoint).then(r=>setItems(r.data)).catch(()=>setError('Unable to load records.')).finally(()=>setLoading(false));
 useEffect(()=>{load();},[type]);
 const create=async e=>{e.preventDefault();setError('');try{await api.post(endpoint,form);setForm({});load();}catch(err){setError(err.response?.data?.message||'Could not save record');}};
 const update=async (item,patch)=>{try{await api.patch(`${endpoint}/${item._id}`,patch);load();}catch{setError('Update failed');}};
 const remove=async item=>{if(!confirm('Delete this record?'))return;try{await api.delete(`${endpoint}/${item._id}`);load();}catch{setError('Delete failed');}};
 return <><div className="page-heading"><div><p className="eyebrow">WORKSPACE / MANAGEMENT</p><h1>{isTask?'Task management':'Inventory'}</h1><p className="muted">{isTask?'Plan, prioritize and track your team’s work.':'Keep equipment, quantities and condition in one place.'}</p></div></div><section className="panel create-panel"><h2>{isTask?'Create a task':'Add inventory item'}</h2><form className="create-form" onSubmit={create}>{isTask?<><input placeholder="Task title" required value={form.title||''} onChange={e=>setForm({...form,title:e.target.value})}/><select value={form.priority||'medium'} onChange={e=>setForm({...form,priority:e.target.value})}><option value="low">Low priority</option><option value="medium">Medium priority</option><option value="high">High priority</option></select></>:<><input placeholder="Equipment name" required value={form.name||''} onChange={e=>setForm({...form,name:e.target.value})}/><input placeholder="Category" value={form.category||''} onChange={e=>setForm({...form,category:e.target.value})}/><input type="number" min="0" placeholder="Quantity" value={form.quantity??1} onChange={e=>setForm({...form,quantity:Number(e.target.value)})}/></>}<button className="primary"><Plus size={16}/> Add {isTask?'task':'item'}</button></form>{error&&<p className="error">{error}</p>}</section><section className="panel"><div className="panel-heading"><h2>{isTask?'All tasks':'All equipment'}</h2><span className="count-pill">{items.length} records</span></div>{loading?<p className="muted">Loading…</p>:items.length===0?<div className="empty"><Boxes size={25}/><b>Nothing here yet</b><span>Add your first {isTask?'task':'inventory item'} above.</span></div>:<div className="records">{items.map(item=><div className="record-row" key={item._id}><div className="task-info"><b>{isTask?item.title:item.name}</b><small>{isTask?`${item.priority} priority · ${item.description||'No description'}`:`${item.category} · Qty ${item.quantity} · ${item.condition}`}</small></div>{isTask?<select value={item.status} onChange={e=>update(item,{status:e.target.value})}><option value="todo">To do</option><option value="in-progress">In progress</option><option value="done">Done</option></select>:<select value={item.condition} onChange={e=>update(item,{condition:e.target.value})}><option value="good">Good</option><option value="needs-repair">Needs repair</option><option value="retired">Retired</option></select>}<button className="delete-button" onClick={()=>remove(item)}>Delete</button></div>)}</div>}</section></>;
}


function Maintenance() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    equipment: '',
    issue: '',
    priority: 'medium'
  });
  const [error, setError] = useState('');

  const load = () => {
    api.get('/maintenance')
      .then(res => setItems(res.data))
      .catch(() => setError('Unable to load maintenance records.'));
  };

  useEffect(() => {
    load();
  }, []);

  const create = async e => {
    e.preventDefault();
    setError('');

    try {
      await api.post('/maintenance', form);
      setForm({
        equipment: '',
        issue: '',
        priority: 'medium'
      });
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Creation failed');
    }
  };

  const update = async (item, status) => {
    try {
      await api.patch(`/maintenance/${item._id}`, { status });
      load();
    } catch {
      setError('Update failed');
    }
  };

  const remove = async id => {
    if (!window.confirm('Delete this maintenance record?')) return;

    try {
      await api.delete(`/maintenance/${id}`);
      load();
    } catch {
      setError('Delete failed');
    }
  };

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">WORKSPACE / OPERATIONS</p>
          <h1>Maintenance</h1>
          <p className="muted">
            Track equipment issues and repairs.
          </p>
        </div>
      </div>

      <section className="panel create-panel">
        <h2>Report an issue</h2>

        <form className="create-form" onSubmit={create}>
          <input
            placeholder="Equipment name"
            required
            value={form.equipment}
            onChange={e =>
              setForm({...form, equipment: e.target.value})
            }
          />

          <input
            placeholder="Describe the issue"
            required
            value={form.issue}
            onChange={e =>
              setForm({...form, issue: e.target.value})
            }
          />

          <select
            value={form.priority}
            onChange={e =>
              setForm({...form, priority: e.target.value})
            }
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <button className="primary">Report issue</button>
        </form>

        {error && <p className="error">{error}</p>}
      </section>

      <section className="panel">
        <div className="panel-heading">
          <h2>Maintenance records</h2>
          <span className="count-pill">{items.length} records</span>
        </div>

        {items.map(item => (
          <div className="record-row" key={item._id}>
            <div className="task-info">
              <b>{item.equipment}</b>
              <small>
                {item.issue} · {item.priority} priority
              </small>
            </div>

            <select
              value={item.status}
              onChange={e => update(item, e.target.value)}
            >
              <option value="reported">Reported</option>
              <option value="in-progress">In progress</option>
              <option value="resolved">Resolved</option>
            </select>

            <button
              className="delete-button"
              onClick={() => remove(item._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </section>
    </>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    navigate('/');
  };

  const handleLogout = () => {
    localStorage.removeItem('nexus_token');
    setUser(null);
    navigate('/');
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <AppShell user={user} onLogout={handleLogout}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route
          path="/tasks"
          element={<ResourcePage type="tasks" />}
        />
        <Route
          path="/inventory"
          element={<ResourcePage type="inventory" />}
        />
        <Route
          path="/maintenance"
          element={<Maintenance />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

export default App;
