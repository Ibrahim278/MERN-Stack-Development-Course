function DataList({ items, renderItem, emptyMessage = 'No items found.' }) {
  if (items.length === 0) {
    return <p className="empty-state">{emptyMessage}</p>
  }

  return (
    <div className="data-list">
      {items.map((item, index) => (
        <div key={item.id ?? index}>
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  )
}

export default DataList
