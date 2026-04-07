import React, { useState } from 'react';
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  Clock,
  Save,
  Users,
  Search
} from 'lucide-react';
import { Button, Card, Badge, Input } from '@/src/components/common/UI';
import { Table, TableRow, TableCell } from '@/src/components/common/Table';
import { STUDENTS, BATCHES } from '@/src/data';
import { cn } from '@/src/lib/utils';

export const Attendance = () => {
  const [selectedBatch, setSelectedBatch] = useState(BATCHES[0].id);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent' | 'late'>>({});
  const [searchTerm, setSearchTerm] = useState('');

  const batchStudents = STUDENTS.filter(s => 
    s.batch.includes(BATCHES.find(b => b.id === selectedBatch)?.name || '')
  ).filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleMark = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const handleBulkMark = (status: 'present' | 'absent' | 'late') => {
    const newAttendance = { ...attendance };
    batchStudents.forEach(s => {
      newAttendance[s.id] = status;
    });
    setAttendance(newAttendance);
  };

  const stats = {
    present: Object.values(attendance).filter(v => v === 'present').length,
    absent: Object.values(attendance).filter(v => v === 'absent').length,
    late: Object.values(attendance).filter(v => v === 'late').length,
    total: batchStudents.length
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Attendance Panel</h2>
          <p className="text-slate-500 text-sm mt-1">Mark and track daily student attendance.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2">
            <Calendar className="w-4 h-4" /> History
          </Button>
          <Button size="sm" className="gap-2 bg-emerald-600 hover:bg-emerald-700">
            <Save className="w-4 h-4" /> Save Attendance
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-1 p-6 border-none ring-1 ring-slate-200 h-fit space-y-6">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Batch</label>
            <div className="space-y-2">
              {BATCHES.map(batch => (
                <button
                  key={batch.id}
                  onClick={() => setSelectedBatch(batch.id)}
                  className={cn(
                    "w-full text-left p-3 rounded-xl border transition-all",
                    selectedBatch === batch.id 
                      ? "bg-primary-50 border-primary-200 ring-1 ring-primary-200" 
                      : "bg-white border-slate-100 hover:border-slate-200"
                  )}
                >
                  <p className={cn("text-sm font-bold", selectedBatch === batch.id ? "text-primary-700" : "text-slate-700")}>
                    {batch.name}
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium mt-1">{batch.time}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Date</label>
            <Input 
              type="date" 
              value={selectedDate} 
              onChange={(e) => setSelectedDate(e.target.value)}
              className="mt-1"
            />
          </div>

          <div className="pt-6 border-t border-slate-100 space-y-4">
            <h4 className="text-sm font-bold text-slate-900">Summary</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-emerald-50 rounded-xl">
                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Present</p>
                <p className="text-lg font-bold text-emerald-700">{stats.present}</p>
              </div>
              <div className="p-3 bg-red-50 rounded-xl">
                <p className="text-[10px] font-bold text-red-600 uppercase tracking-wider">Absent</p>
                <p className="text-lg font-bold text-red-700">{stats.absent}</p>
              </div>
              <div className="p-3 bg-amber-50 rounded-xl">
                <p className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">Late</p>
                <p className="text-lg font-bold text-amber-700">{stats.late}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total</p>
                <p className="text-lg font-bold text-slate-700">{stats.total}</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-3 border-none ring-1 ring-slate-200 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-100 bg-white sticky top-0 z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input 
                placeholder="Find student..." 
                className="pl-10 h-9" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">Bulk Mark:</span>
              <Button variant="outline" size="sm" onClick={() => handleBulkMark('present')} className="text-emerald-600 hover:bg-emerald-50 border-emerald-100">
                All Present
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleBulkMark('absent')} className="text-red-600 hover:bg-red-50 border-red-100">
                All Absent
              </Button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto max-h-[600px]">
            <Table headers={['Student', 'Status', 'Actions']}>
              {batchStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img src={student.photoUrl} alt="" className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
                      <div>
                        <p className="font-semibold text-slate-900 leading-none">{student.name}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">{student.phone}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {attendance[student.id] ? (
                      <Badge variant={
                        attendance[student.id] === 'present' ? 'success' : 
                        attendance[student.id] === 'absent' ? 'danger' : 'warning'
                      }>
                        {attendance[student.id]}
                      </Badge>
                    ) : (
                      <Badge variant="default">Not Marked</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleMark(student.id, 'present')}
                        className={cn(
                          "p-2 rounded-lg transition-all",
                          attendance[student.id] === 'present' 
                            ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200" 
                            : "bg-slate-50 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600"
                        )}
                      >
                        <CheckCircle2 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleMark(student.id, 'absent')}
                        className={cn(
                          "p-2 rounded-lg transition-all",
                          attendance[student.id] === 'absent' 
                            ? "bg-red-500 text-white shadow-lg shadow-red-200" 
                            : "bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        )}
                      >
                        <XCircle className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleMark(student.id, 'late')}
                        className={cn(
                          "p-2 rounded-lg transition-all",
                          attendance[student.id] === 'late' 
                            ? "bg-amber-500 text-white shadow-lg shadow-amber-200" 
                            : "bg-slate-50 text-slate-400 hover:bg-amber-50 hover:text-amber-600"
                        )}
                      >
                        <Clock className="w-5 h-5" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </Table>
          </div>
        </Card>
      </div>
    </div>
  );
};
