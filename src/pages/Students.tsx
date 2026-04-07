import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Download, 
  MoreVertical, 
  Eye, 
  Edit2, 
  Trash2,
  Phone,
  Mail,
  Calendar,
  MapPin,
  User,
  ArrowLeft
} from 'lucide-react';
import { Button, Card, Badge, Input, Label } from '@/src/components/common/UI';
import { Table, TableRow, TableCell } from '@/src/components/common/Table';
import { Modal } from '@/src/components/common/Modal';
import { STUDENTS, BATCHES } from '@/src/data';
import { Student } from '@/src/types';
import { cn } from '@/src/lib/utils';
import { useAuth } from '@/src/AuthContext';

export const Students = () => {
  const { role } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [batchFilter, setBatchFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'profile'>('list');

  const filteredStudents = useMemo(() => {
    return STUDENTS.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          student.phone.includes(searchTerm);
      const matchesBatch = batchFilter === 'all' || student.batch.includes(batchFilter);
      const matchesStatus = statusFilter === 'all' || student.status === statusFilter;
      return matchesSearch && matchesBatch && matchesStatus;
    });
  }, [searchTerm, batchFilter, statusFilter]);

  const handleViewProfile = (student: Student) => {
    setSelectedStudent(student);
    setViewMode('profile');
  };

  if (viewMode === 'profile' && selectedStudent) {
    return <StudentProfile student={selectedStudent} onBack={() => setViewMode('list')} />;
  }

  const tableHeaders = ['Student', 'Phone', 'Batch', 'Status'];
  if (role === 'admin') tableHeaders.push('Fees');
  tableHeaders.push('Actions');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Student Management</h2>
          <p className="text-slate-500 text-sm mt-1">Manage, filter, and track student records.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="hidden sm:flex gap-2">
            <Download className="w-4 h-4" /> Export CSV
          </Button>
          <Button size="sm" className="gap-2" onClick={() => setIsAddModalOpen(true)}>
            <Plus className="w-4 h-4" /> Add Student
          </Button>
        </div>
      </div>

      <Card className="p-4 border-none ring-1 ring-slate-200">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Search by name or phone..." 
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-3">
            <select 
              className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
              value={batchFilter}
              onChange={(e) => setBatchFilter(e.target.value)}
            >
              <option value="all">All Batches</option>
              {BATCHES.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
            </select>
            <select 
              className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="graduated">Graduated</option>
            </select>
          </div>
        </div>
      </Card>

      <Card className="border-none ring-1 ring-slate-200 overflow-hidden">
        <Table headers={tableHeaders}>
          {filteredStudents.map((student) => (
            <TableRow key={student.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <img src={student.photoUrl} alt="" className="w-9 h-9 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <div>
                    <p className="font-semibold text-slate-900 leading-none">{student.name}</p>
                    <p className="text-xs text-slate-400 mt-1">Joined {student.joinDate}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell>{student.phone}</TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {student.batch.map(b => (
                    <span key={b} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">
                      {b}
                    </span>
                  ))}
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={student.status === 'active' ? 'success' : student.status === 'inactive' ? 'warning' : 'info'}>
                  {student.status}
                </Badge>
              </TableCell>
              {role === 'admin' && (
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-emerald-600">₹{student.paidFees.toLocaleString()}</span>
                      <span className="text-red-500">₹{student.dueFees.toLocaleString()}</span>
                    </div>
                    <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500" 
                        style={{ width: `${(student.paidFees / student.totalFees) * 100}%` }}
                      />
                    </div>
                  </div>
                </TableCell>
              )}
              <TableCell>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" onClick={() => handleViewProfile(student)}>
                    <Eye className="w-4 h-4 text-slate-400" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Edit2 className="w-4 h-4 text-slate-400" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>

      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        title="Add New Student"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsAddModalOpen(false)}>Save Student</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="flex justify-center mb-6">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
                <User className="w-10 h-10 text-slate-300" />
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 transition-all">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Full Name</Label>
              <Input placeholder="John Doe" />
            </div>
            <div className="space-y-1">
              <Label>Phone Number</Label>
              <Input placeholder="+91 98765 43210" />
            </div>
          </div>
          <div className="space-y-1">
            <Label>Parent Name</Label>
            <Input placeholder="Parent/Guardian Name" />
          </div>
          <div className="space-y-1">
            <Label>Batch Selection</Label>
            <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none">
              <option value="">Select a batch</option>
              {BATCHES.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <Label>Total Fees (₹)</Label>
            <Input type="number" placeholder="25000" />
          </div>
        </div>
      </Modal>
    </div>
  );
};

const StudentProfile = ({ student, onBack }: { student: Student; onBack: () => void }) => {
  const { role } = useAuth();
  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to List
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-6 border-none ring-1 ring-slate-200 text-center">
            <img 
              src={student.photoUrl} 
              alt="" 
              className="w-32 h-32 rounded-2xl mx-auto object-cover border-4 border-white shadow-lg"
              referrerPolicy="no-referrer"
            />
            <h3 className="text-xl font-bold text-slate-900 mt-4">{student.name}</h3>
            <p className="text-sm text-slate-500 font-medium">{student.batch.join(', ')}</p>
            <Badge variant="success" className="mt-3">{student.status}</Badge>
            
            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-100">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Join Date</p>
                <p className="text-sm font-semibold text-slate-700 mt-1">{student.joinDate}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Student ID</p>
                <p className="text-sm font-semibold text-slate-700 mt-1">#{student.id.toUpperCase()}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-none ring-1 ring-slate-200 space-y-4">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary-500" /> Contact Details
            </h4>
            <div className="space-y-3">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Student Phone</p>
                <p className="text-sm font-medium text-slate-700">{student.phone}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Parent Name</p>
                <p className="text-sm font-medium text-slate-700">{student.parentName}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Parent Phone</p>
                <p className="text-sm font-medium text-slate-700">{student.parentPhone}</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {role === 'admin' && (
            <Card className="p-6 border-none ring-1 ring-slate-200">
              <h4 className="text-lg font-bold text-slate-900 mb-6">Fee Overview</h4>
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Fees</p>
                  <p className="text-xl font-bold text-slate-900 mt-1">₹{student.totalFees.toLocaleString()}</p>
                </div>
                <div className="p-4 bg-emerald-50 rounded-xl">
                  <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Paid Amount</p>
                  <p className="text-xl font-bold text-emerald-700 mt-1">₹{student.paidFees.toLocaleString()}</p>
                </div>
                <div className="p-4 bg-red-50 rounded-xl">
                  <p className="text-xs font-bold text-red-600 uppercase tracking-wider">Due Amount</p>
                  <p className="text-xl font-bold text-red-700 mt-1">₹{student.dueFees.toLocaleString()}</p>
                </div>
              </div>
              
              <h5 className="text-sm font-bold text-slate-900 mb-4">Payment History</h5>
              <Table headers={['Date', 'Amount', 'Installment', 'Method']}>
                <TableRow>
                  <TableCell>10 Mar 2024</TableCell>
                  <TableCell className="font-bold">₹5,000</TableCell>
                  <TableCell>2nd Installment</TableCell>
                  <TableCell><Badge variant="info">UPI</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>15 Feb 2024</TableCell>
                  <TableCell className="font-bold">₹5,000</TableCell>
                  <TableCell>1st Installment</TableCell>
                  <TableCell><Badge variant="info">Cash</Badge></TableCell>
                </TableRow>
              </Table>
            </Card>
          )}

          <Card className={cn("p-6 border-none ring-1 ring-slate-200", role !== 'admin' && "lg:col-span-3")}>
            <h4 className="text-lg font-bold text-slate-900 mb-6">Attendance History</h4>
            <div className="flex gap-2 mb-6">
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "flex-1 h-12 rounded-lg flex items-center justify-center text-[10px] font-bold",
                    i % 3 === 0 ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-600"
                  )}
                >
                  {i % 3 === 0 ? 'A' : 'P'}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                  <span className="text-slate-500">Present (85%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <span className="text-slate-500">Absent (15%)</span>
                </div>
              </div>
              <Button variant="ghost" size="sm">View Full Report</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
