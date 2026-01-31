import { useEffect, useRef, useState, useCallback } from 'react';
import { Html5Qrcode, Html5QrcodeSupportedFormats } from 'html5-qrcode';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Camera,
  ArrowLeft,
  Flashlight,
  FlashlightOff,
  Upload,
  Scan,
} from 'lucide-react';

interface ScanInvoiceProps {
  onBack: () => void;
  onScanComplete: (data: {
    code: string;
    number: string;
    date: string;
    amount: string;
  }) => void;
}

export function ScanInvoice({ onBack, onScanComplete }: ScanInvoiceProps) {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [error, setError] = useState<string>('');
  const [isScanning, setIsScanning] = useState(false);
  const [torchOn, setTorchOn] = useState(false);
  const [manualCode, setManualCode] = useState('');
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // 解析发票二维码内容
  const parseInvoiceQR = useCallback(
    (qrContent: string) => {
      // 标准发票二维码格式：
      // 01,10,发票代码,发票号码,金额,开票日期,校验码,其他
      // 或：01,04,发票代码,发票号码,金额,开票日期,校验码
      try {
        const parts = qrContent.split(',');
        if (parts.length >= 6) {
          const code = parts[2] || '';
          const number = parts[3] || '';
          const amount = parts[4] || '';
          const date = parts[5] || '';
          
          // 格式化日期 (YYYYMMDD -> YYYY-MM-DD)
          let formattedDate = date;
          if (date.length === 8) {
            formattedDate = `${date.slice(0, 4)}-${date.slice(4, 6)}-${date.slice(6, 8)}`;
          }

          onScanComplete({
            code,
            number,
            date: formattedDate,
            amount,
          });
        } else {
          setError('无法识别该二维码，请尝试手动录入');
        }
      } catch (e) {
        setError('二维码解析失败，请尝试手动录入');
      }
    },
    [onScanComplete]
  );

  // 初始化扫码器
  useEffect(() => {
    if (!containerRef.current) return;

    const scanner = new Html5Qrcode('qr-reader', {
      formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
      verbose: false,
    });
    scannerRef.current = scanner;

    // 请求摄像头权限并开始扫描
    const startScanning = async () => {
      try {
        setIsScanning(true);
        await scanner.start(
          { facingMode: 'environment' },
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
          },
          (decodedText) => {
            // 扫描成功
            scanner.stop();
            parseInvoiceQR(decodedText);
          },
          () => {
            // 扫描失败（无二维码）- 忽略
          }
        );
        setHasPermission(true);
      } catch (err) {
        console.error('Camera error:', err);
        setHasPermission(false);
        setError('无法访问摄像头，请检查权限设置');
        setIsScanning(false);
      }
    };

    startScanning();

    return () => {
      if (scannerRef.current && isScanning) {
        scannerRef.current.stop().catch(() => {});
      }
    };
  }, [parseInvoiceQR, isScanning]);

  // 切换闪光灯
  const toggleTorch = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      const track = stream.getVideoTracks()[0];
      const capabilities = track.getCapabilities() as any;
      
      if (capabilities.torch) {
        const constraints: any = { advanced: [{ torch: !torchOn }] };
        await track.applyConstraints(constraints);
        setTorchOn(!torchOn);
      }
      stream.getTracks().forEach(t => t.stop());
    } catch (e) {
      console.error('Torch not supported');
    }
  };

  // 处理文件上传
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !scannerRef.current) return;

    try {
      setError('');
      const result = await scannerRef.current.scanFile(file, false);
      parseInvoiceQR(result);
    } catch (e) {
      setError('无法识别图片中的二维码');
    }
  };

  // 手动输入发票代码
  const handleManualSubmit = () => {
    if (manualCode.trim()) {
      parseInvoiceQR(manualCode);
    }
  };

  return (
    <div className="space-y-4">
      {/* 头部 */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-semibold">扫码录入发票</h1>
      </div>

      {/* 扫码区域 */}
      <Card className="border-gray-200">
        <CardHeader className="bg-gray-50/50">
          <CardTitle className="text-lg flex items-center gap-2">
            <Scan className="w-5 h-5 text-blue-600" />
            扫描发票二维码
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* 摄像头预览 */}
          <div className="relative">
            <div
              id="qr-reader"
              ref={containerRef}
              className="w-full aspect-square max-w-md mx-auto rounded-lg overflow-hidden bg-black"
            />
            
            {/* 扫描框覆盖层 */}
            {isScanning && (
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-white/50 rounded-lg">
                  {/* 角落标记 */}
                  <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-blue-500" />
                  <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-blue-500" />
                  <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-blue-500" />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-blue-500" />
                  {/* 扫描线 */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-blue-500 animate-scan" />
                </div>
              </div>
            )}
          </div>

          {/* 控制按钮 */}
          <div className="flex justify-center gap-4 mt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleTorch}
              disabled={!hasPermission}
            >
              {torchOn ? (
                <FlashlightOff className="w-4 h-4 mr-2" />
              ) : (
                <Flashlight className="w-4 h-4 mr-2" />
              )}
              {torchOn ? '关闭闪光灯' : '开启闪光灯'}
            </Button>
            <label>
              <Input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileUpload}
              />
              <Button variant="outline" size="sm" asChild>
                <span>
                  <Upload className="w-4 h-4 mr-2" />
                  上传图片
                </span>
              </Button>
            </label>
          </div>

          {!hasPermission && (
            <div className="text-center py-8 text-gray-500">
              <Camera className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p>无法访问摄像头</p>
              <p className="text-sm">请检查浏览器权限设置，或使用下方手动录入</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 手动输入 */}
      <Card className="border-gray-200">
        <CardHeader className="bg-gray-50/50">
          <CardTitle className="text-lg">手动输入二维码内容</CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="qr-content">二维码原始内容</Label>
            <Input
              id="qr-content"
              placeholder="请粘贴发票二维码扫描结果..."
              value={manualCode}
              onChange={e => setManualCode(e.target.value)}
            />
            <p className="text-xs text-gray-500">
              格式：01,10,发票代码,发票号码,金额,开票日期,校验码
            </p>
          </div>
          <Button
            onClick={handleManualSubmit}
            disabled={!manualCode.trim()}
            className="w-full"
          >
            解析并录入
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
