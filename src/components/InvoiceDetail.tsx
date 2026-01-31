import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  ArrowLeft,
  Building2,
  Calendar,
  FileText,
  DollarSign,
  Percent,
  Hash,
  StickyNote,
  Clock,
  Printer,
  Edit2,
} from 'lucide-react';
import type { Invoice } from '@/types/invoice';

interface InvoiceDetailProps {
  invoice: Invoice;
  onBack: () => void;
  onEdit: () => void;
}

export function InvoiceDetail({ invoice, onBack, onEdit }: InvoiceDetailProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'CNY',
    }).format(amount);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-4">
      {/* 头部 */}
      <div className="flex items-center justify-between no-print">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-semibold">发票详情</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onEdit}>
            <Edit2 className="w-4 h-4 mr-2" />
            编辑
          </Button>
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="w-4 h-4 mr-2" />
            打印
          </Button>
        </div>
      </div>

      {/* 发票主体 */}
      <Card className="border-gray-200 print:shadow-none">
        <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl flex items-center gap-2">
              <FileText className="w-6 h-6" />
              发票信息
            </CardTitle>
            <Badge variant="secondary" className="text-blue-700">
              {invoice.type}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* 发票代码和号码 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Hash className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">发票代码</p>
                <p className="text-lg font-mono font-medium">{invoice.code}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Hash className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">发票号码</p>
                <p className="text-lg font-mono font-medium">
                  {invoice.number}
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* 开票日期 */}
          <div className="flex items-start gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Calendar className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">开票日期</p>
              <p className="text-lg font-medium">
                {formatDate(invoice.date)}
              </p>
            </div>
          </div>

          <Separator />

          {/* 购销方信息 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Building2 className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500">销售方</p>
                <p className="text-base font-medium">
                  {invoice.sellerName || '未填写'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Building2 className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500">购买方</p>
                <p className="text-base font-medium">
                  {invoice.buyerName || '未填写'}
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* 金额信息 */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-4">
            <h3 className="font-medium text-gray-700 flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              金额明细
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 border">
                <p className="text-sm text-gray-500">金额（不含税）</p>
                <p className="text-xl font-mono font-medium text-gray-700">
                  {formatAmount(invoice.amount)}
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border">
                <p className="text-sm text-gray-500 flex items-center gap-1">
                  <Percent className="w-3 h-3" />
                  税额
                </p>
                <p className="text-xl font-mono font-medium text-gray-700">
                  {formatAmount(invoice.tax)}
                </p>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
                <p className="text-sm text-green-600">价税合计</p>
                <p className="text-2xl font-mono font-bold text-green-700">
                  {formatAmount(invoice.total)}
                </p>
              </div>
            </div>
          </div>

          {/* 备注 */}
          {invoice.remark && (
            <>
              <Separator />
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <StickyNote className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">备注</p>
                  <p className="text-base whitespace-pre-wrap">
                    {invoice.remark}
                  </p>
                </div>
              </div>
            </>
          )}

          <Separator />

          {/* 录入信息 */}
          <div className="flex items-start gap-3">
            <div className="p-2 bg-gray-100 rounded-lg">
              <Clock className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">录入时间</p>
              <p className="text-sm text-gray-600">
                {formatDateTime(invoice.createdAt)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 打印样式 */}
      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
