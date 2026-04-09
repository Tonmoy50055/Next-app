'use client'
import { RiPlaneFill, RiSendPlaneFill } from "react-icons/ri"
import CForm from "../Form/CForm"
import { AirTicket } from "../dashboard/package/type"
import { Resolver, useForm } from "react-hook-form"
import { airTicketResolver } from "@/schema/airticket.schema"
import { FormDatePicker, FormInput, FormTextAreaInput } from "../Form"
import { IoLocationOutline, IoMailOutline } from "react-icons/io5"
import FormSelect from "../Form/FormSelect"
import { GoPerson } from "react-icons/go"
import { MdOutlineLocalPhone } from "react-icons/md"
import { LuShieldCheck } from "react-icons/lu"
import { useAddAirTicketRequestMutation } from "@/redux/api/features/package/packageApi"
import { message, Spin } from "antd"
import { LoadingOutlined } from '@ant-design/icons'
import Swal from 'sweetalert2'


const AirTicketForm = () => {
    const [addAirTicket, { isLoading }] = useAddAirTicketRequestMutation()

    const method = useForm<AirTicket>({
        resolver: airTicketResolver as unknown as Resolver<AirTicket>,
        defaultValues: {
            ticketType: 'ONE_WAY',
        },
    })
    const { setValue, watch, reset } = method;
    const ticketType = watch('ticketType')

    const submithandler = async (data: AirTicket) => {
        try {
            const response = await addAirTicket(data).unwrap()

            if (response?.success || response?.data?.success) {
                Swal.fire({
                    title: 'Request Received',
                    text: 'Thank you for your submission! Sit back and relax—our travel team will contact you shortly to assist.',
                    icon: 'success',
                    confirmButtonColor: '#00026E',
                })

                reset({ ticketType: 'ONE_WAY' })
            }
        } catch (error) {
            message.error("Failed to submit the form. Please try again later.")
        }
    }

    return (
        <div id="airTicketForm" className="my-16 w-full bg-white border border-gray-200 md:rounded-lg shadow p-5">
            <div className="flex items-start gap-3">
                <div className="w-fit flex items-center justify-center p-3 rounded-full bg-blue-100 text-secondary">
                    <RiPlaneFill className="text-lg" />
                </div>
                <div>
                    <h4 className="font-medium tracking-wide">Request Your Air Ticket</h4>
                    <p className="text-gray-500 text-sm">Fill in your details and our team will get back to you with the best options.</p>
                </div>
            </div>

            <div className="mt-10">
                <div className="mb-5">
                    <label className="text-xs font-medium text-gray-600 block mb-2">Ticket Type</label>
                    <div className="inline-flex border border-gray-300 rounded-lg overflow-hidden">
                        {(["ONE_WAY", "ROUND_TRIP"]).map((t: any) => (
                            <button
                                key={t}
                                type="button"
                                onClick={() => setValue('ticketType', t)}
                                className={`cursor-pointer px-4 py-2.5 text-xs font-medium transition-all duration-300 ${ticketType === t
                                    ? "bg-secondary text-white"
                                    : "text-gray-600 hover:bg-gray-50"
                                    }`}
                            >
                                {t === "ONE_WAY" ? "One Way" : "Round Trip"}
                            </button>
                        ))}
                    </div>
                </div>

                <CForm
                    methods={method}
                    onSubmit={submithandler}
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-x-4">
                        <FormInput
                            label='Flying From'
                            type='text'
                            name='flyingFrom'
                            placeholder='Dhaka'
                            prefix={<IoLocationOutline className="text-gray-400" />}
                        />
                        <FormInput
                            label='Flying To'
                            type='text'
                            name='flyingTo'
                            placeholder='Malaysia'
                            prefix={<IoLocationOutline className="text-gray-400" />}
                        />

                        <FormDatePicker
                            label='Departure Date'
                            name='departingDate'
                            placeholder='Select departure date'
                            className="text-gray-400"
                            labelClassName="font-medium"
                        />
                        <FormSelect
                            label="Ticket Class"
                            name='ticketClass'
                            options={
                                [
                                    { value: 'ECONOMY', label: 'Economy' },
                                    { value: 'BUSINESS', label: 'Business' },
                                ]
                            }
                            placeholder='Select ticket class'
                        />

                        <div className="col-span-full grid grid-cols-1 md:grid-cols-3 items-center gap-x-4">
                            <FormInput
                                name='adult'
                                label='Adult'
                                placeholder='Number of adults'
                                type='number'
                            />
                            <FormInput
                                name='child'
                                label='Child'
                                placeholder='Number of children'
                                type='number'
                            />
                            <FormInput
                                name='infant'
                                label='Infant'
                                placeholder='Number of infants'
                                type='number'
                            />
                        </div>

                        <div className="col-span-full grid grid-cols-1 md:grid-cols-3 items-center gap-x-4">
                            <FormInput
                                name='name'
                                label='Name'
                                placeholder='Enter name'
                                type='text'
                                prefix={<GoPerson className="text-gray-400" />}
                            />
                            <FormInput
                                name='email'
                                label='Email'
                                placeholder='Enter email'
                                type='email'
                                prefix={<IoMailOutline className="text-gray-400" />}
                            />
                            <FormInput
                                name='phone'
                                label='Phone'
                                placeholder='Enter phone number'
                                type='number'
                                prefix={<MdOutlineLocalPhone className="text-gray-400" />}
                            />

                            <div className="col-span-full">
                                <FormTextAreaInput
                                    name='message'
                                    label='Additional Information'
                                    placeholder="I need a window seat if possible"
                                    labelClassName="font-medium"
                                />
                            </div>

                            <div className="col-span-full flex flex-col-reverse md:flex-row items-center justify-between gap-5">
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <LuShieldCheck />
                                    <p>Your information is secure and will never be shared.</p>
                                </div>

                                <button type="submit" className="w-full md:w-auto cursor-pointer flex items-center justify-center gap-2 px-5 py-3 bg-secondary hover:scale-105! text-white rounded-lg transition-all! duration-300!">
                                    {isLoading ? <Spin indicator={<LoadingOutlined style={{ fontSize: 18, color: 'white' }} spin />} /> : <RiSendPlaneFill className="text-lg" />}
                                    Send Request
                                </button>
                            </div>
                        </div>
                    </div>

                </CForm>
            </div>


        </div>
    )
}

export default AirTicketForm