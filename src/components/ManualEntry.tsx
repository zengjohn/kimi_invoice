import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Save } from 'lucide-react';
import type { Invoice } from '@/types/invoice';

interface ManualEntryProps {
  onBack: () => void;
  onSave: (invoice: Omit<Invoice, 'id' | 'createdAt'>) => void;
  initialData?: {
    code: string;
    number: string;
    date: string;
    amount: string;
  };
}

export function ManualEntry({ onBack, onSave, initialData }: ManualEntryProps) {
  const [formData, setFormData] = useState({
    code: initialData?.code || '',
    number: initialData?.number || '',
    date: initialData?.date || new Date().toISOString().split('T')[0],
    buyerName: '',
    sellerName: '',
    amount: initialData?.amount || '',
    tax: '',
    total: initialData?.amount || '',
    type: '普通发票',
    remark: '',
  });

  // 自动计算价税合计
  useEffect(() => {
    const amount = parseFloat(formData.amount) || 0;
    const tax = parseFloat(formData.tax) || 0;
    const total = amount + tax;
    setFormData(prev => ({
      ...prev,
      total: total.toFixed(2),
    }));
  }, [formData.amount, formData.tax]);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    // 验证必填项
    if (!formData.code || !formData.number || !formData.date) {
      alert('请填写发票代码、号码和开票日期');
      return;
    }

    onSave({
      code: formData.code,
      number: formData.number,
      date: formData.date,
      buyerName: formData.buyerName,
      sellerName: formData.sellerName,
      amount: parseFloat(formData.amount) || 0,
      tax: parseFloat(formData.tax) || 0,
      total: parseFloat(formData.total) || 0,
      type: formData.type,
      remark: formData.remark,
    });
  };

  // 快速计算税额（假设税率13%）
  const calculateTax = (rate: number) => {
    const amount = parseFloat(formData.amount) || 0;
    const tax = amount * rate;
    setFormData(prev => ({
      ...prev,
      tax: tax.toFixed(2),
    }));
  };

  return (
    <div className="space-y-4">
      {/* 头部 */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-semibold">
          {initialData ? '完善发票信息' : '手动录入发票'}
        </h1>
      </div>

      <Card className="border-gray-200">
        <CardHeader className="bg-gray-50/50">
          <CardTitle className="text-lg flex items-center gap-2">
            <Save className="w-5 h-5 text-green-600" />
            发票信息
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          {/* 发票基本信息 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="code">
                发票代码 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="code"
                placeholder="请输入发票代码"
                value={formData.code}
                onChange={e => handleChange('code', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="number">
                发票号码 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="number"
                placeholder="请输入发票号码"
                value={formData.number}
                onChange={e => handleChange('number', e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">
                开票日期 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={e => handleChange('date', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">发票类型</Label>
              <Select
                value={formData.type}
                onValueChange={value => handleChange('type', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="增值税专用发票">
                    增值税专用发票
                  </SelectItem>
                  <SelectItem value="普通发票">普通发票</SelectItem>
                  <SelectItem value="电子普通发票">电子普通发票</SelectItem>
                  <SelectItem value="机动车发票">机动车发票</SelectItem>
                  <SelectItem value="其他">其他</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* 购销方信息 */}
          <div className="space-y-2">
            <Label htmlFor="sellerName">销售方名称</Label>
            <Input
              id="sellerName"
              placeholder="请输入销售方名称"
              value={formData.sellerName}
              onChange={e => handleChange('sellerName', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="buyerName">购买方名称</Label>
            <Input
              id="buyerName"
              placeholder="请输入购买方名称"
              value={formData.buyerName}
              onChange={e => handleChange('buyerName', e.target.value)}
            />
          </div>

          {/* 金额信息 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">金额（不含税）</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.amount}
                onChange={e => handleChange('amount', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tax" className="flex items-center gap-2">
                税额
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => calculateTax(0.13)}
                    className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                  >
                    13%
                  </button>
                  <button
                    type="button"
                    onClick={() => calculateTax(0.09)}
                    className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                  >
                    9%
                  </button>
                  <button
                    type="button"
                    onClick={() => calculateTax(0.06)}
                    className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                  >
                    6%
                  </button>
                </div>
              </Label>
              <Input
                id="tax"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.tax}
                onChange={e => handleChange('tax', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="total">价税合计</Label>
              <Input
                id="total"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.total}
                readOnly
                className="bg-gray-50 font-medium text-green-700"
              />
            </div>
          </div>

          {/* 备注 */}
          <div className="space-y-2">
            <Label htmlFor="remark">备注</Label>
            <Textarea
              id="remark"
              placeholder="请输入备注信息（可选）"
              value={formData.remark}
              onChange={e => handleChange('remark', e.target.value)}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* 操作按钮 */}
      <div className="flex gap-4">
        <Button variant="outline" className="flex-1" onClick={onBack}>
          取消
        </Button>
        <Button
          className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
          onClick={handleSubmit}
        >
          <Save className="w-4 h-4 mr-2" />
          保存发票
        </Button>
      </div>
    </div>
  );
}
