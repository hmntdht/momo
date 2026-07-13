import React from 'react'
import { useAuth0 } from '@auth0/auth0-react';

const Profile = () => {
  const { user } = useAuth0();

  // Gracefully handle a loading or missing user state
  if (!user) {
    return (
      <div className="flex min-h-[300px] items-center justify-center text-gray-500">
        Loading profile data...
      </div>
    );
  }

  // Format the ISO timestamp into something clean (e.g., "July 13, 2026")
  const lastUpdated = new Date(user.updated_at).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const avatarUrl = user.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || user.email || 'User')}&background=0C6967&color=fff`;

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
      
      {/* Header section with Picture and Name */}
      <div className="flex flex-col items-center gap-5 border-b border-gray-100 pb-6 sm:flex-row sm:items-start">
        <img 
          src={avatarUrl} 
          alt={user.name} 
          className="h-20 w-20 rounded-full border-2 border-blue-500/10 object-cover ring-4 ring-gray-50 shadow-sm"
        />
        <div className="text-center sm:text-left">
          <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
          <p className="text-sm text-gray-500">@{user.nickname}</p>
          
          {/* Status Badge */}
          <div className="mt-2 flex justify-center sm:justify-start">
            {user.email_verified ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/10">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Verified Account
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/10">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                Pending Verification
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Profile Details Grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">First Name</label>
          <p className="mt-0.5 font-medium text-gray-800">{user.given_name || "—"}</p>
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">Last Name</label>
          <p className="mt-0.5 font-medium text-gray-800">{user.family_name || "—"}</p>
        </div>

        <div className="sm:col-span-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">Email Address</label>
          <p className="mt-0.5 font-medium text-gray-800">{user.email}</p>
        </div>



      </div>

      {/* Footer Meta info */}
      <div className="mt-8 border-t border-gray-100 pt-4 text-center sm:text-left">
        <p className="text-xs text-gray-400">
          Profile last updated on <span className="font-medium text-gray-500">{lastUpdated}</span>
        </p>
      </div>

    </div>
  )
}

export default Profile