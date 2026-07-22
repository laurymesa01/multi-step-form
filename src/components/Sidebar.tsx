const Sidebar = () => {
  return (
    <aside className="sidebar-bg w-68.5 shrink-0 rounded-xl p-10">
        <nav>
            <ul className="flex flex-col gap-8">
                <li className="flex items-center gap-4">
                    <p className="w-8 h-8 rounded-full bg-sky-blue flex items-center justify-center text-denim text-sm font-bold shrink-0">1</p>
                    <div>
                        <p className="text-light-blue text-xs uppercase tracking-widest">Step 1</p>
                        <h3 className="text-white font-bold text-sm uppercase tracking-widest">Your info</h3>
                    </div>
                </li>
                <li className="flex items-center gap-4">
                    <p className="w-8 h-8 rounded-full border border-white flex items-center justify-center text-white text-sm font-bold shrink-0">2</p>
                    <div>
                        <p className="text-light-blue text-xs uppercase tracking-widest">Step 2</p>
                        <h3 className="text-white font-bold text-sm uppercase tracking-widest">Select Plan</h3>
                    </div>
                </li>
                <li className="flex items-center gap-4">
                    <p className="w-8 h-8 rounded-full border border-white flex items-center justify-center text-white text-sm font-bold shrink-0">3</p>
                    <div>
                        <p className="text-light-blue text-xs uppercase tracking-widest">Step 3</p>
                        <h3 className="text-white font-bold text-sm uppercase tracking-widest">Add-ons</h3>
                    </div>
                </li>
                <li className="flex items-center gap-4">
                    <p className="w-8 h-8 rounded-full border border-white flex items-center justify-center text-white text-sm font-bold shrink-0">4</p>
                    <div>
                        <p className="text-light-blue text-xs uppercase tracking-widest">Step 4</p>
                        <h3 className="text-white font-bold text-sm uppercase tracking-widest">Summary</h3>
                    </div>
                </li>
            </ul>
        </nav>
    </aside>
  )
}

export default Sidebar