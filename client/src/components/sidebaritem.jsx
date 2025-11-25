function SideBarItem({title}){
  return(
        <li className="flex aling-center justify-between px-6 py-4 hover:bg-neutral-100">
          <h2 className="text-slate-700 text-lg">{title}</h2>
          <div className="flex gap-4 text-sm [&>button]:p-1 [&>button]:border-2 [&>button]:rounded-md">
            <button className="text-sm hover:bg-gray-100">renombrar</button>
            <button className="border-red-400 text-red-400 hover:bg-red-100">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-trash">
                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                <path d="M4 7l16 0" />
                <path d="M10 11l0 6" />
                <path d="M14 11l0 6" />
                <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
              </svg>
            </button>
          </div>
        </li>
  )
}

export default SideBarItem
