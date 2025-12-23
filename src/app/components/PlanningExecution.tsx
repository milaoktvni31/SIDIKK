import { useState } from 'react';
import { Case, Activity } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar, Clock, Plus, CheckCircle2, AlertCircle } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';

interface PlanningExecutionProps {
  cases: Case[];
  activities: Activity[];
  setActivities: (activities: Activity[]) => void;
}

export function PlanningExecution({ cases, activities, setActivities }: PlanningExecutionProps) {
  const [isAddActivityModalOpen, setIsAddActivityModalOpen] = useState(false);
  const [isLogbookModalOpen, setIsLogbookModalOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  const [activityForm, setActivityForm] = useState({
    caseId: '',
    activityType: '',
    purpose: '',
    method: '',
    startTime: '',
    endTime: '',
    performedBy: '',
    status: 'planned' as const
  });

  const [logbookEntry, setLogbookEntry] = useState({
    action: '',
    notes: ''
  });

  const handleAddActivity = () => {
    const newActivity: Activity = {
      id: Date.now().toString(),
      ...activityForm
    };
    setActivities([...activities, newActivity]);
    setIsAddActivityModalOpen(false);
    setActivityForm({
      caseId: '',
      activityType: '',
      purpose: '',
      method: '',
      startTime: '',
      endTime: '',
      performedBy: '',
      status: 'planned'
    });
  };

  const handleUpdateActivityStatus = (id: string, status: Activity['status']) => {
    setActivities(
      activities.map(a => (a.id === id ? { ...a, status } : a))
    );
  };

  const activeCases = cases.filter(c => c.status === 'active');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-red-900 mb-2">Perencanaan dan Pelaksanaan</h2>
          <p className="text-gray-600">Kelola aktivitas forensik dan logbook</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setIsAddActivityModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Rencana Kegiatan
          </Button>
          <Button onClick={() => setIsLogbookModalOpen(true)} variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Logbook
          </Button>
        </div>
      </div>

      {/* Activity Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Direncanakan</CardTitle>
            <AlertCircle className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{activities.filter(a => a.status === 'planned').length}</div>
            <p className="text-xs text-gray-500 mt-1">Aktivitas yang akan dilakukan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Sedang Berlangsung</CardTitle>
            <Clock className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{activities.filter(a => a.status === 'in-progress').length}</div>
            <p className="text-xs text-gray-500 mt-1">Aktivitas yang sedang dikerjakan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Selesai</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{activities.filter(a => a.status === 'completed').length}</div>
            <p className="text-xs text-gray-500 mt-1">Aktivitas yang telah selesai</p>
          </CardContent>
        </Card>
      </div>

      {/* Activities Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Aktivitas</CardTitle>
          <CardDescription>Rencana dan pelaksanaan kegiatan forensik</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nomor Kasus</TableHead>
                <TableHead>Jenis Aktivitas</TableHead>
                <TableHead>Tujuan</TableHead>
                <TableHead>Metode</TableHead>
                <TableHead>Waktu</TableHead>
                <TableHead>Pelaksana</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map(activity => {
                const caseItem = cases.find(c => c.id === activity.caseId);
                return (
                  <TableRow key={activity.id}>
                    <TableCell>
                      <p className="font-medium">{caseItem?.caseNumber}</p>
                      <p className="text-xs text-gray-500">{caseItem?.caseName}</p>
                    </TableCell>
                    <TableCell>{activity.activityType}</TableCell>
                    <TableCell>
                      <p className="text-sm max-w-xs truncate">{activity.purpose}</p>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm max-w-xs truncate">{activity.method}</p>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm">
                        {new Date(activity.startTime).toLocaleDateString('id-ID')}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(activity.startTime).toLocaleTimeString('id-ID', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                        {activity.endTime &&
                          ` - ${new Date(activity.endTime).toLocaleTimeString('id-ID', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}`}
                      </p>
                    </TableCell>
                    <TableCell>{activity.performedBy}</TableCell>
                    <TableCell>
                      <Badge
                        className={
                          activity.status === 'completed'
                            ? 'bg-green-600'
                            : activity.status === 'in-progress'
                            ? 'bg-blue-600'
                            : activity.status === 'cancelled'
                            ? 'bg-red-600'
                            : 'bg-gray-600'
                        }
                      >
                        {activity.status === 'completed'
                          ? 'Selesai'
                          : activity.status === 'in-progress'
                          ? 'Berlangsung'
                          : activity.status === 'cancelled'
                          ? 'Dibatalkan'
                          : 'Direncanakan'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={activity.status}
                        onValueChange={(value: Activity['status']) =>
                          handleUpdateActivityStatus(activity.id, value)
                        }
                      >
                        <SelectTrigger className="w-[140px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="planned">Direncanakan</SelectItem>
                          <SelectItem value="in-progress">Berlangsung</SelectItem>
                          <SelectItem value="cancelled">Dibatalkan</SelectItem>
                          <SelectItem value="completed">Selesai</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Hash Value Recording Section */}
      <Card>
        <CardHeader>
          <CardTitle>Pencatatan Hash Value</CardTitle>
          <CardDescription>
            Dokumentasi hash value untuk integritas barang bukti dan forensic image
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Barang Bukti Asli</Label>
                <div className="p-4 border rounded-lg bg-gray-50">
                  <p className="text-xs text-gray-600 mb-2">MD5 Hash</p>
                  <p className="font-mono text-sm break-all">a1b2c3d4e5f6789012345678901234567890</p>
                  <p className="text-xs text-gray-600 mt-3 mb-2">SHA-256 Hash</p>
                  <p className="font-mono text-sm break-all">
                    1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Forensic Image</Label>
                <div className="p-4 border rounded-lg bg-gray-50">
                  <p className="text-xs text-gray-600 mb-2">MD5 Hash</p>
                  <p className="font-mono text-sm break-all">a1b2c3d4e5f6789012345678901234567890</p>
                  <p className="text-xs text-gray-600 mt-3 mb-2">SHA-256 Hash</p>
                  <p className="font-mono text-sm break-all">
                    1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <p className="text-sm text-green-600">Hash values match - Integrity verified</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                Calculate Hash
              </Button>
              <Button variant="outline" size="sm">
                Verify Hash
              </Button>
              <Button variant="outline" size="sm">
                Export Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add Activity Modal */}
      <Dialog open={isAddActivityModalOpen} onOpenChange={setIsAddActivityModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Rencana Kegiatan Baru</DialogTitle>
            <DialogDescription>
              Masukkan detail rencana kegiatan forensik (Tujuan, Metode, Jangka Waktu)
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="activityCaseId">Kasus</Label>
              <Select
                value={activityForm.caseId}
                onValueChange={value => setActivityForm({ ...activityForm, caseId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih kasus" />
                </SelectTrigger>
                <SelectContent>
                  {activeCases.map(c => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.caseNumber} - {c.caseName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="activityType">Jenis Aktivitas</Label>
                <Input
                  id="activityType"
                  placeholder="Disk Imaging, Log Analysis, dll"
                  value={activityForm.activityType}
                  onChange={e => setActivityForm({ ...activityForm, activityType: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="performedBy">Pelaksana</Label>
                <Input
                  id="performedBy"
                  placeholder="Nama pelaksana"
                  value={activityForm.performedBy}
                  onChange={e => setActivityForm({ ...activityForm, performedBy: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="purpose">Tujuan</Label>
              <Textarea
                id="purpose"
                placeholder="Tujuan dari aktivitas ini..."
                value={activityForm.purpose}
                onChange={e => setActivityForm({ ...activityForm, purpose: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="method">Metode yang Digunakan</Label>
              <Textarea
                id="method"
                placeholder="Metode dan tools yang akan digunakan..."
                value={activityForm.method}
                onChange={e => setActivityForm({ ...activityForm, method: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startTime">Waktu Mulai</Label>
                <Input
                  id="startTime"
                  type="datetime-local"
                  value={activityForm.startTime}
                  onChange={e => setActivityForm({ ...activityForm, startTime: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endTime">Waktu Selesai (Estimasi)</Label>
                <Input
                  id="endTime"
                  type="datetime-local"
                  value={activityForm.endTime}
                  onChange={e => setActivityForm({ ...activityForm, endTime: e.target.value })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddActivityModalOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleAddActivity}>Simpan Rencana</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Logbook Modal */}
      <Dialog open={isLogbookModalOpen} onOpenChange={setIsLogbookModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Logbook Tindakan</DialogTitle>
            <DialogDescription>Catat setiap tindakan yang dilakukan pada aktivitas forensik</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="logbookActivity">Aktivitas</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih aktivitas" />
                </SelectTrigger>
                <SelectContent>
                  {activities
                    .filter(a => a.status !== 'completed')
                    .map(a => {
                      const caseItem = cases.find(c => c.id === a.caseId);
                      return (
                        <SelectItem key={a.id} value={a.id}>
                          {caseItem?.caseNumber} - {a.activityType}
                        </SelectItem>
                      );
                    })}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="logAction">Tindakan</Label>
              <Input
                id="logAction"
                placeholder="Deskripsi singkat tindakan"
                value={logbookEntry.action}
                onChange={e => setLogbookEntry({ ...logbookEntry, action: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="logNotes">Catatan Detail</Label>
              <Textarea
                id="logNotes"
                placeholder="Catatan lengkap mengenai tindakan yang dilakukan..."
                value={logbookEntry.notes}
                onChange={e => setLogbookEntry({ ...logbookEntry, notes: e.target.value })}
                rows={6}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsLogbookModalOpen(false)}>
              Batal
            </Button>
            <Button
              onClick={() => {
                // Here you would save the logbook entry
                setIsLogbookModalOpen(false);
                setLogbookEntry({ action: '', notes: '' });
              }}
            >
              Simpan ke Logbook
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
