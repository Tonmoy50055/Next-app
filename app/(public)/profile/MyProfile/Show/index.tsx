import { useAuthStore } from '@/zustand/useAuthStore';
import { Avatar, Button } from 'antd';
import moment from 'moment';
import { FaUserLarge } from 'react-icons/fa6';
import { ProfilerPropsType } from '../Index';
export default function ProfileShow({
  myProfileMode,
  UserProfileData,
}: ProfilerPropsType) {
  const { basicInfo, contactInfo, passportInfo } = UserProfileData;

  const { user } =useAuthStore((state) => state);

  const renderInfo = (label: string, value: string | undefined) => (
    <p className='text-gray-800 border-b border-gray-50 py-2 grid grid-cols-2'>
      <span className='font-medium md:font-semibold'>{label}:</span>
      <span className='text-black'>{value || '---'}</span>
    </p>
  );

  return (
    <main className='bg-white py-5'>
      {/* Profile Header */}
      <div className='flex items-center justify-between mb-8 gap-5 md:gap-0 flex-wrap'>
        <div className='flex items-center space-x-4'>
          <Avatar size={60} icon={<FaUserLarge />} className='bg-secondary!' />
          <div className='ml-3'>
            <h2 className='text-xl 2xl:text-2xl font-bold'>{user?.username}</h2>
            <p className='text-sm text-gray-600'>{contactInfo?.email}</p>
          </div>
        </div>
        <Button
          type='primary'
          onClick={() => myProfileMode()}
          className='px-6 py-2 text-sm'
        >
          Edit Profile
        </Button>
      </div>

      {/* Personal, Basic Info, Contact Info & Passport Info */}
      <section>
        {/* Personal Details */}
        <div>
          <h3 className='text-xl 2xl:text-2xl font-bold text-black mb-1'>
            Personal Details
          </h3>
          <p className='text-xs text-gray-600'>
            As mentioned on your passport or government-approved IDs
          </p>
        </div>

        {/* Basic Info */}
        <div className='mt-10'>
          <h3 className='text-xl 2xl:text-2xl font-bold text-black mb-3'>
            Basic Info
          </h3>
          {renderInfo(
            'Name',
            basicInfo?.firstName && basicInfo?.lastName
              ? `${basicInfo?.firstName} ${basicInfo?.lastName}`
              : user?.username
          )}
          {renderInfo(
            'Birthday',
            basicInfo?.birthday
              ? moment(basicInfo?.birthday).format('YYYY-MM-DD')
              : ''
          )}
        </div>

        {/* Contact Info */}
        <div className='mt-10'>
          <h3 className='text-xl 2xl:text-2xl font-bold text-black mb-3'>
            Contact Info
          </h3>
          {renderInfo('Email Address', contactInfo?.email)}
          {renderInfo('Phone Number', contactInfo?.contactNumber)}
          {renderInfo('Address', contactInfo?.address)}
          {renderInfo('City', contactInfo?.city)}
          {renderInfo('Country', contactInfo?.country)}
        </div>

        {/* Passport Info */}
        <div className='mt-10'>
          <h3 className='text-xl 2xl:text-2xl font-bold text-black mb-3'>
            Passport Info
          </h3>
          {renderInfo('Passport Number', passportInfo?.passportNumber)}
          {renderInfo(
            'Passport Expiry Date',
            passportInfo?.passportExpiryDate
              ? moment(passportInfo?.passportExpiryDate).format('YYYY-MM-DD')
              : ''
          )}
          {renderInfo(
            'Passport Issue Date',
            passportInfo?.passportIssueDate
              ? moment(passportInfo?.passportIssueDate).format('YYYY-MM-DD')
              : ''
          )}
        </div>
      </section>
    </main>
  );
}
