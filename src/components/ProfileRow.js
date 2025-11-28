import React from 'react';

const ProfileRow = ({ label, value }) => (
  <div className="flex items-center justify-between py-2 border-b border-gray-200">
    <span className="text-sm font-medium text-gray-600">{label}</span>
    <span className="text-sm text-gray-900 capitalize">{value}</span>
  </div>
);

export default ProfileRow;