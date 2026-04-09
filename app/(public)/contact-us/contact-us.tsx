'use client'
import { Form, FormInput, FormTextAreaInput } from '@/components/Form'
import { useContactUsMutation } from '@/redux/api/features/contact/contactApi'
import { ContactUsFromType, contactUsResolver } from '@/schema/contactus.schema'
import { Button, Col, Row } from 'antd'
import { SubmitHandler } from 'react-hook-form'
import Swal from 'sweetalert2'

const ContactUsFormContent = () => {
  const [contactUs, { isLoading }] = useContactUsMutation()

  const onSubmit: SubmitHandler<ContactUsFromType> = async (data) => {
    try {
      const res = await contactUs({
        ...data,
        subject: `Contact Us From: ${data.workEmail}`,
        domain: 'GenzTravels',
        recipient: ['support@genztravels.net'],
      }).unwrap()

      if (res.success) {
        Swal.fire({
          title: 'Successful!',
          text: 'Email sent successfully!',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        })
      }
    } catch (error: any) {
      Swal.fire({
        title: 'Error!',
        text: error?.data?.message ?? 'Something went wrong',
        icon: 'error',
      })
    }
  }

  return (
    // Changed to a standard div wrapper for better container control
    <div className='bg-gray-100 text-black topBottomPadding px-4'>
      <div className='container max-w-[1460px] mx-auto'>
        {/* Header Section */}
        <Row justify='center'>
          <Col xs={24} md={18} lg={12} className='text-center mb-10'>
            <h1 className='mb-5 text-3xl md:text-5xl lg:text-6xl font-black font-murecho'>
              Get In Touch
            </h1>
            <p className='font-murecho text-sm md:text-base text-gray-black tracking-wide'>
              eady to embark on your next adventure? Reach out to us for
              personalized travel planning, booking assistance, or any questions
              about our services. Your journey begins here!
            </p>
          </Col>
        </Row>

        {/* Form Section */}
        <Row justify='center'>
          <Col xs={24} md={20} lg={16} xl={12}>
            <Form onSubmit={onSubmit} resolver={contactUsResolver}>
              <Row gutter={[16, 16]}>
                {' '}
                {/* Added vertical gutter */}
                {/* Responsive Columns: xs={24} (full width mobile), sm={12} (half width tablet+) */}
                <Col xs={24} sm={12}>
                  <FormInput
                    type='text'
                    name='firstName'
                    label='First name'
                    placeholder='First name'
                    required
                    size='large'
                  />
                </Col>
                <Col xs={24} sm={12}>
                  <FormInput
                    type='text'
                    name='lastName'
                    label='Last name'
                    placeholder='Last name'
                    required
                    size='large'
                  />
                </Col>
                <Col xs={24} sm={12}>
                  <FormInput
                    name='workEmail'
                    label='Work Email'
                    type='email'
                    placeholder='Email'
                    required
                    size='large'
                  />
                </Col>
                <Col xs={24} sm={12}>
                  <FormInput
                    name='phone'
                    label='Phone'
                    type='tel'
                    placeholder='+880...'
                    required
                    size='large'
                  />
                </Col>
                <Col xs={24} sm={12}>
                  <FormInput
                    type='text'
                    name='company'
                    label='Company'
                    placeholder='Company Name'
                    size='large'
                  />
                </Col>
                <Col xs={24} sm={12}>
                  <FormInput
                    type='text'
                    name='title'
                    label='Title'
                    placeholder='Job Title'
                    size='large'
                  />
                </Col>
                <Col xs={24} sm={12}>
                  <FormInput
                    type='text'
                    name='city'
                    label='City'
                    placeholder='Dhaka'
                    size='large'
                  />
                </Col>
                <Col xs={24} sm={12}>
                  <FormInput
                    type='text'
                    name='country'
                    label='Country'
                    placeholder='Bangladesh'
                    size='large'
                  />
                </Col>
                <Col span={24}>
                  <FormTextAreaInput
                    name='msgBody'
                    placeholder='Enter your Message'
                    size='large'
                  />
                </Col>
              </Row>

              <div className='flex items-center justify-end mt-6'>
                <Button
                  htmlType='submit'
                  size='large'
                  loading={isLoading}
                  disabled={isLoading}
                  className='bg-secondary! text-white! px-10 font-bold h-12 rounded-lg transition-transform active:scale-95'
                >
                  Send Message
                </Button>
              </div>
            </Form>
          </Col>
        </Row>
      </div>
    </div>
  )
}

export default ContactUsFormContent;
