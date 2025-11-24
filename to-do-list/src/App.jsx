import { useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo,setTodo] = useState("");
  const [todos,setTodos] = useState([]);
  const [filter, setFilter] = useState('all'); // all | active | completed
  const [query, setQuery] = useState('');
  const [dark, setDark] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      try { setTodos(JSON.parse(saved)); } catch {}
    }
    const savedDark = localStorage.getItem('dark');
    if (savedDark) setDark(savedDark === 'true');
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('dark', String(dark));
  }, [dark]);

  const handleEdit = (id) =>{
    const t = todos.find(item => item.id === id);
    if (!t) return;
    setTodo(t.todo);
    setTodos(prev => prev.filter(item => item.id !== id));
  }
  const handleDelete = (id) =>{
    setTodos(prev => prev.filter(item => item.id !== id));
  }
  const handleAdd = () => {
    const text = todo.trim();
    if (!text) return;
    setTodos(prev => [...prev, { id: uuidv4(), todo: text, isCompleted: false }]);
    setTodo("");
  }
  const handleChange = (e) =>{
    setTodo(e.target.value)
  }

  const handleCheckbox = (id) => { 
    setTodos(prev => prev.map(item => item.id === id ? { ...item, isCompleted: !item.isCompleted } : item));
  }

  const handleClearCompleted = () => {
    setTodos(prev => prev.filter(item => !item.isCompleted));
  }

  const startInlineEdit = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  }

  const saveInlineEdit = () => {
    const text = editingText.trim();
    if (!text) { cancelInlineEdit(); return; }
    setTodos(prev => prev.map(t => t.id === editingId ? { ...t, todo: text } : t));
    setEditingId(null);
    setEditingText('');
  }

  const cancelInlineEdit = () => {
    setEditingId(null);
    setEditingText('');
  }

  const filteredTodos = useMemo(() => {
    let list = todos;
    if (filter === 'active') list = list.filter(t => !t.isCompleted);
    if (filter === 'completed') list = list.filter(t => t.isCompleted);
    if (query.trim()) list = list.filter(t => t.todo.toLowerCase().includes(query.toLowerCase()));
    return list;
  }, [todos, filter, query]);

  return (
    <>
    <Navbar dark={dark} onToggleDark={() => setDark(d => !d)} />
     <div className={"container mx-auto my-5 rounded-xl p-5 min-h-[80vh] " + (dark ? 'bg-slate-900 text-slate-100' : 'bg-violet-100 text-slate-900')}>
      <div className="addto">
        <h2 className="text-lg font-bold my-5">Add A ToDo</h2>
        <input onChange={handleChange} value={todo} type="text" placeholder="What needs to be done?" aria-label="New todo input" className={(dark ? 'bg-slate-800 text-slate-100' : 'bg-white') + " w-1/2 rounded-md px-3 py-2 outline-none ring-1 ring-slate-300 focus:ring-2 focus:ring-violet-500"}/>
        <button onClick={handleAdd} disabled={!todo.trim()} className="bg-violet-800 disabled:opacity-50 hover:bg-violet-950 p-2 py-2 text-sm font-bold text-white rounded-md mx-3">Add</button>
      </div>
        <h2 className='text-lg font-bold mt-6'>Your Todos</h2>

        <div className="mt-3 flex flex-wrap gap-3 items-center w-full md:w-1/2">
          <div className="inline-flex overflow-hidden rounded-md ring-1 ring-slate-300">
            <button onClick={() => setFilter('all')} className={`px-3 py-1 text-sm ${filter==='all' ? 'bg-violet-700 text-white' : (dark?'bg-slate-800 text-slate-200':'bg-white')} `}>All</button>
            <button onClick={() => setFilter('active')} className={`px-3 py-1 text-sm border-l ${filter==='active' ? 'bg-violet-700 text-white' : (dark?'bg-slate-800 text-slate-200':'bg-white')} `}>Active</button>
            <button onClick={() => setFilter('completed')} className={`px-3 py-1 text-sm border-l ${filter==='completed' ? 'bg-violet-700 text-white' : (dark?'bg-slate-800 text-slate-200':'bg-white')} `}>Completed</button>
          </div>
          <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search..." aria-label="Search todos" className={(dark ? 'bg-slate-800 text-slate-100' : 'bg-white') + " flex-1 min-w-[160px] rounded-md px-3 py-2 outline-none ring-1 ring-slate-300 focus:ring-2 focus:ring-violet-500"} />
        </div>

        <div className="todos mt-3">
          {todos.length === 0 && (
            <div className="text-sm text-gray-600 my-3">No tasks yet. Add your first todo above.</div>
          )}
          {filteredTodos.map(item =>{

          
          return <div key={item.id} className={(dark? 'bg-slate-800' : 'bg-white') + " todo flex w-full md:w-1/2 justify-between items-center gap-3 py-2 px-3 rounded-md shadow-sm ring-1 ring-slate-200 mb-2"}>
            <input name={item.id} aria-label={`Mark ${item.todo} as ${item.isCompleted ? 'incomplete' : 'completed'}`} onChange={() => handleCheckbox(item.id)} type="checkbox" checked={item.isCompleted} />
            {editingId === item.id ? (
              <div className="flex-1 flex items-center gap-2">
                <input value={editingText} onChange={(e)=>setEditingText(e.target.value)} className={(dark ? 'bg-slate-700 text-slate-100' : 'bg-slate-50') + " flex-1 rounded px-2 py-1 outline-none ring-1 ring-slate-300 focus:ring-2 focus:ring-violet-500"} />
                <button onClick={saveInlineEdit} className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-2 py-1 rounded">Save</button>
                <button onClick={cancelInlineEdit} className="bg-slate-500 hover:bg-slate-600 text-white text-xs font-semibold px-2 py-1 rounded">Cancel</button>
              </div>
            ) : (
              <div className={(item.isCompleted ? "line-through " : "") + "flex-1"}>{item.todo}</div>
            )}
            <div className="buttons flex items-center gap-2">
              {editingId !== item.id && (
                <button onClick={() => startInlineEdit(item.id, item.todo)} className="bg-violet-800 hover:bg-violet-950 px-3 py-1 text-xs font-bold text-white rounded">Edit</button>
              )}
              <button onClick={() => handleDelete(item.id)} className="bg-rose-600 hover:bg-rose-700 px-3 py-1 text-xs font-bold text-white rounded">Delete</button>
            </div>

          </div>
          })}
        </div>
        {todos.length > 0 && (
          <div className="mt-4 flex w-full md:w-1/2 justify-between items-center text-sm text-gray-700">
            <span>{todos.filter(t => !t.isCompleted).length} active / {todos.length} total</span>
            <button onClick={handleClearCompleted} className="text-violet-900 hover:underline">Clear completed</button>
          </div>
        )}
     </div>
    </>
  )
}

export default App

