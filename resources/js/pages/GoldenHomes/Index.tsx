import { ColumnDef } from '@tanstack/react-table';

import AppLayout from '@/layouts/app-layout';

import { DataTable } from '@/components/DataTable/DataTable';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Golden Homes',
        href: '/golden-homes',
    },
];

const columns: ColumnDef<any>[] = [
    {
        accessorKey: 'id',
        header: 'ID',
    },
    {
        accessorKey: 'ghc_name',
        header: 'Name',
    },
    {
        accessorKey: 'ghc_mobile',
        header: 'Mobile Number',
    },
    {
        accessorKey: 'distributor_id',
        header: 'Distributor ID',
    },
    {
        accessorKey: 'ghc_state',
        header: 'State',
    },
    {
        accessorKey: 'updated',
        header: 'Last Updated',
        cell: ({ getValue }) => new Date(getValue() as string).toLocaleDateString(),
    },
];

export default function GoldenHomes({ goldenHomes }: any) {
    console.log(goldenHomes);
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Golden Homes" />
            <div className="container mx-auto p-4">
                <DataTable columns={columns} data={goldenHomes} />
            </div>
        </AppLayout>
    );
}
