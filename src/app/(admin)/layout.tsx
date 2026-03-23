// app/admin/layout.tsx

import AdminSidebar from "@/components/sidebar/sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar đúng chuẩn */}
      <AdminSidebar />

      {/* Nội dung chính */}
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
