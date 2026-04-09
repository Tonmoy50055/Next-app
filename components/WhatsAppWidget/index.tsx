'use client'
import WhatsAppWidget from 'react-whatsapp-chat-widget'
import 'react-whatsapp-chat-widget/index.css'
import Logo from '@/public/media/logo/GenZ-Travels_Logo.jpg'

const WhatsAppChat = () => {
  return (
    <WhatsAppWidget
      phoneNo='+8801898777394'
      position='right'
      widgetWidth='300px'
      widgetWidthMobile='260px'
      autoOpen={false}
      autoOpenTimer={0}
      messageBox={false}
      iconSize='45'
      iconColor='white'
      iconBgColor='#388E3C'
      headerIcon={Logo.src}
      headerIconColor='#E3F2FD'
      headerTxtColor='white'
      headerBgColor='#1976D2'
      headerTitle='GenZ Travels Support'
      headerCaption='Your Journey Begins Here'
      bodyBgColor='#E3F2FD'
      chatPersonName='Travel Expert'
      chatMessage={
        <>
          ✈️ Welcome to GenZ Travels! <br />
          <br />
          How can we help you today?
          <br />
          • Tour Packages
          <br />
          • Travel Information
          <br />
          • Booking Assistance
          <br />• Custom Trip Planning
        </>
      }
      footerBgColor='#BBDEFB'
      btnBgColor='#1565C0'
      btnTxt='Chat on WhatsApp'
      btnTxtColor='white'
    />
  )
}

export default WhatsAppChat
