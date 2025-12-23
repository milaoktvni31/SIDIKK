import { useState } from 'react';
import { Case, Report } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { FileText, Plus, Download, CheckCircle2, XCircle, Clock, Eye } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface ReportingEvaluationProps {
  cases: Case[];
  reports: Report[];
  setReports: (reports: Report[]) => void;
}

export function ReportingEvaluation({ cases, reports, setReports }: ReportingEvaluationProps) {
  const [isAddReportModalOpen, setIsAddReportModalOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const [reportForm, setReportForm] = useState({
    caseId: '',
    reportType: 'activity' as const,
    title: '',
    createdBy: ''
  });

  const [reviewNotes, setReviewNotes] = useState('');

  const handleAddReport = () => {
    const newReport: Report = {
      id: Date.now().toString(),
      ...reportForm,
      createdDate: new Date().toISOString().split('T')[0],
      status: 'draft'
    };
    setReports([...reports, newReport]);
    setIsAddReportModalOpen(false);
    setReportForm({
      caseId: '',
      reportType: 'activity',
      title: '',
      createdBy: ''
    });
  };

  const handleUpdateReportStatus = (id: string, status: Report['status'], approvedBy?: string) => {
    setReports(
      reports.map(r =>
        r.id === id
          ? {
              ...r,
              status,
              approvedBy: status === 'approved' ? approvedBy : r.approvedBy,
              approvalDate: status === 'approved' ? new Date().toISOString().split('T')[0] : r.approvalDate
            }
          : r
      )
    );
  };

  const openReviewModal = (report: Report) => {
    setSelectedReport(report);
    setIsReviewModalOpen(true);
  };

  const handleApproveReport = () => {
    if (selectedReport) {
      handleUpdateReportStatus(selectedReport.id, 'approved', 'Chief Analyst');
      setIsReviewModalOpen(false);
      setSelectedReport(null);
      setReviewNotes('');
    }
  };

  const handleRejectReport = () => {
    if (selectedReport) {
      handleUpdateReportStatus(selectedReport.id, 'rejected');
      setIsReviewModalOpen(false);
      setSelectedReport(null);
      setReviewNotes('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-red-900 mb-2">Pelaporan dan Evaluasi</h2>
          <p className="text-gray-600">Kelola laporan aktivitas dan evaluasi kinerja sistem</p>
        </div>
        <Button onClick={() => setIsAddReportModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Buat Laporan
        </Button>
      </div>

      {/* Report Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Draft</CardTitle>
            <FileText className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{reports.filter(r => r.status === 'draft').length}</div>
            <p className="text-xs text-gray-500 mt-1">Laporan dalam penyusunan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Review</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{reports.filter(r => r.status === 'review').length}</div>
            <p className="text-xs text-gray-500 mt-1">Menunggu persetujuan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Approved</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{reports.filter(r => r.status === 'approved').length}</div>
            <p className="text-xs text-gray-500 mt-1">Laporan disetujui</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Rejected</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{reports.filter(r => r.status === 'rejected').length}</div>
            <p className="text-xs text-gray-500 mt-1">Laporan ditolak</p>
          </CardContent>
        </Card>
      </div>

      {/* Pending Review Alert */}
      {reports.filter(r => r.status === 'review').length > 0 && (
        <Alert>
          <Clock className="h-4 w-4" />
          <AlertTitle>Laporan Menunggu Review</AlertTitle>
          <AlertDescription>
            Terdapat {reports.filter(r => r.status === 'review').length} laporan yang menunggu persetujuan dari
            pimpinan.
          </AlertDescription>
        </Alert>
      )}

      {/* Reports Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Laporan</CardTitle>
          <CardDescription>Laporan aktivitas dan evaluasi kinerja sistem</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nomor Kasus</TableHead>
                <TableHead>Judul Laporan</TableHead>
                <TableHead>Jenis</TableHead>
                <TableHead>Pembuat</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map(report => {
                const caseItem = cases.find(c => c.id === report.caseId);
                return (
                  <TableRow key={report.id}>
                    <TableCell>
                      <p className="font-medium">{caseItem?.caseNumber}</p>
                      <p className="text-xs text-gray-500">{caseItem?.caseName}</p>
                    </TableCell>
                    <TableCell>
                      <p className="font-medium">{report.title}</p>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {report.reportType === 'activity'
                          ? 'Laporan Aktivitas'
                          : report.reportType === 'evaluation'
                          ? 'Evaluasi'
                          : 'Laporan Akhir'}
                      </Badge>
                    </TableCell>
                    <TableCell>{report.createdBy}</TableCell>
                    <TableCell>
                      <p className="text-sm">{new Date(report.createdDate).toLocaleDateString('id-ID')}</p>
                      {report.approvalDate && (
                        <p className="text-xs text-gray-500">
                          Approved: {new Date(report.approvalDate).toLocaleDateString('id-ID')}
                        </p>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={
                          report.status === 'approved'
                            ? 'bg-green-600'
                            : report.status === 'review'
                            ? 'bg-yellow-600'
                            : report.status === 'rejected'
                            ? 'bg-red-600'
                            : 'bg-gray-600'
                        }
                      >
                        {report.status === 'approved'
                          ? 'Approved'
                          : report.status === 'review'
                          ? 'Review'
                          : report.status === 'rejected'
                          ? 'Ditolak'
                          : 'Draft'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {report.status === 'draft' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUpdateReportStatus(report.id, 'review')}
                          >
                            Submit Review
                          </Button>
                        )}
                        {report.status === 'review' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openReviewModal(report)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            Review
                          </Button>
                        )}
                        {report.status === 'approved' && (
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* System Evaluation Section */}
      <Card>
        <CardHeader>
          <CardTitle>Evaluasi Kinerja Sistem</CardTitle>
          <CardDescription>Dashboard evaluasi untuk pimpinan</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Rata-rata Waktu Penyelesaian Kasus</p>
                <p className="text-3xl font-medium">14 Hari</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="h-2 flex-1 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-600 w-3/4"></div>
                  </div>
                  <p className="text-xs text-gray-500">Target: 21 hari</p>
                </div>
              </div>

              <div className="p-4 border rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Tingkat Approval Laporan</p>
                <p className="text-3xl font-medium">
                  {reports.length > 0
                    ? Math.round((reports.filter(r => r.status === 'approved').length / reports.length) * 100)
                    : 0}
                  %
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="h-2 flex-1 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600"
                      style={{
                        width: `${
                          reports.length > 0
                            ? (reports.filter(r => r.status === 'approved').length / reports.length) * 100
                            : 0
                        }%`
                      }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500">Target: 90%</p>
                </div>
              </div>

              <div className="p-4 border rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Produktivitas Analis</p>
                <p className="text-3xl font-medium">
                  {cases.filter(c => c.status === 'completed').length} Kasus
                </p>
                <p className="text-xs text-gray-500 mt-2">Kasus selesai bulan ini</p>
              </div>

              <div className="p-4 border rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Compliance Score</p>
                <p className="text-3xl font-medium">95%</p>
                <p className="text-xs text-gray-500 mt-2">
                  Chain of custody & dokumentasi lengkap
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Evaluasi
              </Button>
              <Button variant="outline" size="sm">
                Generate Dashboard PDF
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add Report Modal */}
      <Dialog open={isAddReportModalOpen} onOpenChange={setIsAddReportModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Buat Laporan Baru</DialogTitle>
            <DialogDescription>
              Pembuatan laporan aktivitas, review dan approval, atau evaluasi kinerja sistem
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reportCaseId">Kasus</Label>
              <Select
                value={reportForm.caseId}
                onValueChange={value => setReportForm({ ...reportForm, caseId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih kasus" />
                </SelectTrigger>
                <SelectContent>
                  {cases.map(c => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.caseNumber} - {c.caseName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reportType">Jenis Laporan</Label>
              <Select
                value={reportForm.reportType}
                onValueChange={(value: any) => setReportForm({ ...reportForm, reportType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="activity">Laporan Aktivitas</SelectItem>
                  <SelectItem value="evaluation">Evaluasi Kinerja</SelectItem>
                  <SelectItem value="final">Laporan Akhir</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reportTitle">Judul Laporan</Label>
              <Input
                id="reportTitle"
                placeholder="Judul laporan..."
                value={reportForm.title}
                onChange={e => setReportForm({ ...reportForm, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reportCreatedBy">Pembuat Laporan</Label>
              <Input
                id="reportCreatedBy"
                placeholder="Nama pembuat"
                value={reportForm.createdBy}
                onChange={e => setReportForm({ ...reportForm, createdBy: e.target.value })}
              />
            </div>
            <Alert>
              <FileText className="h-4 w-4" />
              <AlertTitle>Informasi</AlertTitle>
              <AlertDescription>
                Laporan akan dibuat dengan status "Draft". Submit untuk review setelah laporan selesai disusun.
              </AlertDescription>
            </Alert>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddReportModalOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleAddReport}>Buat Draft</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Review Modal */}
      <Dialog open={isReviewModalOpen} onOpenChange={setIsReviewModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Review dan Approval Laporan</DialogTitle>
            <DialogDescription>
              {selectedReport?.title}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {selectedReport && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4 p-4 border rounded-lg bg-gray-50">
                  <div>
                    <p className="text-sm text-gray-600">Nomor Kasus</p>
                    <p className="font-medium">
                      {cases.find(c => c.id === selectedReport.caseId)?.caseNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Jenis Laporan</p>
                    <p className="font-medium">
                      {selectedReport.reportType === 'activity'
                        ? 'Laporan Aktivitas'
                        : selectedReport.reportType === 'evaluation'
                        ? 'Evaluasi'
                        : 'Laporan Akhir'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Pembuat</p>
                    <p className="font-medium">{selectedReport.createdBy}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Tanggal</p>
                    <p className="font-medium">
                      {new Date(selectedReport.createdDate).toLocaleDateString('id-ID')}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reviewNotes">Catatan Review</Label>
                  <Textarea
                    id="reviewNotes"
                    placeholder="Tambahkan catatan review (opsional)..."
                    value={reviewNotes}
                    onChange={e => setReviewNotes(e.target.value)}
                    rows={4}
                  />
                </div>
              </div>
            )}
          </div>
          <DialogFooter className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setIsReviewModalOpen(false);
                setSelectedReport(null);
                setReviewNotes('');
              }}
            >
              Batal
            </Button>
            <Button variant="destructive" onClick={handleRejectReport}>
              <XCircle className="h-4 w-4 mr-2" />
              Tolak
            </Button>
            <Button onClick={handleApproveReport} className="bg-green-600 hover:bg-green-700">
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
