import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <h2 className="text-xl font-bold mb-2 text-slate-800">صفحه مورد نظر یافت نشد (۴۰۴)</h2>
      <p className="text-slate-500 mb-4 text-sm">آدرس وارد شده در سامانه وجود ندارد.</p>
      <Link
        href="/"
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs transition-colors"
      >
        بازگشت به صفحه اصلی
      </Link>
    </div>
  );
}
