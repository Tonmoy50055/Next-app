'use client'
import { Col, Row } from 'antd'
import SideBar from './SideBar'
import { useState, useMemo } from 'react'
import MyBooking from './MyBooking'
import Payment from './Payments'
import SavedCards from './SavedCards'
import ChangePassword from './ChangePasword'
import LoginHistory from './LoginHistory'
import MyProfile from './MyProfile/Index'
import AccountDelete from './AccountDelete'

const sideBarComponents = [
  { title: 'My Profile', component: <MyProfile /> },
  { title: 'My Booking', component: <MyBooking /> },
  { title: 'Payment Links', component: <Payment /> },
  { title: 'Saved Cards & MFS', component: <SavedCards /> },
  { title: 'Change Password', component: <ChangePassword /> },
  { title: 'Login History', component: <LoginHistory /> },
  { title: 'Account Delete', component: <AccountDelete /> },
]

export default function ProfileLayout() {
  const [activeSidebar, setActiveSidebar] = useState('My Profile')

  const activeComponent = useMemo(
    () =>
      sideBarComponents.find((item) => item.title === activeSidebar)?.component,
    [activeSidebar]
  )

  return (
    <main className='py-10 bg-white md:bg-sky-50'>
      <div className='container max-w-365 min-h-screen horizantalPadding mx-auto'>
        <Row>
          <Col xs={24} md={8} lg={6} xxl={5} className='md:rouned-lg'>
            <SideBar
              setSideBar={setActiveSidebar}
              activeSidebar={activeSidebar}
            />
          </Col>
          <Col
            xs={24}
            md={15}
            lg={17}
            className='mt-7 md:mt-0 md:ml-5 2xl:ml-7 p-3 lg:px-10 bg-white md:drop-shadow-xl md:rounded-lg'
          >
            {activeComponent}
          </Col>
        </Row>
      </div>
    </main>
  )
}
