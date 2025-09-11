import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Inertia } from '@inertiajs/inertia';
import { Link } from '@inertiajs/react';
import { useForm } from 'react-hook-form';
import { goldenHomesSchema } from './goldenHomesSchema';
import { zodResolver } from './zodResolver';

const states = ['Maharashtra', 'Gujarat', 'Karnataka', 'Tamil Nadu', 'Kerala'];
const zones = ['North', 'South', 'East', 'West', 'Central'];
const statusOptions = ['Active', 'Inactive', 'Pending', 'Completed'];

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Edit Golden Homes',
        href: '/golden-homes/edit',
    },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="mb-8 rounded-lg border bg-gray-50 p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold text-gray-700">{title}</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{children}</div>
        </div>
    );
}
export default function GoldenHomesEdit({ goldenHome }: { goldenHome: any }) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm({
        mode: 'onTouched',
        resolver: zodResolver(goldenHomesSchema),
        defaultValues: {
            ghc_name: goldenHome.ghc_name,
            ghc_mobile: goldenHome.ghc_mobile,
            ghc_state: goldenHome.ghc_state,
            ghc_district: goldenHome.ghc_district,
            ghc_taluka: goldenHome.ghc_taluka,
            ghc_address: goldenHome.ghc_address,
            ghc_pincode: goldenHome.ghc_pincode,
            distributor_name: goldenHome.distributor_name,
            distributor_id: goldenHome.distributor_id.toString(),
            mapped_aso_name: goldenHome.mapped_aso_name,
            mapped_aso_mobile: goldenHome.mapped_aso_mobile,
            dealer_name: goldenHome.dealer_name,
            dealer_id: goldenHome.dealer_id,
            dealer_mobile: goldenHome.dealer_mobile,
            ghc_creation_month: goldenHome.ghc_creation_month,
            ghc_date: goldenHome.ghc_date,
            quantity_in_mt: goldenHome.quantity_in_mt,
            ghc_quantity: goldenHome.ghc_quantity,
            expected_felicitation_date: goldenHome.expected_felicitation_date,
            actual_felicitation_date: goldenHome.actual_felicitation_date,
            image_url: goldenHome.image_url,
            zone: goldenHome.zone,
            status: goldenHome.status,
            first_purchase_date: goldenHome.first_purchase_date,
        },
    });

    const onSubmit = (data: any) => {
        const payload = {
            ...data,
            updated: new Date().toISOString(),
            updated_date_time: new Date().toISOString(),
        };
        console.log('onSubmit called', payload);

        Inertia.put('/golden-homes', payload, {
            onSuccess: () => {
                reset();
            },
            onError: (errors) => {
                // Optionally handle errors here
                console.error(errors);
            },
        });
        // Add a console log to verify function call
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="mx-auto w-full max-w-7xl px-2 py-10 md:px-8">
                <div className="mb-8 flex items-center gap-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 p-6 shadow-lg">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/30">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="h-8 w-8 text-white"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                    </span>
                    <h2 className="text-3xl font-extrabold tracking-tight text-white">Edit Golden Home</h2>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className="rounded-2xl bg-white/80 p-6 shadow-xl md:p-10">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <Section title="GHC Information">
                            <div className="flex flex-col">
                                <label htmlFor="ghc_name" className="mb-1 font-medium">
                                    GHC Name
                                </label>
                                <input
                                    id="ghc_name"
                                    {...register('ghc_name', { required: 'GHC Name is required' })}
                                    placeholder="Enter GHC name"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:ring focus:outline-none"
                                />
                                {errors.ghc_name && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.ghc_name.message as string}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="ghc_mobile" className="mb-1 font-medium">
                                    GHC Mobile
                                </label>
                                <input
                                    id="ghc_mobile"
                                    {...register('ghc_mobile', {
                                        required: 'Mobile number is required',
                                        minLength: {
                                            value: 10,
                                            message: 'Mobile number must be at least 10 digits',
                                        },
                                        maxLength: {
                                            value: 20,
                                            message: 'Mobile number must be at most 20 digits',
                                        },
                                        pattern: {
                                            value: /^\d+$/,
                                            message: 'Mobile number must contain only digits',
                                        },
                                    })}
                                    placeholder="Enter mobile number"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.ghc_mobile && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.ghc_mobile.message as string}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="ghc_state" className="mb-1 font-medium">
                                    State
                                </label>
                                <select
                                    id="ghc_state"
                                    {...register('ghc_state', { required: 'State is required' })}
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                >
                                    <option value="">Select State</option>
                                    {states.map((state) => (
                                        <option key={state} value={state}>
                                            {state}
                                        </option>
                                    ))}
                                </select>
                                {errors.ghc_state && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.ghc_state.message as string}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="ghc_district" className="mb-1 font-medium">
                                    District
                                </label>
                                <input
                                    id="ghc_district"
                                    {...register('ghc_district', { required: 'District is required' })}
                                    placeholder="Enter district"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.ghc_district && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.ghc_district.message as string}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="ghc_taluka" className="mb-1 font-medium">
                                    Taluka
                                </label>
                                <input
                                    id="ghc_taluka"
                                    {...register('ghc_taluka', { required: 'Taluka is required' })}
                                    placeholder="Enter taluka"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.ghc_taluka && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.ghc_taluka.message as string}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="ghc_address" className="mb-1 font-medium">
                                    Address
                                </label>
                                <input
                                    id="ghc_address"
                                    {...register('ghc_address', { required: 'Address is required' })}
                                    placeholder="Enter address"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.ghc_address && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.ghc_address.message as string}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="ghc_pincode" className="mb-1 font-medium">
                                    Pincode
                                </label>
                                <input
                                    id="ghc_pincode"
                                    type="number"
                                    {...register('ghc_pincode', {
                                        required: 'Pincode is required',
                                        pattern: {
                                            value: /^\d{6}$/,
                                            message: 'Pincode must be 6 digits',
                                        },
                                    })}
                                    placeholder="Enter pincode"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.ghc_pincode && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.ghc_pincode.message as string}
                                    </span>
                                )}
                            </div>
                        </Section>

                        <Section title="Distributor Details">
                            <div className="flex flex-col">
                                <label htmlFor="distributor_name" className="mb-1 font-medium">
                                    Distributor Name
                                </label>
                                <input
                                    id="distributor_name"
                                    {...register('distributor_name')}
                                    placeholder="Enter distributor name"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.distributor_name && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.distributor_name.message as string}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="distributor_id" className="mb-1 font-medium">
                                    Distributor ID
                                </label>
                                <input
                                    id="distributor_id"
                                    {...register('distributor_id')}
                                    placeholder="Enter distributor ID"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.distributor_id && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.distributor_id.message as string}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="mapped_aso_name" className="mb-1 font-medium">
                                    Mapped ASO Name
                                </label>
                                <input
                                    id="mapped_aso_name"
                                    {...register('mapped_aso_name')}
                                    placeholder="Enter ASO name"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="mapped_aso_mobile" className="mb-1 font-medium">
                                    Mapped ASO Mobile
                                </label>
                                <input
                                    id="mapped_aso_mobile"
                                    {...register('mapped_aso_mobile')}
                                    placeholder="Enter ASO mobile"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                            </div>
                        </Section>

                        <Section title="Dealer Details">
                            <div className="flex flex-col">
                                <label htmlFor="dealer_name" className="mb-1 font-medium">
                                    Dealer Name
                                </label>
                                <input
                                    id="dealer_name"
                                    {...register('dealer_name')}
                                    placeholder="Enter dealer name"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.dealer_name && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.dealer_name.message as string}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="dealer_id" className="mb-1 font-medium">
                                    Dealer ID
                                </label>
                                <input
                                    id="dealer_id"
                                    {...register('dealer_id')}
                                    placeholder="Enter dealer ID"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.dealer_id && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.dealer_id.message as string}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="dealer_mobile" className="mb-1 font-medium">
                                    Dealer Mobile
                                </label>
                                <input
                                    id="dealer_mobile"
                                    {...register('dealer_mobile')}
                                    placeholder="Enter dealer mobile"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.dealer_mobile && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.dealer_mobile.message as string}
                                    </span>
                                )}
                            </div>
                        </Section>

                        <Section title="Dates & Quantity">
                            <div className="flex flex-col">
                                <label htmlFor="ghc_creation_month" className="mb-1 font-medium">
                                    Creation Month
                                </label>
                                <input
                                    id="ghc_creation_month"
                                    type="month"
                                    {...register('ghc_creation_month', { required: 'Creation month is required' })}
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.ghc_creation_month && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.ghc_creation_month.message as string}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="ghc_date" className="mb-1 font-medium">
                                    GHC Date
                                </label>
                                <input
                                    id="ghc_date"
                                    type="date"
                                    {...register('ghc_date', { required: 'GHC date is required' })}
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.ghc_date && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.ghc_date.message as string}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="quantity_in_mt" className="mb-1 font-medium">
                                    Quantity (MT)
                                </label>
                                <input
                                    id="quantity_in_mt"
                                    type="number"
                                    {...register('quantity_in_mt')}
                                    placeholder="Enter quantity in MT"
                                    defaultValue={goldenHome.quantity_in_mt || 8.036} // Default value set to 8.036
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="ghc_quantity" className="mb-1 font-medium">
                                    GHC Quantity
                                </label>
                                <input
                                    id="ghc_quantity"
                                    type="number"
                                    {...register('ghc_quantity')}
                                    placeholder="Enter GHC quantity"
                                    defaultValue={goldenHome.ghc_quantity || 8.0034} // Default value set to 8.0034
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="expected_felicitation_date" className="mb-1 font-medium">
                                    Expected Felicitation Date
                                </label>
                                <input
                                    id="expected_felicitation_date"
                                    type="date"
                                    {...register('expected_felicitation_date', { required: 'Expected felicitation date is required' })}
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.expected_felicitation_date && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.expected_felicitation_date.message as string}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="actual_felicitation_date" className="mb-1 font-medium">
                                    Actual Felicitation Date
                                </label>
                                <input
                                    id="actual_felicitation_date"
                                    type="date"
                                    {...register('actual_felicitation_date', { required: 'Actual felicitation date is required' })}
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.actual_felicitation_date && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.actual_felicitation_date.message as string}
                                    </span>
                                )}
                            </div>
                        </Section>

                        <Section title="Other Details">
                            <div className="flex flex-col">
                                <label htmlFor="image_url" className="mb-1 font-medium">
                                    Image URL
                                </label>
                                <input
                                    id="image_url"
                                    {...register('image_url')}
                                    placeholder="Paste image URL"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="zone" className="mb-1 font-medium">
                                    Zone
                                </label>
                                <select id="zone" {...register('zone')} className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none">
                                    <option value="">Select Zone</option>
                                    {zones.map((zone) => (
                                        <option key={zone} value={zone}>
                                            {zone}
                                        </option>
                                    ))}
                                </select>
                                {errors.zone && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.zone.message as string}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="status" className="mb-1 font-medium">
                                    Status
                                </label>
                                <select
                                    id="status"
                                    {...register('status')}
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                >
                                    <option value="">Select Status</option>
                                    {statusOptions.map((status) => (
                                        <option key={status} value={status}>
                                            {status}
                                        </option>
                                    ))}
                                </select>
                                {errors.status && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.status.message as string}
                                    </span>
                                )}
                            </div>
                        </Section>

                        <Section title="Audit & System Info">
                            <div className="flex flex-col">
                                <label htmlFor="created" className="mb-1 font-medium">
                                    Updated By
                                </label>
                                <input
                                    id="updated"
                                    {...register('updated')}
                                    placeholder="Updated by"
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.updated && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.updated.message as string}
                                    </span>
                                )}
                            </div>

                            <div className="flex flex-col">
                                <label htmlFor="first_purchase_date" className="mb-1 font-medium">
                                    First Purchase Date
                                </label>
                                <input
                                    id="first_purchase_date"
                                    type="date"
                                    {...register('first_purchase_date', { required: 'First purchase date is required' })}
                                    className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                                />
                                {errors.first_purchase_date && (
                                    <span className="mt-2 w-fit rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                        {errors.first_purchase_date.message as string}
                                    </span>
                                )}
                            </div>
                            {/* <div className="flex flex-col">
                        <label htmlFor="created_date_time" className="mb-1 font-medium">
                            Created DateTime
                        </label>
                        <input
                            id="created_date_time"
                            type="datetime-local"
                            {...register('created_date_time')}
                            className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label htmlFor="updated_date_time" className="mb-1 font-medium">
                            Updated DateTime
                        </label>
                        <input
                            id="updated_date_time"
                            type="datetime-local"
                            {...register('updated_date_time')}
                            className="rounded border px-3 py-2 focus:border-blue-400 focus:outline-none"
                        />
                    </div> */}
                        </Section>
                    </div>
                    <div className="mt-8 flex flex-col justify-end gap-4 md:flex-row">
                        <Link
                            href="/golden-homes"
                            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-lg font-semibold text-gray-700 shadow-sm transition hover:bg-gray-100 hover:text-blue-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="h-5 w-5"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                            </svg>
                            Back
                        </Link>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold text-white shadow transition hover:bg-blue-700 disabled:opacity-60"
                        >
                            {isSubmitting ? 'Updating...' : 'Update'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
