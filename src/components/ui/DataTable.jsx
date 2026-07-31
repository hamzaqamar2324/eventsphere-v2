export function DataTable({ columns, data, onRowClick, empty }) {
  if (!data || data.length === 0) {
    return (
      empty || (
        <div className="py-12 text-center text-sm text-gray-500">
          No records found
        </div>
      )
    );
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-white/5">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${
                  col.align === 'right' ? 'text-right' : ''
                } ${col.width || ''}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              onClick={() => onRowClick?.(row)}
              className={`border-b border-white/5 last:border-0 transition ${
                onRowClick ? 'cursor-pointer' : ''
              } hover:bg-white/[0.02]`}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-5 py-3.5 text-sm text-gray-300 ${
                    col.align === 'right' ? 'text-right' : ''
                  }`}
                >
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
