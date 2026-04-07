import React from 'react';
import { 
  Users, 
  CalendarCheck, 
  CreditCard, 
  AlertCircle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock
} from 'lucide-react';
import { Card, Badge } from '@/src/components/common/UI';
import { Table, TableRow, TableCell } from '@/src/components/common/Table';
import { STUDENTS, ACTIVITY_LOGS } from '@/src/data';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '@/src/AuthContext';
import { cn } from '@/src/lib/utils';

export const Dashboard = () => {
  const { role } = useAuth();
  const totalStudents = STUDENTS.length;
  const activeStudents = STUDENTS.filter(s => s.status === 'active').length;
  const attendanceRate = 92.5; // Mock
  const totalFeesCollected = STUDENTS.reduce((acc, s) => acc + s.paidFees, 0);
  const pendingFees = STUDENTS.reduce((acc, s) => acc + s.dueFees, 0);

  const defaulters = STUDENTS.filter(s => s.dueFees > 5000).sort((a, b) => b.dueFees - a.dueFees);

  const stats = [
    { label: 'Total Students', value: totalStudents, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+12%', trendUp: true },
    { label: 'Attendance Rate', value: `${attendanceRate}%`, icon: CalendarCheck, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '+2.4%', trendUp: true },
    { label: 'Fees Collected', value: `₹${totalFeesCollected.toLocaleString()}`, icon: CreditCard, color: 'text-indigo-600', bg: 'bg-indigo-50', trend: '+₹45k', trendUp: true, adminOnly: true },
    { label: 'Pending Fees', value: `₹${pendingFees.toLocaleString()}`, icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50', trend: '-₹12k', trendUp: false, adminOnly: true },
  ].filter(stat => !stat.adminOnly || role === 'admin');

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Dashboard Overview</h2>
          <p className="text-slate-500 text-sm mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
          <Badge variant="info" className="px-3 py-1">Academic Year 2024-25</Badge>
        </div>
      </div>

      <div className={cn(
        "grid gap-6",
        role === 'admin' ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4" : "grid-cols-1 md:grid-cols-2"
      )}>
        {stats.map((stat) => (
          <Card key={stat.label} className="p-6 hover:shadow-md transition-shadow border-none ring-1 ring-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
                stat.trendUp ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
              )}>
                {stat.trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {role === 'admin' && (
          <Card className="lg:col-span-2 p-6 border-none ring-1 ring-slate-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900">Fee Defaulters</h3>
              <button className="text-sm font-semibold text-primary-600 hover:text-primary-700">View All</button>
            </div>
            <Table headers={['Student', 'Batch', 'Due Amount', 'Status']}>
              {defaulters.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img src={student.photoUrl} alt="" className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
                      <span className="font-medium text-slate-900">{student.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{student.batch[0]}</TableCell>
                  <TableCell>
                    <span className="font-bold text-red-600">₹{student.dueFees.toLocaleString()}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="danger">Pending</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </Table>
          </Card>
        )}

        <Card className={cn("p-6 border-none ring-1 ring-slate-200", role !== 'admin' && "lg:col-span-3")}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
            <Clock className="w-5 h-5 text-slate-400" />
          </div>
          <div className={cn("space-y-6", role !== 'admin' && "grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 space-y-0")}>
            {ACTIVITY_LOGS.map((log) => (
              <div key={log.id} className="flex gap-4">
                <div className={cn(
                  "w-2 h-2 rounded-full mt-2 shrink-0",
                  log.type === 'success' ? "bg-emerald-500" : 
                  log.type === 'warning' ? "bg-amber-500" : 
                  log.type === 'info' ? "bg-blue-500" : "bg-red-500"
                )} />
                <div className="space-y-1">
                  <p className="text-sm text-slate-800 font-medium leading-tight">{log.action}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{log.user}</span>
                    <span className="text-[10px] text-slate-400">•</span>
                    <span className="text-[10px] text-slate-400">{formatDistanceToNow(new Date(log.timestamp))} ago</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-2 text-sm font-semibold text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all">
            View All Activity
          </button>
        </Card>
      </div>
    </div>
  );
};
