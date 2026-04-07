import React, { useState } from 'react';
import { 
  MessageSquare, 
  Send, 
  Users, 
  History, 
  Filter, 
  Search, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  MoreVertical
} from 'lucide-react';
import { Button, Card, Badge, Input, Label } from '@/src/components/common/UI';
import { BATCHES } from '@/src/data';
import { cn } from '@/src/lib/utils';

export const Communication = () => {
  const [selectedAudience, setSelectedAudience] = useState('all');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSend = () => {
    if (!message.trim()) return;
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setMessage('');
      alert('Broadcast message sent successfully!');
    }, 1500);
  };

  const logs = [
    { id: 'm1', audience: 'Morning Batch A', message: 'Reminder: Tomorrow is a holiday for Holi.', status: 'sent', timestamp: '2024-04-05T10:00:00Z', recipients: 45 },
    { id: 'm2', audience: 'All Students', message: 'New study material uploaded to the portal.', status: 'sent', timestamp: '2024-04-04T16:30:00Z', recipients: 210 },
    { id: 'm3', audience: 'Evening Batch B', message: 'Test results for Unit 2 are out.', status: 'failed', timestamp: '2024-04-03T09:15:00Z', recipients: 38 },
    { id: 'm4', audience: 'Weekend Intensive', message: 'Special guest lecture this Saturday at 11 AM.', status: 'sent', timestamp: '2024-04-02T14:45:00Z', recipients: 25 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Communication Center</h2>
          <p className="text-slate-500 text-sm mt-1">Broadcast messages and announcements to students and parents.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2">
            <History className="w-4 h-4" /> Message Logs
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-6 border-none ring-1 ring-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Send className="w-5 h-5 text-primary-600" /> New Broadcast
            </h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label>Select Audience</Label>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    onClick={() => setSelectedAudience('all')}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-xl border transition-all text-left",
                      selectedAudience === 'all' 
                        ? "bg-primary-50 border-primary-200 ring-1 ring-primary-200" 
                        : "bg-white border-slate-100 hover:border-slate-200"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn("p-2 rounded-lg", selectedAudience === 'all' ? "bg-primary-600 text-white" : "bg-slate-100 text-slate-500")}>
                        <Users className="w-4 h-4" />
                      </div>
                      <span className={cn("text-sm font-bold", selectedAudience === 'all' ? "text-primary-700" : "text-slate-700")}>All Students</span>
                    </div>
                    {selectedAudience === 'all' && <CheckCircle2 className="w-4 h-4 text-primary-600" />}
                  </button>
                  {BATCHES.map(batch => (
                    <button
                      key={batch.id}
                      onClick={() => setSelectedAudience(batch.id)}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-xl border transition-all text-left",
                        selectedAudience === batch.id 
                          ? "bg-primary-50 border-primary-200 ring-1 ring-primary-200" 
                          : "bg-white border-slate-100 hover:border-slate-200"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn("p-2 rounded-lg", selectedAudience === batch.id ? "bg-primary-600 text-white" : "bg-slate-100 text-slate-500")}>
                          <MessageSquare className="w-4 h-4" />
                        </div>
                        <span className={cn("text-sm font-bold", selectedAudience === batch.id ? "text-primary-700" : "text-slate-700")}>{batch.name}</span>
                      </div>
                      {selectedAudience === batch.id && <CheckCircle2 className="w-4 h-4 text-primary-600" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Message Content</Label>
                <textarea
                  placeholder="Type your announcement here..."
                  className="w-full h-40 bg-white border border-slate-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none resize-none"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">
                  {message.length} / 500 characters
                </p>
              </div>

              <Button 
                className="w-full gap-2 py-6 text-base shadow-lg shadow-primary-200"
                onClick={handleSend}
                disabled={isSending || !message.trim()}
              >
                {isSending ? (
                  <>
                    <Clock className="w-5 h-5 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" /> Send Broadcast
                  </>
                )}
              </Button>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 border-none ring-1 ring-slate-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900">Broadcast History</h3>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input placeholder="Search messages..." className="pl-10 h-9 w-48" />
                </div>
                <Button variant="outline" size="icon" className="h-9 w-9">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {logs.map((log) => (
                <div key={log.id} className="p-4 rounded-xl border border-slate-100 hover:border-slate-200 transition-all group">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "p-2 rounded-lg",
                        log.status === 'sent' ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                      )}>
                        {log.status === 'sent' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{log.audience}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                          {new Date(log.timestamp).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                        </p>
                      </div>
                    </div>
                    <button className="p-1 text-slate-400 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-all">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed bg-slate-50/50 p-3 rounded-lg border border-slate-100/50">
                    {log.message}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant={log.status === 'sent' ? 'success' : 'danger'}>{log.status}</Badge>
                      <span className="text-xs text-slate-400 font-medium">{log.recipients} recipients</span>
                    </div>
                    <button className="text-xs font-bold text-primary-600 hover:text-primary-700">View Details</button>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 py-2 text-sm font-semibold text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all">
              Load More History
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
};
