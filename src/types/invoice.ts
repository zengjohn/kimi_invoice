export interface Invoice {
  id: string;
  code: string; // 发票代码
  number: string; // 发票号码
  date: string; // 开票日期
  buyerName: string; // 购买方名称
  sellerName: string; // 销售方名称
  amount: number; // 金额（不含税）
  tax: number; // 税额
  total: number; // 价税合计
  type: string; // 发票类型（增值税专用发票/普通发票等）
  remark: string; // 备注
  createdAt: string; // 录入时间
  imageUrl?: string; // 发票图片（可选）
}

export type ViewType = 'list' | 'scan' | 'manual' | 'detail';
