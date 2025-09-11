import { router, usePage } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';

import AppLayout from '@/layouts/app-layout';

import { DataTable } from '@/components/DataTable/DataTable';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';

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

export default function GoldenHomes(props: any) {
    console.log('****', props, 'props');

    const { url } = usePage();

    // router.get('/golden-homes', { limit: 20 }, { replace: false });

    // State for filters
    const [search, setSearch] = useState(props.filters.search || '');
    const [limit, setLimit] = useState(props.filters.limit || 10);
    const [sortBy, setSortBy] = useState(props.filters.sortBy || 'id');
    const [sortOrder, setSortOrder] = useState(props.filters.sortOrder || 'asc');

    // Function to update filters and make request
    const updateFilters = (newFilters: Partial<typeof props.filters>) => {
        const params: Record<string, any> = {};

        params.search = newFilters.search !== undefined ? newFilters.search : search;
        if (newFilters.limit !== undefined) params.limit = newFilters.limit;
        else params.limit = limit;
        if (newFilters.sortBy !== undefined) params.sortBy = newFilters.sortBy;
        else params.sortBy = sortBy;
        if (newFilters.sortOrder !== undefined) params.sortOrder = newFilters.sortOrder;
        else params.sortOrder = sortOrder;
        if (newFilters.page !== undefined) params.page = newFilters.page;
        else params.page = 1;

        router.get(url, params, {
            preserveState: true,
            preserveScroll: true,
            replace: false,
        });
    };

    // Handle search with debounce
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (search !== props.filters.search) {
                updateFilters({ search, page: 1 });
            }
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [search]);

    // Handle limit change
    const handleLimitChange = (newLimit: number) => {
        setLimit(newLimit);
        updateFilters({ limit: newLimit, page: 1 });
    };

    const handleSort = (column: string) => {
        const newSortOrder = sortBy === column && sortOrder === 'asc' ? 'desc' : 'asc';
        setSortBy(column);
        setSortOrder(newSortOrder);
        updateFilters({ sortBy: column, sortOrder: newSortOrder });
    };

    // Handle pagination
    const handlePageChange = (newPage: number) => {
        updateFilters({ page: newPage });
    };

    const nextPage = () => {
        const currentPage = props.filters.page || 1;
        const totalPages = Math.ceil(props.totalCount / limit);
        if (currentPage < totalPages) {
            handlePageChange(+currentPage + 1);
        }
    };

    const previousPage = () => {
        const currentPage = props.filters.page || 1;
        if (currentPage > 1) {
            handlePageChange(+currentPage - 1);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Golden Homes" />
            <div className="container mx-auto p-4">
                <DataTable
                    searchTerm="Search by name or mobile number"
                    limit={limit}
                    onLimitChange={handleLimitChange}
                    totalCount={props.totalCount}
                    columns={columns}
                    data={props.data}
                    nextPage={nextPage}
                    previousPage={previousPage}
                    searchValue={search}
                    onSearchChange={setSearch}
                />
            </div>
        </AppLayout>
    );
}
