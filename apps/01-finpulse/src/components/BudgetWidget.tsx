'use client'

export function BudgetWidget() {
  const budget = {
    total: 5000,
    spent: 3240,
    categories: [
      { name: 'Housing', budget: 2000, spent: 2000 },
      { name: 'Food', budget: 800, spent: 680 },
      { name: 'Transport', budget: 500, spent: 320 },
      { name: 'Entertainment', budget: 400, spent: 240 },
    ],
  }

  const percentage = (budget.spent / budget.total) * 100
  const remaining = budget.total - budget.spent

  return (
    <div className="bento-card">
      <h3 className="text-lg font-semibold mb-4">Budget Progress</h3>
      
      <div className="relative w-32 h-32 mx-auto mb-4">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="56"
            stroke="currentColor"
            strokeWidth="16"
            fill="none"
            className="text-gray-700"
          />
          <circle
            cx="64"
            cy="64"
            r="56"
            stroke="currentColor"
            strokeWidth="16"
            fill="none"
            strokeDasharray={`${(percentage / 100) * 352} 352`}
            className="text-neon-blue transition-all duration-500"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-2xl font-bold">{Math.round(percentage)}%</p>
            <p className="text-xs text-gray-500">spent</p>
          </div>
        </div>
      </div>

      <div className="text-center mb-4">
        <p className="text-gray-400">
          <span className="text-green-400 font-semibold">${remaining}</span> remaining
        </p>
      </div>

      <div className="space-y-2">
        {budget.categories.map((cat) => (
          <div key={cat.name} className="flex items-center justify-between text-sm">
            <span className="text-gray-400">{cat.name}</span>
            <div className="flex items-center space-x-2">
              <div className="w-20 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${(cat.spent / cat.budget) > 0.9 ? 'bg-red-400' : 'bg-green-400'}`}
                  style={{ width: `${(cat.spent / cat.budget) * 100}%` }}
                />
              </div>
              <span className="text-xs text-gray-500 w-12 text-right">
                ${cat.spent}/${cat.budget}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
