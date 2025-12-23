import { useState } from 'react';
import { Case, Evidence } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { FolderOpen, Plus, Search, Package, Edit, Trash2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';

interface CaseManagementProps {
  cases: Case[];
  evidence: Evidence[];
  setCases: (cases: Case[]) => void;
  setEvidence: (evidence: Evidence[]) => void;
}

export function CaseManagement({ cases, evidence, setCases, setEvidence }: CaseManagementProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isAddCaseModalOpen, setIsAddCaseModalOpen] = useState(false);
  const [isAddEvidenceModalOpen, setIsAddEvidenceModalOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);

  // Case form state
  const [caseForm, setCaseForm] = useState({
    caseNumber: '',
    caseName: '',
    refNumber: '',
    client: '',
    analyst: '',
    status: 'active' as const
  });

  // Evidence form state
  const [evidenceForm, setEvidenceForm] = useState({
    caseId: '',
    deviceType: 'PC' as const,
    brand: '',
    model: '',
    serialNumber: '',
    physicalCondition: '',
    hashValue: ''
  });

  const filteredCases = cases.filter(c => {
    const matchesSearch =
      c.caseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.caseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.client.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddCase = () => {
    const newCase: Case = {
      id: Date.now().toString(),
      ...caseForm,
      createdDate: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0]
    };
    setCases([...cases, newCase]);
    setIsAddCaseModalOpen(false);
    setCaseForm({
      caseNumber: '',
      caseName: '',
      refNumber: '',
      client: '',
      analyst: '',
      status: 'active'
    });
  };

  const handleAddEvidence = () => {
    const newEvidence: Evidence = {
      id: Date.now().toString(),
      ...evidenceForm,
      receivedDate: new Date().toISOString().split('T')[0],
      status: 'received'
    };
    setEvidence([...evidence, newEvidence]);
    setIsAddEvidenceModalOpen(false);
    setEvidenceForm({
      caseId: '',
      deviceType: 'PC',
      brand: '',
      model: '',
      serialNumber: '',
      physicalCondition: '',
      hashValue: ''
    });
  };

  const handleDeleteCase = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus kasus ini?')) {
      setCases(cases.filter(c => c.id !== id));
      setEvidence(evidence.filter(e => e.caseId !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-red-900 mb-2">Manajemen Kasus dan Barang Bukti</h2>
          <p className="text-gray-600">Kelola kasus forensik dan barang bukti</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setIsAddCaseModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Registrasi Kasus
          </Button>
          <Button onClick={() => setIsAddEvidenceModalOpen(true)} variant="outline">
            <Package className="h-4 w-4 mr-2" />
            Registrasi Barang Bukti
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Cari kasus, nomor kasus, atau klien..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="active">Aktif</SelectItem>
                <SelectItem value="completed">Selesai</SelectItem>
                <SelectItem value="on-hold">On Hold</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Cases Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Kasus</CardTitle>
          <CardDescription>Kasus forensik yang terdaftar di sistem</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nomor Kasus</TableHead>
                <TableHead>Nama Kasus</TableHead>
                <TableHead>Klien</TableHead>
                <TableHead>Analis</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Barang Bukti</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCases.map(caseItem => {
                const caseEvidence = evidence.filter(e => e.caseId === caseItem.id);
                return (
                  <TableRow key={caseItem.id}>
                    <TableCell>{caseItem.caseNumber}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{caseItem.caseName}</p>
                        <p className="text-sm text-gray-500">Ref: {caseItem.refNumber}</p>
                      </div>
                    </TableCell>
                    <TableCell>{caseItem.client}</TableCell>
                    <TableCell>{caseItem.analyst}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          caseItem.status === 'active'
                            ? 'default'
                            : caseItem.status === 'completed'
                            ? 'secondary'
                            : caseItem.status === 'cancelled'
                            ? 'thirdary'
                            : 'outline'
                        }
                        className={
                          caseItem.status === 'active'
                            ? 'bg-blue-600'
                            : caseItem.status === 'completed'
                            ? 'bg-green-600'
                            : caseItem.status === 'cancelled'
                            ? 'bg-red-600'
                            : ''
                        }
                      >
                        {caseItem.status === 'active'
                          ? 'Aktif'
                          : caseItem.status === 'completed'
                          ? 'Selesai'
                          : caseItem.status === 'cancelled'
                          ? 'Dibatalkan'
                          : 'On Hold'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1">
                        <Package className="h-4 w-4 text-gray-400" />
                        {caseEvidence.length}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedCase(caseItem)}
                        >
                          <FolderOpen className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteCase(caseItem.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Case Modal */}
      <Dialog open={isAddCaseModalOpen} onOpenChange={setIsAddCaseModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Registrasi Kasus Baru</DialogTitle>
            <DialogDescription>Masukkan informasi kasus forensik</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="caseNumber">Nomor Kasus</Label>
              <Input
                id="caseNumber"
                placeholder="CASE-2025-XXX"
                value={caseForm.caseNumber}
                onChange={e => setCaseForm({ ...caseForm, caseNumber: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="refNumber">Nomor Referensi</Label>
              <Input
                id="refNumber"
                placeholder="REF-XXX-2025"
                value={caseForm.refNumber}
                onChange={e => setCaseForm({ ...caseForm, refNumber: e.target.value })}
              />
            </div>
            <div className="space-y-2 col-span-2">
              <Label htmlFor="caseName">Nama Kasus</Label>
              <Input
                id="caseName"
                placeholder="Deskripsi singkat kasus"
                value={caseForm.caseName}
                onChange={e => setCaseForm({ ...caseForm, caseName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="client">Klien</Label>
              <Input
                id="client"
                placeholder="Nama klien"
                value={caseForm.client}
                onChange={e => setCaseForm({ ...caseForm, client: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="analyst">Analis</Label>
              <Input
                id="analyst"
                placeholder="Nama analis"
                value={caseForm.analyst}
                onChange={e => setCaseForm({ ...caseForm, analyst: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddCaseModalOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleAddCase}>Simpan Kasus</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Evidence Modal */}
      <Dialog open={isAddEvidenceModalOpen} onOpenChange={setIsAddEvidenceModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Registrasi Barang Bukti</DialogTitle>
            <DialogDescription>Masukkan informasi barang bukti digital</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2 col-span-2">
              <Label htmlFor="evidenceCaseId">Kasus</Label>
              <Select
                value={evidenceForm.caseId}
                onValueChange={value => setEvidenceForm({ ...evidenceForm, caseId: value })}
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
              <Label htmlFor="deviceType">Jenis Perangkat</Label>
              <Select
                value={evidenceForm.deviceType}
                onValueChange={(value: any) => setEvidenceForm({ ...evidenceForm, deviceType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PC">PC/Desktop</SelectItem>
                  <SelectItem value="Mobile">Mobile/Smartphone</SelectItem>
                  <SelectItem value="Server">Server</SelectItem>
                  <SelectItem value="Storage">Storage Device</SelectItem>
                  <SelectItem value="Other">Lainnya</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="brand">Merk</Label>
              <Input
                id="brand"
                placeholder="Dell, HP, Samsung, dll"
                value={evidenceForm.brand}
                onChange={e => setEvidenceForm({ ...evidenceForm, brand: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="model">Model</Label>
              <Input
                id="model"
                placeholder="Model perangkat"
                value={evidenceForm.model}
                onChange={e => setEvidenceForm({ ...evidenceForm, model: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="serialNumber">Nomor Seri</Label>
              <Input
                id="serialNumber"
                placeholder="Serial number"
                value={evidenceForm.serialNumber}
                onChange={e => setEvidenceForm({ ...evidenceForm, serialNumber: e.target.value })}
              />
            </div>
            <div className="space-y-2 col-span-2">
              <Label htmlFor="physicalCondition">Kondisi Fisik</Label>
              <Input
                id="physicalCondition"
                placeholder="Deskripsi kondisi fisik barang bukti"
                value={evidenceForm.physicalCondition}
                onChange={e => setEvidenceForm({ ...evidenceForm, physicalCondition: e.target.value })}
              />
            </div>
            <div className="space-y-2 col-span-2">
              <Label htmlFor="hashValue">Hash Value (Opsional)</Label>
              <Input
                id="hashValue"
                placeholder="MD5/SHA-256 hash value"
                value={evidenceForm.hashValue}
                onChange={e => setEvidenceForm({ ...evidenceForm, hashValue: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddEvidenceModalOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleAddEvidence}>Simpan Barang Bukti</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Case Detail Modal */}
      {selectedCase && (
        <Dialog open={!!selectedCase} onOpenChange={() => setSelectedCase(null)}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>{selectedCase.caseName}</DialogTitle>
              <DialogDescription>{selectedCase.caseNumber}</DialogDescription>
            </DialogHeader>
            <Tabs defaultValue="info">
              <TabsList>
                <TabsTrigger value="info">Informasi</TabsTrigger>
                <TabsTrigger value="evidence">Barang Bukti</TabsTrigger>
                <TabsTrigger value="custody">Chain of Custody</TabsTrigger>
              </TabsList>
              <TabsContent value="info" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Nomor Referensi</p>
                    <p className="font-medium">{selectedCase.refNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <Badge>{selectedCase.status}</Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Klien</p>
                    <p className="font-medium">{selectedCase.client}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Analis</p>
                    <p className="font-medium">{selectedCase.analyst}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Tanggal Dibuat</p>
                    <p className="font-medium">{new Date(selectedCase.createdDate).toLocaleDateString('id-ID')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Terakhir Diupdate</p>
                    <p className="font-medium">{new Date(selectedCase.lastUpdated).toLocaleDateString('id-ID')}</p>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="evidence">
                <div className="space-y-3">
                  {evidence
                    .filter(e => e.caseId === selectedCase.id)
                    .map(e => (
                      <div key={e.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline">{e.deviceType}</Badge>
                              <p className="font-medium">{e.brand} {e.model}</p>
                            </div>
                            <p className="text-sm text-gray-600">S/N: {e.serialNumber}</p>
                            <p className="text-sm text-gray-600">Kondisi: {e.physicalCondition}</p>
                            {e.hashValue && (
                              <p className="text-xs text-gray-500 font-mono">Hash: {e.hashValue}</p>
                            )}
                          </div>
                          <Badge
                            className={
                              e.status === 'analyzed'
                                ? 'bg-green-600'
                                : e.status === 'processing'
                                ? 'bg-blue-600'
                                : 'bg-gray-600'
                            }
                          >
                            {e.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                </div>
              </TabsContent>
              <TabsContent value="custody">
                <div className="text-center text-gray-500 py-8">
                  <p>Chain of Custody akan ditampilkan di sini</p>
                  <p className="text-sm">Fitur dalam pengembangan</p>
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
