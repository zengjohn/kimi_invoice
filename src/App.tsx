import { useState } from 'react';
import { useInvoices } from '@/hooks/useInvoices';
import { InvoiceList } from '@/components/InvoiceList';
import { ScanInvoice } from '@/components/ScanInvoice';
import { ManualEntry } from '@/components/ManualEntry';
import { InvoiceDetail } from '@/components/InvoiceDetail';
import type { ViewType, Invoice } from '@/types/invoice';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { FileText, QrCode, Plus, List } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('list');
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(
    null
  );
  const [scanData, setScanData] = useState<
    { code: string; number: string; date: string; amount: string } | undefined
  >();

  const {
    invoices,
    isLoaded,
    addInvoice,
    deleteInvoice,
    getInvoiceById,
    getStatistics,
  } = useInvoices();

  const statistics = getStatistics();

  // 处理扫码完成
  const handleScanComplete = (data: {
    code: string;
    number: string;
    date: string;
    amount: string;
  }) => {
    setScanData(data);
    setCurrentView('manual');
    toast.success('扫码成功，请完善其他信息');
  };

  // 处理保存发票
  const handleSaveInvoice = (
    invoiceData: Omit<Invoice, 'id' | 'createdAt'>
  ) => {
    addInvoice(invoiceData);
    setCurrentView('list');
    setScanData(undefined);
    toast.success('发票录入成功！');
  };

  // 处理查看发票详情
  const handleViewInvoice = (id: string) => {
    setSelectedInvoiceId(id);
    setCurrentView('detail');
  };

  // 处理删除发票
  const handleDeleteInvoice = (id: string) => {
    deleteInvoice(id);
    toast.success('发票已删除');
  };

  // 获取当前选中的发票
  const selectedInvoice = selectedInvoiceId
    ? getInvoiceById(selectedInvoiceId)
    : null;

  // 底部导航
  const renderBottomNav = () => (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 md:hidden z-50">
      <div className="flex justify-around items-center">
        <button
          onClick={() => setCurrentView('list')}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
            currentView === 'list'
              ? 'text-blue-600 bg-blue-50'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <List className="w-5 h-5" />
          <span className="text-xs">列表</span>
        </button>
        <button
          onClick={() => setCurrentView('scan')}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
            currentView === 'scan'
              ? 'text-blue-600 bg-blue-50'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <QrCode className="w-5 h-5" />
          <span className="text-xs">扫码</span>
        </button>
        <button
          onClick={() => setCurrentView('manual')}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
            currentView === 'manual'
              ? 'text-blue-600 bg-blue-50'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Plus className="w-5 h-5" />
          <span className="text-xs">录入</span>
        </button>
      </div>
    </nav>
  );

  // 桌面端侧边栏
  const renderSidebar = () => (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 h-screen sticky top-0">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-gray-900">发票管理</h1>
            <p className="text-xs text-gray-500">小学生教育配置</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <button
          onClick={() => setCurrentView('list')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
            currentView === 'list'
              ? 'bg-blue-50 text-blue-700 font-medium'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <List className="w-5 h-5" />
          发票列表
          <span className="ml-auto bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
            {statistics.totalCount}
          </span>
        </button>

        <button
          onClick={() => setCurrentView('scan')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
            currentView === 'scan'
              ? 'bg-blue-50 text-blue-700 font-medium'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <QrCode className="w-5 h-5" />
          扫码录入
        </button>

        <button
          onClick={() => setCurrentView('manual')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
            currentView === 'manual'
              ? 'bg-blue-50 text-blue-700 font-medium'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Plus className="w-5 h-5" />
          手动录入
        </button>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4">
          <p className="text-sm text-blue-700 font-medium">本月统计</p>
          <div className="mt-2 flex justify-between items-end">
            <div>
              <p className="text-2xl font-bold text-blue-900">
                {statistics.monthCount}
              </p>
              <p className="text-xs text-blue-600">张发票</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-blue-900">
                ¥{(statistics.monthAmount / 10000).toFixed(2)}w
              </p>
              <p className="text-xs text-blue-600">总金额</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {renderSidebar()}

      <main className="flex-1 min-h-screen pb-20 md:pb-0">
        {/* 移动端头部 */}
        <header className="md:hidden bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-gray-900">发票管理</h1>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-6xl mx-auto">
          {currentView === 'list' && (
            <InvoiceList
              invoices={invoices}
              statistics={statistics}
              onScan={() => setCurrentView('scan')}
              onManual={() => {
                setScanData(undefined);
                setCurrentView('manual');
              }}
              onView={handleViewInvoice}
              onDelete={handleDeleteInvoice}
            />
          )}

          {currentView === 'scan' && (
            <ScanInvoice
              onBack={() => setCurrentView('list')}
              onScanComplete={handleScanComplete}
            />
          )}

          {currentView === 'manual' && (
            <ManualEntry
              onBack={() => setCurrentView('list')}
              onSave={handleSaveInvoice}
              initialData={scanData}
            />
          )}

          {currentView === 'detail' && selectedInvoice && (
            <InvoiceDetail
              invoice={selectedInvoice}
              onBack={() => setCurrentView('list')}
              onEdit={() => setCurrentView('manual')}
            />
          )}
        </div>
      </main>

      {renderBottomNav()}
      <Toaster position="top-center" />
    </div>
  );
}

export default App;
