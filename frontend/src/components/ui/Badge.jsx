import React from 'react'

const Badge = ({ status }) => {
  const styles = {
    pending: 'text-blue-700 bg-blue-50 border-blue-200',
    confirmed: 'text-green-700 bg-green-50 border-green-200',
    cancelled: 'text-red-700 bg-red-50 border-red-200',
    low: 'text-amber-700 bg-amber-50 border-amber-200',
    out: 'text-red-700 bg-red-50 border-red-200',
    in: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  }

  const labels = {
    pending: 'Pending',
    confirmed: 'Confirmed',
    cancelled: 'Cancelled',
    low: 'Low Stock',
    out: 'Out of Stock',
    in: 'In Stock'
  }

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${styles[status] || 'text-slate-600 bg-slate-50 border-slate-200'}`}>
      {labels[status] || status}
    </span>
  )
}

export default Badge
