import React from 'react';
import { cn } from '@/src/lib/utils';

interface TableProps {
  headers: string[];
  children: React.ReactNode;
  className?: string;
}

export const Table = ({ headers, children, className }: TableProps) => (
  <div className={cn('w-full overflow-x-auto', className)}>
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="border-b border-slate-100 bg-slate-50/50">
          {headers.map((header) => (
            <th key={header} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {children}
      </tbody>
    </table>
  </div>
);

export const TableRow = ({ children, onClick, className, ...props }: any) => (
  <tr 
    onClick={onClick}
    className={cn(
      'hover:bg-slate-50/80 transition-colors',
      onClick && 'cursor-pointer',
      className
    )}
    {...props}
  >
    {children}
  </tr>
);

export const TableCell = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <td className={cn('px-4 py-4 text-sm text-slate-600', className)}>
    {children}
  </td>
);
