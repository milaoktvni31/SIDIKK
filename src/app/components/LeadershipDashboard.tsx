import { Case, Evidence, Activity, Report } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Activity as ActivityIcon, AlertCircle, CheckCircle2, Clock, FileText, FolderOpen, Package } from 'lucide-react';

interface LeadershipDashboardProps {
  cases: Case[];
  evidence: Evidence[];
  activities: Activity[];
  reports: Report[];
}

export function LeadershipDashboard({ cases, evidence, activities, reports }: LeadershipDashboardProps) {
  const activeCases = cases.filter(c => c.status === 'active').length;
  const completedCases = cases.filter(c => c.status === 'completed').length;
  const onHoldCases = cases.filter(c => c.status === 'on-hold').length;

  const processingEvidence = evidence.filter(e => e.status === 'processing').length;
  const analyzedEvidence = evidence.filter(e => e.status === 'analyzed').length;

  const inProgressActivities = activities.filter(a => a.status === 'in-progress').length;
  const completedActivities = activities.filter(a => a.status === 'completed').length;

  const pendingReports = reports.filter(r => r.status === 'review' || r.status === 'draft').length;
  const approvedReports = reports.filter(r => r.status === 'approved').length;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-red-900 mb-2">Dashboard untuk Pimpinan</h2>
        <p className="text-gray-600">Ringkasan aktivitas dan status laboratorium forensik digital</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Kasus</CardTitle>
            <FolderOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{cases.length}</div>
            <div className="flex gap-2 mt-2">
              <Badge variant="default" className="bg-blue-600">{activeCases} Aktif</Badge>
              <Badge variant="secondary">{completedCases} Selesai</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Barang Bukti</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{evidence.length}</div>
            <div className="flex gap-2 mt-2">
              <Badge variant="default" className="bg-orange-600">{processingEvidence} Proses</Badge>
              <Badge variant="secondary">{analyzedEvidence} Dianalisis</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Aktivitas</CardTitle>
            <ActivityIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{activities.length}</div>
            <div className="flex gap-2 mt-2">
              <Badge variant="default" className="bg-purple-600">{inProgressActivities} Berlangsung</Badge>
              <Badge variant="secondary">{completedActivities} Selesai</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Laporan</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{reports.length}</div>
            <div className="flex gap-2 mt-2">
              <Badge variant="default" className="bg-yellow-600">{pendingReports} Review</Badge>
              <Badge variant="secondary">{approvedReports} Approved</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Cases Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Kasus Aktif</CardTitle>
          <CardDescription>Daftar kasus yang sedang ditangani</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {cases
              .filter(c => c.status === 'active')
              .map(caseItem => {
                const caseEvidence = evidence.filter(e => e.caseId === caseItem.id);
                const caseActivities = activities.filter(a => a.caseId === caseItem.id);

                return (
                  <div
                    key={caseItem.id}
                    className="flex items-start justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{caseItem.caseName}</p>
                        <Badge variant="outline">{caseItem.caseNumber}</Badge>
                      </div>
                      <p className="text-sm text-gray-600">
                        Klien: {caseItem.client} | Analis: {caseItem.analyst}
                      </p>
                      <div className="flex gap-4 text-sm text-gray-500 mt-2">
                        <span className="flex items-center gap-1">
                          <Package className="h-3 w-3" />
                          {caseEvidence.length} Barang Bukti
                        </span>
                        <span className="flex items-center gap-1">
                          <ActivityIcon className="h-3 w-3" />
                          {caseActivities.length} Aktivitas
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Terakhir diupdate</p>
                      <p className="text-sm">{new Date(caseItem.lastUpdated).toLocaleDateString('id-ID')}</p>
                    </div>
                  </div>
                );
              })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Aktivitas Terbaru</CardTitle>
            <CardDescription>Status aktivitas forensik</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activities.slice(0, 5).map(activity => {
                const caseItem = cases.find(c => c.id === activity.caseId);
                return (
                  <div key={activity.id} className="flex items-start gap-3 p-3 border rounded-lg">
                    {activity.status === 'completed' ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                    ) : activity.status === 'in-progress' ? (
                      <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-gray-400 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.activityType}</p>
                      <p className="text-xs text-gray-600">{caseItem?.caseNumber}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {activity.performedBy} • {new Date(activity.startTime).toLocaleDateString('id-ID')}
                      </p>
                    </div>
                    <Badge
                      variant={activity.status === 'completed' ? 'secondary' : 'default'}
                      className={
                        activity.status === 'completed'
                          ? 'bg-green-100 text-green-800'
                          : activity.status === 'in-progress'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }
                    >
                      {activity.status === 'completed'
                        ? 'Selesai'
                        : activity.status === 'in-progress'
                        ? 'Berlangsung'
                        : 'Direncanakan'}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status Laporan</CardTitle>
            <CardDescription>Laporan menunggu review dan approval</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {reports.slice(0, 5).map(report => {
                const caseItem = cases.find(c => c.id === report.caseId);
                return (
                  <div key={report.id} className="flex items-start gap-3 p-3 border rounded-lg">
                    <FileText className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{report.title}</p>
                      <p className="text-xs text-gray-600">{caseItem?.caseNumber}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {report.createdBy} • {new Date(report.createdDate).toLocaleDateString('id-ID')}
                      </p>
                    </div>
                    <Badge
                      variant="default"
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
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
