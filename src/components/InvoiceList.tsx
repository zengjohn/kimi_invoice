import { useState, useMemo } from 'react';
import type { Invoice } from '@/types/invoice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Search,
  Plus,
  QrCode,
  Trash2,
  Eye,
  FileText,
  Calendar,
  DollarSign,
} from 'lucide-react';

interface InvoiceListProps {
  invoices: Invoice[];
  statistics: {
    totalCount: number;
    totalAmount: number;
    monthCount: number;
    monthAmount: number;
  };
  onScan: () => void;
  onManual: () => void;
  onView: (id: string) => void;
  onDelete: (id: string) => void;
}

export function InvoiceList({
  invoices,
  statistics,
  onScan,
  onManual,
  onView,
  onDelete,
}: InvoiceListProps) {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filteredInvoices = useMemo(() => {
    if (!searchKeyword.trim()) return invoices;
    const lower = searchKeyword.toLowerCase();
    return invoices.filter(
      inv =>
        inv.code.includes(lower) ||
        inv.number.includes(lower) ||
        inv.buyerName.toLowerCase().includes(lower) ||
        inv.sellerName.toLowerCase().includes(lower)
    );
  }, [invoices, searchKeyword]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN');
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'CNY',
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-700 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              发票总数
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">
              {statistics.totalCount}
            </div>
            <div className="text-xs text-blue-600">张</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-700 flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              总金额
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-green-900 truncate">
              {formatAmount(statistics.totalAmount)}
            </div>
            <div className="text-xs text-green-600">累计</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-700 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              本月发票
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">
              {statistics.monthCount}
            </div>
            <div className="text-xs text-purple-600">张</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-700 flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              本月金额
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-orange-900 truncate">
              {formatAmount(statistics.monthAmount)}
            </div>
            <div className="text-xs text-orange-600">当月累计</div>
          </CardContent>
        </Card>
      </div>

      {/* 操作栏 */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="搜索发票代码、号码、购销方..."
            value={searchKeyword}
            onChange={e => setSearchKeyword(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button
            onClick={onScan}
            className="flex-1 sm:flex-none bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
          >
            <QrCode className="w-4 h-4 mr-2" />
            扫码录入
          </Button>
          <Button
            onClick={onManual}
            variant="outline"
            className="flex-1 sm:flex-none border-gray-300"
          >
            <Plus className="w-4 h-4 mr-2" />
            手动录入
          </Button>
        </div>
      </div>

      {/* 发票列表 */}
      <Card className="border-gray-200">
        <CardHeader className="bg-gray-50/50">
          <CardTitle className="text-lg flex items-center gap-2">
            <FileText className="w-5 h-5 text-gray-600" />
            发票列表
            <span className="text-sm font-normal text-gray-500">
              ({filteredInvoices.length} 张)
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50/50">
                  <TableHead className="w-[120px]">发票代码</TableHead>
                  <TableHead className="w-[120px]">发票号码</TableHead>
                  <TableHead>开票日期</TableHead>
                  <TableHead>销售方</TableHead>
                  <TableHead>购买方</TableHead>
                  <TableHead className="text-right">价税合计</TableHead>
                  <TableHead className="text-center">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="text-center py-12 text-gray-500"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <FileText className="w-12 h-12 text-gray-300" />
                        <p>暂无发票数据</p>
                        <p className="text-sm text-gray-400">
                          点击上方按钮录入发票
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredInvoices.map(invoice => (
                    <TableRow
                      key={invoice.id}
                      className="hover:bg-gray-50/80 cursor-pointer"
                      onClick={() => onView(invoice.id)}
                    >
                      <TableCell className="font-medium">
                        {invoice.code}
                      </TableCell>
                      <TableCell>{invoice.number}</TableCell>
                      <TableCell>{formatDate(invoice.date)}</TableCell>
                      <TableCell
                        className="max-w-[150px] truncate"
                        title={invoice.sellerName}
                      >
                        {invoice.sellerName}
                      </TableCell>
                      <TableCell
                        className="max-w-[150px] truncate"
                        title={invoice.buyerName}
                      >
                        {invoice.buyerName}
                      </TableCell>
                      <TableCell className="text-right font-medium text-green-700">
                        {formatAmount(invoice.total)}
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={e => {
                              e.stopPropagation();
                              onView(invoice.id);
                            }}
                          >
                            <Eye className="w-4 h-4 text-blue-600" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={e => {
                              e.stopPropagation();
                              setDeleteId(invoice.id);
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* 删除确认对话框 */}
      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>确认删除</DialogTitle>
            <DialogDescription>
              删除后无法恢复，是否确认删除该发票？
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              取消
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (deleteId) {
                  onDelete(deleteId);
                  setDeleteId(null);
                }
              }}
            >
              删除
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
