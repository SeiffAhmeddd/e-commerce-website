'use client'

import { signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { LogOut, User } from 'lucide-react'

interface AdminHeaderProps {
  user: {
    name?: string | null
    email?: string | null
  }
}

export default function AdminHeader({ user }: AdminHeaderProps) {
  return (
    <header className="h-16 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 px-8 flex items-center justify-between transition-colors duration-300">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold dark:text-white">Admin Panel</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm dark:text-gray-300">
          <User className="h-4 w-4" />
          <span className="font-medium">{user.name || user.email}</span>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </header>
  )
}
