'use client';

import { useState } from 'react';
import { User, Mail, Phone, Calendar, Eye, EyeOff, Lock } from 'lucide-react';
import { Button, Input } from '@/components/ui';
import { useCurrentUser } from '@/features/auth/hooks/useAuth';

export default function ProfilePage() {
  const user = useCurrentUser();
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  return (
    <div className="space-y-6">
      {/* Account Details */}
      <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-secondary-800">
        <h2 className="mb-6 text-xl font-bold text-secondary-900 dark:text-white">
          Account Details
        </h2>

        {/* Profile Picture */}
        <div className="mb-6 flex items-center gap-4">
          <div className="relative">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/30">
              <User className="h-10 w-10" />
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-secondary-900 dark:text-white">Profile Picture</h3>
            <p className="text-sm text-secondary-500">Upload a new profile picture</p>
            <div className="mt-2 flex gap-2">
              <Button size="sm">Upload New</Button>
              <Button variant="secondary" size="sm">Remove</Button>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="mb-6">
          <h3 className="mb-4 font-semibold text-secondary-900 dark:text-white">Personal Information</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Full Name"
              defaultValue={user?.name}
              leftIcon={<User className="h-5 w-5" />}
            />
            <Input
              label="Email Address"
              type="email"
              defaultValue={user?.email}
              leftIcon={<Mail className="h-5 w-5" />}
              disabled
            />
            <Input
              label="Phone Number"
              defaultValue={user?.phone}
              leftIcon={<Phone className="h-5 w-5" />}
            />
            <Input
              label="Date of Birth"
              type="date"
              leftIcon={<Calendar className="h-5 w-5" />}
            />
          </div>
          <Button className="mt-4">Save Changes</Button>
        </div>
      </div>

      {/* Change Password */}
      <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-secondary-800">
        <h2 className="mb-6 text-xl font-bold text-secondary-900 dark:text-white">Change Password</h2>

        <div className="max-w-md space-y-4">
          <Input
            label="Current Password"
            type={showCurrentPassword ? 'text' : 'password'}
            placeholder="Enter current password"
            leftIcon={<Lock className="h-5 w-5" />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="focus:outline-none"
              >
                {showCurrentPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            }
          />

          <Input
            label="New Password"
            type={showNewPassword ? 'text' : 'password'}
            placeholder="Enter new password"
            leftIcon={<Lock className="h-5 w-5" />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="focus:outline-none"
              >
                {showNewPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            }
          />

          <Input
            label="Confirm New Password"
            type="password"
            placeholder="Confirm new password"
            leftIcon={<Lock className="h-5 w-5" />}
          />

          <Button>Update Password</Button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 dark:border-red-900 dark:bg-red-900/20">
        <h2 className="mb-2 text-lg font-bold text-red-800 dark:text-red-300">Danger Zone</h2>
        <p className="mb-4 text-sm text-red-600 dark:text-red-400">
          Once you delete your account, there is no going back. Please be certain.
        </p>
        <Button variant="danger">Delete My Account</Button>
      </div>
    </div>
  );
}
