export default function PageHeader({ breadcrumb = [], actions, children }) {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-10" style={{ minHeight: 52 }}>
      <div className="flex items-center gap-1 text-sm text-gray-500">
        {breadcrumb.map((item, i) => (
          <span key={i} className="flex items-center gap-1">
            {i > 0 && <span className="text-gray-300 mx-1">›</span>}
            <span className={i === breadcrumb.length - 1 ? 'text-gray-800 font-medium' : 'hover:text-purple-700 cursor-pointer'}>
              {item}
            </span>
          </span>
        ))}
      </div>
      <div className="flex items-center gap-2">
        {actions}
      </div>
    </div>
  );
}
