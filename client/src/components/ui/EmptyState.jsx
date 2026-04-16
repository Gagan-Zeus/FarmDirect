export default function EmptyState({
  icon = 'inventory_2',
  title = 'No data available',
  description = 'There is nothing to show here yet.',
  action,
  actionText
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-24 h-24 rounded-full bg-surface-container-low flex items-center justify-center mb-6">
        <span className="material-symbols-outlined text-5xl text-outline">{icon}</span>
      </div>
      <h3 className="font-headline text-xl font-bold text-on-surface mb-2">{title}</h3>
      <p className="text-on-surface-variant max-w-sm mb-6">{description}</p>
      {action && actionText && (
        <button onClick={action} className="btn-primary">
          {actionText}
        </button>
      )}
    </div>
  )
}
