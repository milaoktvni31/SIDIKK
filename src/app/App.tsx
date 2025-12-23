import { useState } from 'react';
import { 
  LayoutDashboard, 
  FolderKanban, 
  CalendarCheck, 
  FileText, 
  Package,
  Menu,
  X
} from 'lucide-react';
import { LeadershipDashboard } from './components/LeadershipDashboard';
import { CaseManagement } from './components/CaseManagement';
import { PlanningExecution } from './components/PlanningExecution';
import { ReportingEvaluation } from './components/ReportingEvaluation';
import { AssetManagement } from './components/AssetManagement';
import exampleImage from '../assets/SIDIK.jpeg';

export interface Case {
  id: string;
  caseNumber: string;
  caseName: string;
  refNumber: string;
  client: string;
  analyst: string;
  status: 'active' | 'completed' | 'on-hold';
  createdDate: string;
  lastUpdated: string;
}

export interface Evidence {
  id: string;
  caseId: string;
  deviceType: 'PC' | 'Mobile' | 'Server' | 'Storage' | 'Other';
  brand: string;
  model: string;
  serialNumber: string;
  physicalCondition: string;
  receivedDate: string;
  hashValue?: string;
  status: 'received' | 'processing' | 'analyzed' | 'returned';
}

export interface ChainOfCustody {
  id: string;
  evidenceId: string;
  action: string;
  handledBy: string;
  timestamp: string;
  notes: string;
}

export interface Activity {
  id: string;
  caseId: string;
  activityType: string;
  purpose: string;
  method: string;
  startTime: string;
  endTime: string;
  performedBy: string;
  status: 'planned' | 'in-progress' | 'completed' | 'cancelled';
}

export interface LogbookEntry {
  id: string;
  caseId: string;
  activityId: string;
  action: string;
  timestamp: string;
  performedBy: string;
  notes: string;
}

export interface Report {
  id: string;
  caseId: string;
  reportType: 'activity' | 'evaluation' | 'final';
  title: string;
  createdBy: string;
  createdDate: string;
  status: 'draft' | 'review' | 'approved' | 'rejected';
  approvedBy?: string;
  approvalDate?: string;
}

export interface LabAsset {
  id: string;
  name: string;
  category: string;
  serialNumber: string;
  condition: 'excellent' | 'good' | 'fair' | 'needs-repair';
  lastCalibration?: string;
  nextCalibration?: string;
  location: string;
}

type ActiveTab = 'dashboard' | 'cases' | 'planning' | 'reporting' | 'assets';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [cases, setCases] = useState<Case[]>([
    {
      id: '1',
      caseNumber: 'CASE-2025-001',
      caseName: 'Fraud Investigation - PT ABC',
      refNumber: 'REF-001-2025',
      client: 'PT ABC Corporation',
      analyst: 'John Doe',
      status: 'active',
      createdDate: '2025-12-01',
      lastUpdated: '2025-12-19'
    },
    {
      id: '2',
      caseNumber: 'CASE-2025-002',
      caseName: 'Data Breach Analysis',
      refNumber: 'REF-002-2025',
      client: 'XYZ Bank',
      analyst: 'Jane Smith',
      status: 'active',
      createdDate: '2025-12-05',
      lastUpdated: '2025-12-18'
    },
    {
      id: '3',
      caseNumber: 'CASE-2025-003',
      caseName: 'Mobile Device Forensics',
      refNumber: 'REF-003-2025',
      client: 'Law Firm Associates',
      analyst: 'Mike Johnson',
      status: 'completed',
      createdDate: '2025-11-20',
      lastUpdated: '2025-12-10'
    }
  ]);

  const [evidence, setEvidence] = useState<Evidence[]>([
    {
      id: '1',
      caseId: '1',
      deviceType: 'PC',
      brand: 'Dell',
      model: 'OptiPlex 7090',
      serialNumber: 'SN-DEL-001234',
      physicalCondition: 'Good - No visible damage',
      receivedDate: '2025-12-01',
      hashValue: 'a1b2c3d4e5f6...',
      status: 'processing'
    },
    {
      id: '2',
      caseId: '2',
      deviceType: 'Server',
      brand: 'HP',
      model: 'ProLiant DL380',
      serialNumber: 'SN-HP-567890',
      physicalCondition: 'Fair - Minor scratches',
      receivedDate: '2025-12-05',
      hashValue: 'f6e5d4c3b2a1...',
      status: 'processing'
    },
    {
      id: '3',
      caseId: '3',
      deviceType: 'Mobile',
      brand: 'Samsung',
      model: 'Galaxy S21',
      serialNumber: 'SN-SAM-112233',
      physicalCondition: 'Excellent - Like new',
      receivedDate: '2025-11-20',
      hashValue: '1a2b3c4d5e6f...',
      status: 'analyzed'
    }
  ]);

  const [activities, setActivities] = useState<Activity[]>([
    {
      id: '1',
      caseId: '1',
      activityType: 'Disk Imaging',
      purpose: 'Create forensic copy of evidence',
      method: 'Write Blocker + FTK Imager',
      startTime: '2025-12-02T09:00',
      endTime: '2025-12-02T15:30',
      performedBy: 'John Doe',
      status: 'completed'
    },
    {
      id: '2',
      caseId: '2',
      activityType: 'Log Analysis',
      purpose: 'Analyze server access logs',
      method: 'Log Parser + Custom Scripts',
      startTime: '2025-12-06T10:00',
      endTime: '2025-12-06T18:00',
      performedBy: 'Jane Smith',
      status: 'in-progress'
    }
  ]);

  const [reports, setReports] = useState<Report[]>([
    {
      id: '1',
      caseId: '3',
      reportType: 'final',
      title: 'Mobile Device Forensics - Final Report',
      createdBy: 'Mike Johnson',
      createdDate: '2025-12-10',
      status: 'approved',
      approvedBy: 'Chief Analyst',
      approvalDate: '2025-12-12'
    },
    {
      id: '2',
      caseId: '1',
      reportType: 'activity',
      title: 'Progress Report - Disk Imaging',
      createdBy: 'John Doe',
      createdDate: '2025-12-15',
      status: 'review'
    }
  ]);

  const [assets, setAssets] = useState<LabAsset[]>([
    {
      id: '1',
      name: 'Forensic Workstation #1',
      category: 'Computer',
      serialNumber: 'FW-001',
      condition: 'excellent',
      lastCalibration: '2025-11-01',
      nextCalibration: '2026-05-01',
      location: 'Lab Room A'
    },
    {
      id: '2',
      name: 'Write Blocker - Tableau T8U',
      category: 'Hardware Tool',
      serialNumber: 'WB-T8U-001',
      condition: 'good',
      lastCalibration: '2025-10-15',
      nextCalibration: '2026-04-15',
      location: 'Lab Room A'
    }
  ]);

  const menuItems = [
    {
      id: 'dashboard' as ActiveTab,
      label: 'Dashboard Pimpinan',
      icon: <LayoutDashboard className="w-5 h-5" />,
      description: 'Ringkasan aktivitas dan status laboratorium forensik digital'
    },
    {
      id: 'cases' as ActiveTab,
      label: 'Manajemen Kasus',
      icon: <FolderKanban className="w-5 h-5" />,
      description: 'Kelola kasus dan barang bukti digital'
    },
    {
      id: 'planning' as ActiveTab,
      label: 'Perencanaan & Pelaksanaan',
      icon: <CalendarCheck className="w-5 h-5" />,
      description: 'Rencana dan laksanakan aktivitas forensik'
    },
    {
      id: 'reporting' as ActiveTab,
      label: 'Pelaporan & Evaluasi',
      icon: <FileText className="w-5 h-5" />,
      description: 'Buat dan evaluasi laporan investigasi'
    },
    {
      id: 'assets' as ActiveTab,
      label: 'Manajemen Aset',
      icon: <Package className="w-5 h-5" />,
      description: 'Kelola aset dan peralatan laboratorium'
    },
  ];

  const renderContent = () => {
    const activeMenuItem = menuItems.find(item => item.id === activeTab);
    
    return (
      <>
        {/* Header */}
        <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {activeMenuItem?.label}
                </h1>
                <p className="text-sm text-gray-600">
                  {activeMenuItem?.description}
                </p>
              </div>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {activeTab === 'dashboard' && (
            <LeadershipDashboard
              cases={cases}
              evidence={evidence}
              activities={activities}
              reports={reports}
            />
          )}
          {activeTab === 'cases' && (
            <CaseManagement
              cases={cases}
              evidence={evidence}
              setCases={setCases}
              setEvidence={setEvidence}
            />
          )}
          {activeTab === 'planning' && (
            <PlanningExecution
              cases={cases}
              activities={activities}
              setActivities={setActivities}
            />
          )}
          {activeTab === 'reporting' && (
            <ReportingEvaluation
              cases={cases}
              reports={reports}
              setReports={setReports}
            />
          )}
          {activeTab === 'assets' && (
            <AssetManagement assets={assets} setAssets={setAssets} />
          )}
        </main>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar for Mobile */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white transform transition-transform duration-300 lg:hidden ${
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="h-full flex flex-col">
          {/* Sidebar Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={exampleImage} alt="SIDIK Logo" className="h-10 w-10" />
                <div>
                  <h1 className="font-bold text-red-900 text-sm">SIDIK</h1>
                  <p className="text-xs text-gray-600">Digital Forensics Lab</p>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-lg hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-colors text-left ${
                      activeTab === item.id
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span className={`${activeTab === item.id ? 'text-blue-600' : 'text-gray-500'}`}>
                      {item.icon}
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex lg:flex-col w-64 bg-white border-r border-gray-200 fixed top-0 left-0 bottom-0">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-3">
            <img src={exampleImage} alt="SIDIK Logo" className="h-12" />
            <div>
              <h1 className="text-red-900 font-bold">SIDIK</h1>
              <p className="text-sm text-gray-600">Sistem Informasi Laboratorium Digital Forensik</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-colors text-left ${
                    activeTab === item.id
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className={`${activeTab === item.id ? 'text-blue-600' : 'text-gray-500'}`}>
                    {item.icon}
                  </span>
                  <div className="flex-1 text-left">
                    <span className="text-sm font-medium">{item.label}</span>
                    {activeTab === item.id && (
                      <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                    )}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-200">
          <div className="text-xs text-gray-500">
            <p>SIDIK {new Date().getFullYear()} Version</p>
            <p className="mt-1">F5 Team - PCS 8</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-64 min-h-screen">
        {renderContent()}
      </div>
    </div>
  );
}