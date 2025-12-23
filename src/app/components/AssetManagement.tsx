import { useState } from 'react';
import { LabAsset } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Package, Plus, AlertTriangle, Calendar, MapPin, Trash2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface AssetManagementProps {
  assets: LabAsset[];
  setAssets: (assets: LabAsset[]) => void;
}

export function AssetManagement({ assets, setAssets }: AssetManagementProps) {
  const [isAddAssetModalOpen, setIsAddAssetModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const [assetForm, setAssetForm] = useState({
    name: '',
    category: '',
    serialNumber: '',
    condition: 'good' as const,
    lastCalibration: '',
    nextCalibration: '',
    location: ''
  });

  const handleAddAsset = () => {
    const newAsset: LabAsset = {
      id: Date.now().toString(),
      ...assetForm
    };
    setAssets([...assets, newAsset]);
    setIsAddAssetModalOpen(false);
    setAssetForm({
      name: '',
      category: '',
      serialNumber: '',
      condition: 'good',
      lastCalibration: '',
      nextCalibration: '',
      location: ''
    });
  };

  const handleDeleteAsset = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus aset ini?')) {
      setAssets(assets.filter(a => a.id !== id));
    }
  };

  const filteredAssets = assets.filter(asset => {
    const matchesSearch =
      asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.serialNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || asset.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Calculate assets needing calibration (within 30 days)
  const needsCalibration = assets.filter(asset => {
    if (!asset.nextCalibration) return false;
    const nextDate = new Date(asset.nextCalibration);
    const today = new Date();
    const daysUntil = Math.floor((nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntil <= 30 && daysUntil >= 0;
  });

  const categories = Array.from(new Set(assets.map(a => a.category)));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-red-900 mb-2">Manajemen Aset Lab</h2>
          <p className="text-gray-600">Inventaris aset dan jadwal pemeliharaan/kalibrasi</p>
        </div>
        <Button onClick={() => setIsAddAssetModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Tambah Aset
        </Button>
      </div>

      {/* Asset Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Aset</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{assets.length}</div>
            <p className="text-xs text-gray-500 mt-1">Aset terdaftar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Kondisi Excellent</CardTitle>
            <Badge className="bg-green-600">Excellent</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{assets.filter(a => a.condition === 'excellent').length}</div>
            <p className="text-xs text-gray-500 mt-1">Kondisi prima</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Perlu Kalibrasi</CardTitle>
            <Calendar className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{needsCalibration.length}</div>
            <p className="text-xs text-gray-500 mt-1">Dalam 30 hari</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Needs Repair</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{assets.filter(a => a.condition === 'needs-repair').length}</div>
            <p className="text-xs text-gray-500 mt-1">Perlu perbaikan</p>
          </CardContent>
        </Card>
      </div>

      {/* Calibration Alert */}
      {needsCalibration.length > 0 && (
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Peringatan Kalibrasi</AlertTitle>
          <AlertDescription>
            Terdapat {needsCalibration.length} aset yang perlu dikalibrasi dalam 30 hari ke depan.
          </AlertDescription>
        </Alert>
      )}

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <Input
                placeholder="Cari aset atau nomor seri..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter Kategori" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kategori</SelectItem>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Assets Table */}
      <Card>
        <CardHeader>
          <CardTitle>Inventaris Aset</CardTitle>
          <CardDescription>Daftar aset laboratorium forensik digital</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Aset</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Nomor Seri</TableHead>
                <TableHead>Kondisi</TableHead>
                <TableHead>Kalibrasi Terakhir</TableHead>
                <TableHead>Kalibrasi Berikutnya</TableHead>
                <TableHead>Lokasi</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAssets.map(asset => {
                // Calculate days until calibration
                let daysUntilCalibration: number | null = null;
                if (asset.nextCalibration) {
                  const nextDate = new Date(asset.nextCalibration);
                  const today = new Date();
                  daysUntilCalibration = Math.floor(
                    (nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
                  );
                }

                return (
                  <TableRow key={asset.id}>
                    <TableCell>
                      <p className="font-medium">{asset.name}</p>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{asset.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <p className="font-mono text-sm">{asset.serialNumber}</p>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={
                          asset.condition === 'excellent'
                            ? 'bg-green-600'
                            : asset.condition === 'good'
                            ? 'bg-blue-600'
                            : asset.condition === 'fair'
                            ? 'bg-yellow-600'
                            : 'bg-red-600'
                        }
                      >
                        {asset.condition === 'excellent'
                          ? 'Excellent'
                          : asset.condition === 'good'
                          ? 'Good'
                          : asset.condition === 'fair'
                          ? 'Fair'
                          : 'Needs Repair'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {asset.lastCalibration ? (
                        <p className="text-sm">{new Date(asset.lastCalibration).toLocaleDateString('id-ID')}</p>
                      ) : (
                        <p className="text-sm text-gray-400">-</p>
                      )}
                    </TableCell>
                    <TableCell>
                      {asset.nextCalibration ? (
                        <div>
                          <p className="text-sm">{new Date(asset.nextCalibration).toLocaleDateString('id-ID')}</p>
                          {daysUntilCalibration !== null && daysUntilCalibration <= 30 && daysUntilCalibration >= 0 && (
                            <p className="text-xs text-yellow-600 flex items-center gap-1">
                              <AlertTriangle className="h-3 w-3" />
                              {daysUntilCalibration} hari lagi
                            </p>
                          )}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-400">-</p>
                      )}
                    </TableCell>
                    <TableCell>
                      <p className="text-sm flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-gray-400" />
                        {asset.location}
                      </p>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" onClick={() => handleDeleteAsset(asset.id)}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Calibration Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Jadwal Pemeliharaan/Kalibrasi</CardTitle>
          <CardDescription>Aset yang perlu dikalibrasi dalam waktu dekat</CardDescription>
        </CardHeader>
        <CardContent>
          {needsCalibration.length > 0 ? (
            <div className="space-y-3">
              {needsCalibration.map(asset => {
                const nextDate = new Date(asset.nextCalibration!);
                const today = new Date();
                const daysUntil = Math.floor((nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

                return (
                  <div key={asset.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-yellow-600" />
                      <div>
                        <p className="font-medium">{asset.name}</p>
                        <p className="text-sm text-gray-600">{asset.serialNumber}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        {new Date(asset.nextCalibration!).toLocaleDateString('id-ID')}
                      </p>
                      <p className="text-xs text-yellow-600">{daysUntil} hari lagi</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center text-gray-500 py-8">
              <Calendar className="h-12 w-12 mx-auto mb-2 text-gray-300" />
              <p>Tidak ada aset yang perlu dikalibrasi dalam 30 hari ke depan</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Asset Modal */}
      <Dialog open={isAddAssetModalOpen} onOpenChange={setIsAddAssetModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Tambah Aset Baru</DialogTitle>
            <DialogDescription>Masukkan informasi aset laboratorium</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2 col-span-2">
              <Label htmlFor="assetName">Nama Aset</Label>
              <Input
                id="assetName"
                placeholder="Nama perangkat atau tools"
                value={assetForm.name}
                onChange={e => setAssetForm({ ...assetForm, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Kategori</Label>
              <Input
                id="category"
                placeholder="Computer, Hardware Tool, dll"
                value={assetForm.category}
                onChange={e => setAssetForm({ ...assetForm, category: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="assetSerialNumber">Nomor Seri</Label>
              <Input
                id="assetSerialNumber"
                placeholder="Serial number"
                value={assetForm.serialNumber}
                onChange={e => setAssetForm({ ...assetForm, serialNumber: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="assetCondition">Kondisi</Label>
              <Select
                value={assetForm.condition}
                onValueChange={(value: any) => setAssetForm({ ...assetForm, condition: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="excellent">Excellent</SelectItem>
                  <SelectItem value="good">Good</SelectItem>
                  <SelectItem value="fair">Fair</SelectItem>
                  <SelectItem value="needs-repair">Needs Repair</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Lokasi</Label>
              <Input
                id="location"
                placeholder="Lab Room A, Storage, dll"
                value={assetForm.location}
                onChange={e => setAssetForm({ ...assetForm, location: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastCalibration">Kalibrasi Terakhir</Label>
              <Input
                id="lastCalibration"
                type="date"
                value={assetForm.lastCalibration}
                onChange={e => setAssetForm({ ...assetForm, lastCalibration: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nextCalibration">Kalibrasi Berikutnya</Label>
              <Input
                id="nextCalibration"
                type="date"
                value={assetForm.nextCalibration}
                onChange={e => setAssetForm({ ...assetForm, nextCalibration: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddAssetModalOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleAddAsset}>Simpan Aset</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
