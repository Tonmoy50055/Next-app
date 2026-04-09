'use client'

import { consaltantFromType, consaltantResolver } from "@/schema/consaltant.schema";
import { Button, Card, message } from "antd"
import { FormInput } from "../Form";
import { Form } from "../Form"
import { TravelPackage } from "../dashboard/package/type";
import { useAddConsultantRequestMutation } from "@/redux/api/features/package/packageApi";
import { useState } from "react";
import { CheckCircleFilled, CheckCircleOutlined } from "@ant-design/icons"

interface TourProps {
    packageData: TravelPackage;
}

const ConsultationCard = ({ packageData }: TourProps) => {
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [addConsultant, { isLoading }] = useAddConsultantRequestMutation()

    const onSubmit = async (data: consaltantFromType) => {
        const payload = {
            name: data?.name,
            phone: data?.phone,
            email: data?.email,
            packageType: packageData?.packageType,
            tourPackage: packageData
        }

        try {
            await addConsultant({ data: payload }).unwrap()
            message.success("Message send successfully!")
            setIsSubmitted(true)
        } catch (error) {
            message.error("Failed to send message!")
        }
    }

    return (
        <Card className="shadow-sm border-gray-100 rounded-xl overflow-hidden">

            {isSubmitted ?
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <CheckCircleFilled className="text-green-500! text-5xl mb-4 animate-bounce" />

                    <h3 className="text-lg text-secondary font-bold mb-2 font-murecho">
                        Message Send Successfully
                    </h3>

                    <p className="text-gray-600 max-w-xs">
                        Thank you for contacting us. Our travel consultant will reach out to you shortly to assist with your tour package.
                    </p>
                </div>
                :
                <>
                    <div className="bg-slate-50 p-3 -mx-6 -mt-6 mb-6 border-b border-gray-100 px-6">
                        <p className='font-bold text-lg'>Request for Assistance</p>
                        <p className='mt-1 text-gray-600'>
                            Pleases share your contact information.
                            Our team will get in touch with you shortly
                        </p>
                    </div>
                    <div className="space-y-2">
                        <Form onSubmit={onSubmit} resolver={consaltantResolver}>
                            <div className="-mt-4">
                                <FormInput
                                    type='text'
                                    name='name'
                                    label='Name'
                                    placeholder='Enter your name'
                                    size='large'
                                />
                            </div>

                            <div className="-mt-2">
                                <FormInput
                                    type='text'
                                    name='phone'
                                    label='Phone'
                                    placeholder='01XXXXXXXXX'
                                    size='large'
                                />
                            </div>

                            <div className="-mt-2">
                                <FormInput
                                    type='email'
                                    name='email'
                                    label='Email Address'
                                    placeholder='Enter your email'
                                    size='large'
                                />
                            </div>

                            <Button
                                htmlType="submit"
                                type="primary"
                                size="large"
                                block
                                className="bg-[#00026E]! font-semibold! mt-2"
                                loading={isLoading}
                            >
                                Submit
                            </Button>
                        </Form>
                    </div>
                </>}
        </Card>
    )
}

export default ConsultationCard