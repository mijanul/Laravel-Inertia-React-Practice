'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ColumnDef, flexRender, getCoreRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table';
import * as React from 'react';

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    totalCount: number;
    limit: number;
    previousPage?: () => void;
    nextPage?: () => void;
    onLimitChange?: (newLimit: number) => void;
    searchTerm?: string;
}

export function DataTable<TData, TValue>({
    columns,
    data,
    totalCount,
    limit,
    previousPage,
    nextPage,
    onLimitChange,
    searchTerm,
}: DataTableProps<TData, TValue>) {
    const [globalFilter, setGlobalFilter] = React.useState('');

    const [localPageIndex, setLocalPageIndex] = React.useState(0);

    const table = useReactTable({
        data,
        columns,
        state: {
            globalFilter,
            pagination: {
                pageIndex: localPageIndex,
                pageSize: limit,
            },
        },
        onPaginationChange: (updater) => {
            if (typeof updater === 'function') {
                setLocalPageIndex(updater({ pageIndex: localPageIndex, pageSize: limit }).pageIndex);
            } else {
                setLocalPageIndex(updater.pageIndex);
            }
        },
        onGlobalFilterChange: setGlobalFilter,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });

    const pageIndex = table.getState().pagination.pageIndex;
    const totalPages = Math.max(1, Math.ceil(totalCount / limit));

    const previousPageHandler = () => {
        table.previousPage();
        previousPage && previousPage();
    };

    const nextPageHandler = () => {
        table.nextPage();
        nextPage && nextPage();
    };

    return (
        <div className="space-y-6">
            {/* Search */}
            <div className="mb-4 flex items-center justify-between">
                <div className="relative w-full max-w-md">
                    <Input
                        placeholder={searchTerm ?? 'Search...'}
                        value={globalFilter ?? ''}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        className="rounded-xl border border-blue-300 bg-white py-2 pr-4 pl-10 font-medium text-blue-700 shadow transition focus:border-blue-500 focus:bg-blue-50 focus:text-blue-900 focus:ring-2 focus:ring-blue-200"
                    />
                    <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-blue-400">
                        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                            <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M20 20l-3.5-3.5" />
                        </svg>
                    </span>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-lg">
                <table className="min-w-full border-separate">
                    <thead className="bg-gradient-to-r from-blue-50 to-blue-100">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <th
                                        key={header.id}
                                        className="cursor-pointer border-b-2 border-blue-200 px-4 py-3 text-left text-sm font-semibold text-gray-700 transition-colors select-none hover:bg-blue-200"
                                        onClick={header.column.getToggleSortingHandler()}
                                    >
                                        {flexRender(header.column.columnDef.header, header.getContext())}
                                        <span className="ml-1 text-xs">
                                            {{
                                                asc: '▲',
                                                desc: '▼',
                                            }[header.column.getIsSorted() as string] ?? ''}
                                        </span>
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.length ? (
                            table.getRowModel().rows.map((row) => (
                                <tr key={row.id} className="transition-colors hover:bg-blue-50">
                                    {row.getVisibleCells().map((cell) => (
                                        <td key={cell.id} className="border-b border-gray-100 px-4 py-3 text-sm text-gray-600">
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="px-4 py-8 text-center text-lg text-gray-400">
                                    No results found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-6 rounded-xl bg-gradient-to-r from-blue-50 to-blue-100 px-6 py-4 shadow-md">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => pageIndex > 0 && previousPageHandler()}
                    disabled={pageIndex <= 0}
                    className="rounded-full border border-blue-300 bg-white px-5 py-2 font-semibold text-blue-600 shadow transition hover:bg-blue-100 disabled:opacity-50"
                >
                    ← Previous
                </Button>
                <span className="text-base font-semibold text-blue-700">
                    Page <span className="rounded bg-blue-200 px-2 py-1">{pageIndex + 1}</span> of{' '}
                    <span className="rounded bg-blue-200 px-2 py-1">{totalPages}</span>
                </span>
                <div className="flex items-center gap-3">
                    <label htmlFor="limit-select" className="text-base font-medium text-blue-700">
                        Rows per page:
                    </label>
                    <select
                        id="limit-select"
                        value={limit}
                        onChange={(e) => {
                            onLimitChange && onLimitChange(Number(e.target.value));
                        }}
                        className="rounded-lg border border-blue-300 bg-white px-4 py-2 font-semibold text-blue-700 shadow focus:border-blue-500 focus:ring-blue-500"
                    >
                        {[10, 20, 30, 40, 50].map((opt) => (
                            <option key={opt} value={opt}>
                                {opt}
                            </option>
                        ))}
                    </select>
                </div>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => pageIndex < totalPages - 1 && nextPageHandler()}
                    disabled={pageIndex >= totalPages - 1}
                    className="rounded-full border border-blue-300 bg-white px-5 py-2 font-semibold text-blue-600 shadow transition hover:bg-blue-100 disabled:opacity-50"
                >
                    Next →
                </Button>
            </div>
        </div>
    );
}
