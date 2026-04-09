'use client'

import { FormInput } from '@/components/Form'
import FormSelect from '@/components/Form/FormSelect'
import {
  useAddPackageMutation,
  useGetAllCountriesQuery,
  useUpdatePackageByIdMutation,
} from '@/redux/api/features/package/packageApi'
import { PackageFormValues, packageResolver } from '@/schema/package.schema'
import { Button, message, Upload } from 'antd'
import { UploadFile } from 'antd/es/upload/interface'
import { useEffect, useState } from 'react'
import { FaImage } from 'react-icons/fa'
import { HiOutlineDocumentText } from 'react-icons/hi'
import Swal from 'sweetalert2'
import TipTapEditor from './TipTapEditor'
import { TravelPackage } from './type'
import Image from 'next/image'
import FormTagSelect from '@/components/Form/FormTagSelect'
import { ListChecks, LocationEdit, Plane, ReceiptText } from 'lucide-react'
import { BiMoney } from 'react-icons/bi'
import FormDynamicFields from '@/components/Form/FormDynamicFields'
import { Resolver, useForm } from 'react-hook-form'
import { transformDynamicDataWithDays, transformToDetailsArray } from '@/lib/utils'
import CForm from '@/components/Form/CForm'
import { useRouter } from 'next/navigation'

export default function AddTourPackage({
  EditData,
  isEditMode = false,
  showModal,
}: {
  EditData?: TravelPackage
  isEditMode?: boolean
  showModal?: () => void
}) {
  const [overviewHtml, setOverviewHtml] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [imageList, setImageList] = useState<UploadFile[]>([])
  const [editAttachements, setEditAttachments] = useState<string[]>(
    EditData?.attachments || [],
  )
  const router = useRouter()

  const [addPackage, { isLoading: isPostLoading }] = useAddPackageMutation()
  const [updatePackageById, { isLoading: isUpdateLoading }] =
    useUpdatePackageByIdMutation()

  const { data: countriesData } = useGetAllCountriesQuery(undefined)

  const methods = useForm<PackageFormValues>({
    resolver: packageResolver as unknown as Resolver<PackageFormValues>,
    defaultValues: {
      itinerary: [{ days: 1, details: '' }],
      inclusion: [{ days: 1, details: '' }],
      exclusion: [{ days: 1, details: '' }],
      bookingTerms: [{ days: 1, details: '' }],
      requirements: [{ days: 1, details: '' }],
    },
  });

  useEffect(() => {
    if (isEditMode && EditData) {
      const staticDefaults = {
        title: EditData?.title,
        packageType: EditData?.packageType,
        tags: EditData?.tags,
        country: EditData?.country,
        places: EditData?.places,
        duration: EditData?.duration,
        startPrice: EditData?.startPrice,
        discountedPrice: EditData.discountedPrice ?? null,
        proposalPrice: EditData?.commercialProposal[0]
          ? Number(EditData?.commercialProposal[0])
          : null,
        numberOfPersons: EditData.commercialProposal[1] || null,
        note: EditData?.note || null,
        refundNote: EditData?.refundNote,
        hotelName: EditData?.hotelDetails[0] || '',
        roomPerPerson: EditData?.hotelDetails[1] || '',
        numberOfNights: EditData?.hotelDetails[3] || '',
        hotelBenefits: EditData?.hotelDetails[4] || '',
        numberOfStar: EditData?.hotelDetails[5],
        refundable: EditData?.hotelDetails[6] || '',
        attachments: EditData?.attachments || [],
      }

      const dynamicDefaults = {
        itinerary: EditData?.itinerary?.map((item, index) => ({
          days: index + 1,
          details: item.split(" / ")[1] || '',
        })),
        inclusion: EditData?.inclusions?.map((item, index) => ({
          days: index + 1,
          details: item,
        })),
        exclusion: EditData?.exclusions?.map((item, index) => ({
          days: index + 1,
          details: item,
        })),
        bookingTerms: EditData?.bookingTerms?.map((item, index) => ({
          days: index + 1,
          details: item,
        })),
        requirements: EditData?.requirements?.map((item, index) => ({
          days: index + 1,
          details: item,
        })),
      }

      methods.reset({
        ...staticDefaults,
        ...dynamicDefaults,
      })

      setOverviewHtml(EditData.overview || '')
      setEditAttachments(EditData.attachments || [])
    }
  }, [EditData, isEditMode])

  const onUploadChange = ({ fileList }: { fileList: UploadFile[] }) => {
    setImageList(fileList)
  }

  const onSubmit = async (data: PackageFormValues) => {
    if (!isEditMode && imageList.length === 0)
      return message.info('Please upload at least one featured image')

    const dynamicData = methods.getValues();

    const hotelInfo = [
      data?.hotelName,
      data?.roomPerPerson,
      data?.numberOfNights,
      data?.hotelBenefits,
      data?.numberOfStar,
      data?.refundable
    ].filter(value => value && value.trim() !== "");

    const proposal = [
      data?.proposalPrice ? String(data.proposalPrice) : "",
      data?.numberOfPersons,
    ]

    try {
      setIsUploading(true)
      const formData = new FormData()

      const finalPayload = {
        title: data?.title,
        packageType: data?.packageType,
        duration: data?.duration,
        startPrice: data?.startPrice,
        country: data?.country,
        places: data?.places,
        discountedPrice: data?.discountedPrice || null,
        note: data?.note,
        refundNote: data?.refundNote,
        overview: overviewHtml,
        tags: data?.tags,
        itinerary: transformDynamicDataWithDays(dynamicData.itinerary),
        inclusions: transformToDetailsArray(dynamicData.inclusion),
        exclusions: transformToDetailsArray(dynamicData.exclusion),
        bookingTerms: transformToDetailsArray(dynamicData.bookingTerms),
        requirements: transformToDetailsArray(dynamicData.requirements),
        hotelDetails: hotelInfo,
        commercialProposal: proposal,
        ...(isEditMode && { attachments: editAttachements }),
      };

      formData.append('tourPackage', JSON.stringify(finalPayload))

      if (imageList.length > 0) {
        const filesArray = imageList
          .map((file) => file.originFileObj)
          .filter(Boolean) as File[]

        filesArray.forEach((file) => {
          formData.append('attachments', file)
        })
      }

      const response = isEditMode
        ? await updatePackageById({ id: EditData?.id, data: formData }).unwrap()
        : await addPackage({ data: formData }).unwrap()

      if (response?.success || response?.data?.success) {
        Swal.fire({
          title: `Tour Package ${isEditMode ? 'Updated' : 'Added'}!`,
          text: 'Your Tour Package has been successfully Added.',
          icon: 'success',
          confirmButtonColor: '#059669',
        })
        setImageList([])
        showModal?.()
        router.push('/dashboard/admin/edit-package')
      }
    } catch (error) {
      message.error('Failed to add tour package. Please check your inputs.')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className='w-full'>
      {/* Header Section */}
      <div className='mb-8'>
        <h1 className='text-2xl font-bold text-slate-900 tracking-tight'>
          {isEditMode ? 'Edit Tour Package' : 'Create New Package'}
        </h1>
        <p className='text-gray-500 text-sm mt-1'>
          {`Fill in the details below to ${isEditMode ? 'update' : 'add'} your tour package.`}
        </p>
      </div>

      <CForm
        methods={methods}
        onSubmit={onSubmit}
      >
        <div>
          <div className='lg:col-span-8 space-y-8'>
            <section className='bg-white p-8 rounded-lg border border-slate-200 shadow-sm'>
              <div className='flex items-center gap-3 mb-5'>
                <div className='p-1.5 bg-secondary rounded-sm text-white'>
                  <HiOutlineDocumentText size={15} />
                </div>
                <h2 className='text-base font-semibold text-gray-600'>
                  General Information
                </h2>
              </div>

              <div className='w-full bg-white p-6 rounded-sm border border-gray-200 shadow-sm'>
                <div className='space-y-2'>
                  <FormInput
                    type='text'
                    name='title'
                    label='Package Title'
                    placeholder='e.g. Luxury Maldives Escape - 5 Days'
                    required
                  />

                  <div className='w-full grid grid-cols-1 md:grid-cols-2 items-center gap-4'>
                    <FormSelect
                      name='packageType'
                      label='Package Type'
                      placeholder='Select a Package type'
                      options={[
                        {
                          value: 'DOMESTIC',
                          label: 'Domestic',
                        },
                        {
                          value: 'INTERNATIONAL',
                          label: 'International',
                        },
                        {
                          value: 'UMRAH',
                          label: 'Umrah',
                        },
                        {
                          value: 'HAJJ',
                          label: 'Hajj',
                        },
                      ]}
                      required
                    />

                    <FormTagSelect
                      name="tags"
                      label="Trip Categories"
                      mode="tags"
                      required={false}
                      placeholder="Select Package Categories"
                      options={[
                        { value: 'ADVENTURE', label: 'Adventure' },
                        { value: 'SEA', label: 'Sea' },
                        { value: 'LUXURY', label: 'Luxury' },
                        { value: 'BUDGET', label: 'Budget' },
                        { value: 'FAMILY', label: 'Family' },
                        { value: 'HONEYMOON', label: 'Honeymoon' },
                        { value: 'CULTURAL', label: 'Cultural' },
                        { value: 'NATURE', label: 'Nature' },
                        { value: 'WILDLIFE', label: 'Wildlife' },
                      ]}
                    />
                  </div>

                  <div>
                    <p className='text-gray-600 font-medium mb-3'>
                      Overview <span className='text-red-500'>*</span>
                    </p>

                    <TipTapEditor
                      setHtml={setOverviewHtml}
                      defaultHtml={overviewHtml}
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className='bg-white p-8 rounded-lg border border-slate-200 shadow-sm'>
              <div className='flex items-center gap-3 mb-5'>
                <div className='p-1.5 bg-secondary rounded-sm text-white'>
                  <LocationEdit size={15} />
                </div>
                <h2 className='text-base font-semibold text-gray-600'>
                  Location & Duration
                </h2>
              </div>

              <div className='w-full bg-white p-6 rounded-sm border border-gray-200 shadow-sm'>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 items-center gap-4'>
                  <FormSelect
                    name='country'
                    label='Country'
                    options={
                      countriesData?.replyMessage?.map((country: any) => ({
                        value: country.countryName,
                        label: country.countryName,
                      })) || []
                    }
                    placeholder='Select a Country'
                    required
                  />

                  <FormTagSelect
                    name="places"
                    label="Places"
                    mode="tags"
                    required={true}
                    placeholder="Select Places"
                    options={[]}

                  />

                  <FormInput
                    name='duration'
                    label='Duration'
                    placeholder='5 Days / 4 Nights'
                    type='text'
                    required
                  />
                </div>
              </div>
            </section>

            <section className='bg-white p-8 rounded-lg border border-slate-200 shadow-sm'>
              <div className='flex items-center gap-3 mb-5'>
                <div className='p-1.5 bg-secondary rounded-sm text-white'>
                  <BiMoney size={15} />
                </div>
                <h2 className='text-base font-semibold text-gray-600'>
                  Pricing & Commercials
                </h2>
              </div>

              <div className='w-full bg-white p-6 rounded-sm border border-gray-200 shadow-sm'>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 items-center gap-4'>
                  <FormInput
                    name='startPrice'
                    label='Start Price (BDT)'
                    placeholder='0.00'
                    type='number'
                    required={false}
                  />

                  <FormInput
                    name='discountedPrice'
                    label='Discounted Price (BDT)'
                    placeholder='0.00'
                    required={false}
                    type='number'
                  />

                  <div className='col-span-2'>
                    <p className='text-gray-600 font-medium mb-3'>
                      Commercial Proposal
                    </p>
                    <div className='w-full grid grid-cols-1 md:grid-cols-2 items-center gap-4 -mt-9'>
                      <FormInput
                        name='proposalPrice'
                        label=''
                        placeholder='Enter Price for Commercial Proposal, eg: 15000'
                        type='number'
                        required={false}
                      />

                      <FormInput
                        name='numberOfPersons'
                        label=''
                        placeholder='Enter Number of Persons for Commercial Proposal, eg: 02 adults'
                        type='text'
                        required={false}
                      />
                    </div>
                  </div>

                  <div className='col-span-2'>
                    <FormInput
                      name='note'
                      label='Price Note'
                      placeholder='Enter any notes related to pricing, eg: Price is not fixed until you confirm'
                      type='text'
                      required={false}
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className='bg-white p-8 rounded-lg border border-slate-200 shadow-sm'>
              <div className='flex items-center gap-3 mb-5'>
                <div className='p-1.5 bg-secondary rounded-sm text-white'>
                  <Plane size={15} />
                </div>
                <h2 className='text-base font-semibold text-gray-600'>
                  Stay & Plan
                </h2>
              </div>

              <div className='w-full bg-white p-6 rounded-sm border border-gray-200 shadow-sm'>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 items-center gap-4'>
                  <div className='col-span-2'>
                    <FormDynamicFields
                      control={methods.control}
                      name="itinerary"
                      label="Package Itinerary"
                      firstFieldName="days"
                      secondFieldName="details"
                      firstFieldPlaceholder="Day"
                      secondFieldPlaceholder="Enter itinerary details"
                      addButtonText="Add More"
                      required
                    />

                    <div className='mt-3'>
                      <p className='text-gray-600 font-medium mb-3'>
                        Hotel Details <span className='text-red-500'>*</span>
                      </p>

                      <div className='w-full grid grid-cols-2 md:grid-cols-3 items-center gap-x-4 -mt-8'>
                        <FormInput
                          name='hotelName'
                          label=''
                          placeholder='Enter Hotel Name'
                          type='text'
                        />
                        <FormInput
                          name='roomPerPerson'
                          label=''
                          placeholder='Enter Room Per Person, eg: 2 Adults | 1 Room'
                          type='text'
                        />
                        <FormInput
                          name='numberOfNights'
                          label=''
                          placeholder='Enter Number of Nights, eg: 1 Night'
                          type='text'
                        />
                        <FormInput
                          name='hotelBenefits'
                          label=''
                          placeholder='Enter Hotel Benefits, eg: Breakfast Included'
                          type='text'
                        />
                        <FormSelect
                          name='numberOfStar'
                          options={
                            [
                              { value: '1', label: '1 Star' },
                              { value: '2', label: '2 Star' },
                              { value: '3', label: '3 Star' },
                              { value: '4', label: '4 Star' },
                              { value: '5', label: '5 Star' },
                            ]
                          }
                          placeholder='Select Number Of Star'
                        />
                        <FormSelect
                          name='refundable'
                          options={
                            [
                              { value: 'Refundable', label: 'Refundable' },
                              { value: 'Non-Refundable', label: 'Non-Refundable' },
                            ]
                          }
                          placeholder='Select Refundable Option'
                        />

                      </div>
                    </div>

                  </div>

                </div>
              </div>
            </section>

            <section className='bg-white p-8 rounded-lg border border-slate-200 shadow-sm'>
              <div className='flex items-center gap-3 mb-5'>
                <div className='p-1.5 bg-secondary rounded-sm text-white'>
                  <ListChecks size={15} />
                </div>
                <h2 className='text-base font-semibold text-gray-600'>
                  Inclusions & Exclusions
                </h2>
              </div>

              <div className='w-full bg-white p-6 rounded-sm border border-gray-200 shadow-sm'>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 items-center gap-4'>
                  <FormDynamicFields
                    control={methods.control}
                    name="inclusion"
                    label="Package Inclusions"
                    firstFieldName="days"
                    secondFieldName="details"
                    firstFieldPlaceholder="Day"
                    secondFieldPlaceholder="Enter inclusion details, eg: Only transportation"
                    addButtonText="Add More"
                    required
                  />
                  <FormDynamicFields
                    control={methods.control}
                    name="exclusion"
                    label="Package Exclusions"
                    firstFieldName="days"
                    secondFieldName="details"
                    firstFieldPlaceholder="Day"
                    secondFieldPlaceholder="Enter exclusion details, eg: No entry ticket"
                    addButtonText="Add More"
                    required
                  />
                </div>
              </div>
            </section>

            <section className='bg-white p-8 rounded-lg border border-slate-200 shadow-sm'>
              <div className='flex items-center gap-3 mb-5'>
                <div className='p-1.5 bg-secondary rounded-sm text-white'>
                  <ReceiptText size={15} />
                </div>
                <h2 className='text-base font-semibold text-gray-600'>
                  Policies & Requirements
                </h2>
              </div>

              <div className='w-full bg-white p-6 rounded-sm border border-gray-200 shadow-sm'>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 items-center gap-4'>
                  <FormDynamicFields
                    control={methods.control}
                    name="bookingTerms"
                    label="Booking Terms"
                    firstFieldName="days"
                    secondFieldName="details"
                    firstFieldPlaceholder="Day"
                    secondFieldPlaceholder="Enter booking terms, eg: Reservation: Full payment deposit required"
                    addButtonText="Add More"
                    required
                  />

                  <FormDynamicFields
                    control={methods.control}
                    name="requirements"
                    label="Requirements"
                    firstFieldName="days"
                    secondFieldName="details"
                    firstFieldPlaceholder="Day"
                    secondFieldPlaceholder="Enter requirements, eg: Valid passport required"
                    addButtonText="Add More"
                  />
                  <div className='col-span-2'>
                    <FormInput
                      type='text'
                      name='refundNote'
                      label='Refund Note'
                      placeholder='E.G. 80% of the fees will be refunded if the booking is canceled 7 days prior to the departure date.'
                    />
                  </div>

                </div>
              </div>
            </section>
          </div>

          <div className='mt-10 lg:col-span-4 space-y-6'>
            <div className='bg-white p-6 rounded-lg border border-slate-200 shadow-sm'>
              <h4 className='font-bold text-slate-800 mb-4 flex items-center gap-2'>
                <FaImage className='text-emerald-500' /> Gallery
              </h4>
              {isEditMode &&
                editAttachements &&
                editAttachements.length > 0 && (
                  <div className='grid grid-cols-2 md:grid-cols-3 gap-4 mb-6'>
                    {editAttachements.map((url: string, index: number) => (
                      <div
                        key={index}
                        className='group relative overflow-hidden rounded-sm border-2 border-emerald-50 bg-emerald-50/30 aspect-square'
                      >
                        {/* The Image */}
                        <Image
                          src={url}
                          width={500}
                          height={500}
                          alt={`Featured ${index + 1}`}
                          className='w-full h-full object-cover transition-all! duration-500! group-hover:scale-110'
                        />

                        {/* Frosted Glass Overlay on Hover */}
                        <div className='absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300!' />

                        {/* Delete Button - Stylish & Compact */}
                        <button
                          type='button'
                          onClick={() => {
                            setEditAttachments((prev) =>
                              prev.filter((att) => att !== url),
                            )
                          }}
                          className='absolute top-3 right-3 flex items-center gap-1 px-3 py-1.5
                   bg-white/20 backdrop-blur-md border border-white/30
                   text-white text-[10px] font-bold uppercase tracking-widest
                   rounded-full shadow-lg translate-y-[-10px]
                   opacity-100 group-hover:translate-y-0
                   hover:bg-red-500 hover:border-red-400 transition-all! duration-300!'
                        >
                          <span className='text-xs'>✕</span> Remove
                        </button>

                        {/* Image Label / Number */}
                        <div className='absolute bottom-3 left-3 px-2 py-0.5 bg-emerald-900/60 backdrop-blur-sm rounded-md'>
                          <p className='text-[9px] text-emerald-50 font-bold uppercase'>
                            Image {index + 1}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              <div className='mt-4 p-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200'>
                <Upload
                  listType='picture-card'
                  fileList={imageList}
                  onChange={onUploadChange}
                  beforeUpload={() => false}
                  multiple
                >
                  <div className='text-slate-400'>
                    <div className='text-xl'>+</div>
                    <div className='text-xs font-semibold'>Add Photos</div>
                  </div>
                </Upload>
              </div>
            </div>
          </div>
        </div>

        <div>
          <Button
            type='primary'
            htmlType='submit'
            size='large'
            className='mt-6 w-full rounded-full bg-secondary!'
            loading={isPostLoading || isUpdateLoading || isUploading}
          >
            {isEditMode ? 'Update Package' : 'Publish Package'}
          </Button>
        </div>
      </CForm>
    </div>
  )
}
