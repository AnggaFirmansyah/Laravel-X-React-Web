import { Link, router, usePage } from '@inertiajs/react';
import { LogOut } from 'lucide-react';
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from '@/components/ui/sidebar';
import { UserInfo } from '@/components/user-info';
import { logout } from '@/routes';

export function NavUser() {
    const { auth } = usePage().props;
    const { setOpenMobile } = useSidebar();

    if (!auth.user) {
        return null;
    }

    const handleLogout = () => {
        setOpenMobile(false);
        router.flushAll();
    };

    return (
        <SidebarMenu className="gap-1 border-t border-sidebar-border pt-2">
            <SidebarMenuItem>
                <div className="flex items-center gap-2 px-2 py-1.5 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
                    <UserInfo user={auth.user} showEmail={true} />
                </div>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton
                    asChild
                    tooltip={{ children: 'Sign out' }}
                    className="h-11 text-muted-foreground hover:text-foreground md:h-9"
                >
                    <Link
                        href={logout()}
                        as="button"
                        onClick={handleLogout}
                        data-test="logout-button"
                    >
                        <LogOut />
                        <span>Sign out</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}
