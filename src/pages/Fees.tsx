import React, { useState } from 'react';
import { 
  CreditCard, 
  Search, 
  Plus, 
  Download, 
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  History,
  FileText
} from 'lucide-react';
import { Button, Card, Badge, Input, Label } from '@/src/components/common/UI';
import { Table, TableRow, TableCell } from '@/src/components/common/Table';
import { Modal } from '@/src/components/common/Modal';
import { STUDENTS } from '@/src/data';
import { Student } from '@/src/types';
import { cn } from '@/src/lib/utils';

export const Fees = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const filteredStudents = STUDENTS.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.phone.includes(searchTerm)
  );

  const handleOpenPayment = (student: Student) => {
    setSelectedStudent(student);
    setIsPaymentModalOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Fee Management</h2>
          <p className="text-slate-500 text-sm mt-1">Track collections, pending dues, and generate receipts.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2">
            <History className="w-4 h-4" /> Collection History
          </Button>
          <Button size="sm" className="gap-2">
            <TrendingUp className="w-4 h-4" /> Financial Reports
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 border-none ring-1 ring-slate-200 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <CreditCard className="w-6 h-6" />
            </div>
            <Badge className="bg-white/20 text-white border-none">This Month</Badge>
          </div>
          <p className="text-primary-100 text-sm font-medium">Total Collected</p>
          <h3 className="text-2xl font-bold mt-1">₹1,45,000</h3>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-primary-100">
            <TrendingUp className="w-3 h-3" /> +15% from last month
          </div>
        </Card>

        <Card className="p-6 border-none ring-1 ring-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-red-50 text-red-600 rounded-lg">
              <AlertCircle className="w-6 h-6" />
            </div>
            <Badge variant="danger">High Priority</Badge>
          </div>
          <p className="text-slate-500 text-sm font-medium">Total Outstanding</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">₹52,400</h3>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-4">12 Defaulters Found</p>
        </Card>

        <Card className="p-6 border-none ring-1 ring-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <Badge variant="success">Healthy</Badge>
          </div>
          <p className="text-slate-500 text-sm font-medium">Collection Rate</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">82.5%</h3>
          <div className="mt-4 w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-[82.5%]" />
          </div>
        </Card>
      </div>

      <Card className="border-none ring-1 ring-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Search student..." 
              className="pl-10 h-9" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="w-4 h-4" /> Export Report
            </Button>
          </div>
        </div>

        <Table headers={['Student', 'Total Fee', 'Paid', 'Due', 'Status', 'Actions']}>
          {filteredStudents.map((student) => (
            <TableRow key={student.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <img src={student.photoUrl} alt="" className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
                  <div>
                    <p className="font-semibold text-slate-900 leading-none">{student.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">{student.batch[0]}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="font-medium">₹{student.totalFees.toLocaleString()}</TableCell>
              <TableCell className="text-emerald-600 font-bold">₹{student.paidFees.toLocaleString()}</TableCell>
              <TableCell className="text-red-500 font-bold">₹{student.dueFees.toLocaleString()}</TableCell>
              <TableCell>
                <Badge variant={student.dueFees === 0 ? 'success' : student.dueFees > 10000 ? 'danger' : 'warning'}>
                  {student.dueFees === 0 ? 'Paid' : 'Pending'}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    className="gap-2"
                    onClick={() => handleOpenPayment(student)}
                    disabled={student.dueFees === 0}
                  >
                    <Plus className="w-3 h-3" /> Record Payment
                  </Button>
                  <Button variant="ghost" size="icon">
                    <FileText className="w-4 h-4 text-slate-400" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>

      <Modal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        title="Record Payment"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsPaymentModalOpen(false)}>Cancel</Button>
            <Button className="gap-2">
              <CreditCard className="w-4 h-4" /> Confirm Payment
            </Button>
          </>
        }
      >
        {selectedStudent && (
          <div className="space-y-6">
            <div className="p-4 bg-slate-50 rounded-xl flex items-center gap-4">
              <img src={selectedStudent.photoUrl} alt="" className="w-12 h-12 rounded-full" referrerPolicy="no-referrer" />
              <div>
                <p className="font-bold text-slate-900">{selectedStudent.name}</p>
                <p className="text-xs text-slate-500">Outstanding Balance: <span className="text-red-600 font-bold">₹{selectedStudent.dueFees.toLocaleString()}</span></p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <Label>Payment Amount (₹)</Label>
                <Input type="number" placeholder="Enter amount" defaultValue={selectedStudent.dueFees} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label>Payment Method</Label>
                  <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none">
                    <option value="upi">UPI / GPay</option>
                    <option value="cash">Cash</option>
                    <option value="bank">Bank Transfer</option>
                    <option value="card">Credit/Debit Card</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <Label>Installment</Label>
                  <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none">
                    <option value="1">1st Installment</option>
                    <option value="2">2nd Installment</option>
                    <option value="3">Final Payment</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <Label>Notes (Optional)</Label>
                <Input placeholder="Any additional details..." />
              </div>
              <div className="flex items-center gap-2 p-3 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium">
                <CheckCircle2 className="w-4 h-4" />
                A digital receipt will be automatically generated and sent to the parent.
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
