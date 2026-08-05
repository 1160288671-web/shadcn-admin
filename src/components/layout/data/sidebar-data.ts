import {
  Construction,
  LayoutDashboard,
  Monitor,
  Bug,
  ListTodo,
  FileX,
  HelpCircle,
  Lock,
  Bell,
  Package,
  Palette,
  ServerOff,
  Settings,
  Wrench,
  UserCog,
  UserX,
  Users,
  MessagesSquare,
  ShieldCheck,
  AudioWaveform,
  Command,
  GalleryVerticalEnd,
} from 'lucide-react'
import { ClerkLogo } from '@/assets/clerk-logo'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: 'satnaing',
    email: 'satnaingdev@gmail.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'Shadcn Admin',
      logo: Command,
      plan: 'Vite + ShadcnUI',
    },
    {
      name: 'Acme Inc',
      logo: GalleryVerticalEnd,
      plan: 'Enterprise',
    },
    {
      name: 'Acme Corp.',
      logo: AudioWaveform,
      plan: 'Startup',
    },
  ],
  navGroups: [
    {
      titleKey: 'sidebar.general',
      items: [
        {
          titleKey: 'sidebar.dashboard',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          titleKey: 'sidebar.tasks',
          url: '/tasks',
          icon: ListTodo,
        },
        {
          titleKey: 'sidebar.apps',
          url: '/apps',
          icon: Package,
        },
        {
          titleKey: 'sidebar.chats',
          url: '/chats',
          badge: '3',
          icon: MessagesSquare,
        },
        {
          titleKey: 'sidebar.users',
          url: '/users',
          icon: Users,
        },
        {
          titleKey: 'sidebar.securedByClerk',
          icon: ClerkLogo,
          items: [
            {
              titleKey: 'sidebar.signIn',
              url: '/clerk/sign-in',
            },
            {
              titleKey: 'sidebar.signUp',
              url: '/clerk/sign-up',
            },
            {
              titleKey: 'sidebar.userManagement',
              url: '/clerk/user-management',
            },
          ],
        },
      ],
    },
    {
      titleKey: 'sidebar.pages',
      items: [
        {
          titleKey: 'sidebar.auth',
          icon: ShieldCheck,
          items: [
            {
              titleKey: 'sidebar.signIn',
              url: '/sign-in',
            },
            {
              titleKey: 'sidebar.signIn2Col',
              url: '/sign-in-2',
            },
            {
              titleKey: 'sidebar.signUp',
              url: '/sign-up',
            },
            {
              titleKey: 'sidebar.forgotPassword',
              url: '/forgot-password',
            },
            {
              titleKey: 'sidebar.otp',
              url: '/otp',
            },
          ],
        },
        {
          titleKey: 'sidebar.errors',
          icon: Bug,
          items: [
            {
              titleKey: 'sidebar.unauthorized',
              url: '/errors/unauthorized',
              icon: Lock,
            },
            {
              titleKey: 'sidebar.forbidden',
              url: '/errors/forbidden',
              icon: UserX,
            },
            {
              titleKey: 'sidebar.notFound',
              url: '/errors/not-found',
              icon: FileX,
            },
            {
              titleKey: 'sidebar.internalServerError',
              url: '/errors/internal-server-error',
              icon: ServerOff,
            },
            {
              titleKey: 'sidebar.maintenanceError',
              url: '/errors/maintenance-error',
              icon: Construction,
            },
          ],
        },
      ],
    },
    {
      titleKey: 'sidebar.other',
      items: [
        {
          titleKey: 'sidebar.settings',
          icon: Settings,
          items: [
            {
              titleKey: 'sidebar.profile',
              url: '/settings',
              icon: UserCog,
            },
            {
              titleKey: 'sidebar.account',
              url: '/settings/account',
              icon: Wrench,
            },
            {
              titleKey: 'sidebar.appearance',
              url: '/settings/appearance',
              icon: Palette,
            },
            {
              titleKey: 'sidebar.notifications',
              url: '/settings/notifications',
              icon: Bell,
            },
            {
              titleKey: 'sidebar.display',
              url: '/settings/display',
              icon: Monitor,
            },
          ],
        },
        {
          titleKey: 'sidebar.helpCenter',
          url: '/help-center',
          icon: HelpCircle,
        },
      ],
    },
  ],
}
