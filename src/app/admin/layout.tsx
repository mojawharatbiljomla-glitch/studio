
"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from "@/components/ui/sidebar";
import { JomlaProLogo } from "@/components/jomla-pro-logo";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Settings,
  User,
  LogOut,
  Users,
  ChevronDown,
  Home,
  Link2,
  Image as ImageIcon,
  Paintbrush,
  Truck,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const mainMenuItems = [
  { href: "/admin/dashboard", label: "لوحة التحكم", icon: LayoutDashboard },
  { href: "/admin/products", label: "المنتجات", icon: Package },
  { href: "/admin/orders", label: "الطلبات", icon: ShoppingCart },
  { href: "/admin/customers", label: "العملاء", icon: Users },
];

const settingsMenuItems = [
  { href: "/admin/settings", label: "الإعدادات العامة", icon: Settings },
  { href: "/admin/settings/home", label: "إعدادات الرئيسية", icon: Home },
  { href: "/admin/settings/links", label: "إدارة الروابط", icon: Link2 },
  { href: "/admin/settings/images", label: "إدارة الصور", icon: ImageIcon },
  { href: "/admin/settings/theme", label: "إدارة المظهر", icon: Paintbrush },
  { href: "/admin/settings/shipping", label: "إعدادات الشحن", icon: Truck },
];


function AdminLoadingSkeleton() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <JomlaProLogo className="h-12 w-auto animate-pulse" />
    </div>
  )
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const isSettingsPage = pathname.startsWith("/admin/settings");

  useEffect(() => {
    const authStatus = localStorage.getItem("isAdminAuthenticated") === "true";
    setIsAuthenticated(authStatus);
    
    if (!authStatus && pathname !== "/admin/login") {
      router.replace("/admin/login");
    } else if (authStatus && pathname === "/admin/login") {
      router.replace("/admin/dashboard");
    }
  }, [pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem("isAdminAuthenticated");
    setIsAuthenticated(false);
    router.push("/admin/login");
  };

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (isAuthenticated === null) {
    return <AdminLoadingSkeleton />;
  }

  if (!isAuthenticated) {
     return <AdminLoadingSkeleton />;
  }
  
  return (
    <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center justify-between">
              <Link href="/admin/dashboard" className="group-data-[state=collapsed]:-ml-2">
                <JomlaProLogo className="h-8 w-auto" />
              </Link>
              <SidebarTrigger />
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={{ children: item.label }}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span className="group-data-[state=collapsed]:sr-only">{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
               <Collapsible defaultOpen={isSettingsPage}>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                     <SidebarMenuButton
                        variant="ghost"
                        className="w-full justify-start"
                        isActive={isSettingsPage}
                        tooltip={{children: "الإعدادات"}}
                      >
                        <Settings />
                        <span className="group-data-[state=collapsed]:sr-only">الإعدادات</span>
                        <ChevronDown className="mr-auto h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=collapsed]:hidden" />
                      </SidebarMenuButton>
                  </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent>
                  <SidebarMenu className="pl-7 group-data-[state=collapsed]:hidden">
                    {settingsMenuItems.map((item) => (
                       <SidebarMenuItem key={item.href}>
                         <SidebarMenuButton
                           asChild
                           size="sm"
                           variant="ghost"
                           isActive={pathname === item.href}
                           className="w-full justify-start"
                         >
                           <Link href={item.href}>
                             {item.label}
                           </Link>
                         </SidebarMenuButton>
                       </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </CollapsibleContent>
              </Collapsible>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
             <SidebarMenu>
               <SidebarMenuItem>
                 <SidebarMenuButton asChild tooltip={{ children: "الملف الشخصي" }}>
                   <Link href="#">
                     <User />
                     <span className="group-data-[state=collapsed]:sr-only">الملف الشخصي</span>
                   </Link>
                 </SidebarMenuButton>
               </SidebarMenuItem>
               <SidebarMenuItem>
                 <SidebarMenuButton onClick={handleLogout} tooltip={{ children: "تسجيل الخروج" }}>
                     <LogOut />
                     <span className="group-data-[state=collapsed]:sr-only">تسجيل الخروج</span>
                 </SidebarMenuButton>
               </SidebarMenuItem>
             </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
      <SidebarInset className="font-body">{children}</SidebarInset>
    </SidebarProvider>
  );
}
