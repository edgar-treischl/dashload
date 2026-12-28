import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'firstName', 'lastName', 'role', 'status', 'createdAt'],
    defaultSort: '-createdAt',
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000, // 15 minutes
    verify: false, // Disable email verification for now
  },
  fields: [
    {
      name: 'profile',
      type: 'group',
      fields: [
        {
          name: 'firstName',
          type: 'text',
          required: true,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'lastName',
          type: 'text',
          required: true,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'avatar',
          type: 'upload',
          relationTo: 'media',
          admin: {
            width: '100%',
          },
        },
      ],
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'user',
      options: [
        {
          label: 'Admin',
          value: 'admin',
        },
        {
          label: 'Editor',
          value: 'editor',
        },
        {
          label: 'User',
          value: 'user',
        },
      ],
      admin: {
        description: 'Role-based access control permissions',
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'active',
      options: [
        {
          label: 'Active',
          value: 'active',
        },
        {
          label: 'Inactive',
          value: 'inactive',
        },
      ],
      admin: {
        description: 'Account activation status',
      },
    },
    {
      name: 'preferences',
      type: 'group',
      fields: [
        {
          name: 'locale',
          type: 'select',
          defaultValue: 'en',
          options: [
            {
              label: 'English',
              value: 'en',
            },
            {
              label: 'Deutsch',
              value: 'de',
            },
            {
              label: 'Français',
              value: 'fr',
            },
            {
              label: 'Español',
              value: 'es',
            },
          ],
          admin: {
            width: '50%',
          },
        },
        {
          name: 'timezone',
          type: 'select',
          defaultValue: 'UTC',
          options: [
            {
              label: 'UTC',
              value: 'UTC',
            },
            {
              label: 'Europe/Berlin',
              value: 'Europe/Berlin',
            },
            {
              label: 'Europe/Paris',
              value: 'Europe/Paris',
            },
            {
              label: 'Europe/London',
              value: 'Europe/London',
            },
            {
              label: 'America/New_York',
              value: 'America/New_York',
            },
            {
              label: 'America/Los_Angeles',
              value: 'America/Los_Angeles',
            },
            {
              label: 'Asia/Tokyo',
              value: 'Asia/Tokyo',
            },
            {
              label: 'Asia/Singapore',
              value: 'Asia/Singapore',
            },
          ],
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
}
