'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link } from '@inertiajs/react';
import { ColumnDef, flexRender, getCoreRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table';
import { useState } from 'react';

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    totalCount: number;
    limit: number;
    currentPage?: number;
    previousPage?: () => void;
    nextPage?: () => void;
    onLimitChange?: (newLimit: number) => void;
    searchTerm?: string;
    searchValue: string;
    onSearchChange: (value: string) => void;
    onRowClick?: (row: TData) => void;
    getRowHref?: (row: TData) => string;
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
    searchValue,
    onSearchChange,
    onRowClick,
    getRowHref,
}: DataTableProps<TData, TValue>) {
    // Don't use local page index state - we'll derive it from the server-side pagination
    const [localPageIndex, setLocalPageIndex] = useState(0);

    const table = useReactTable({
        data,
        columns,
        state: {
            globalFilter: searchValue,
            pagination: {
                pageIndex: localPageIndex,
                pageSize: limit,
            },
        },
        onPaginationChange: (updater) => {
            if (typeof updater === 'function') {
                setLocalPageIndex(localPageIndex);
            } else {
                setLocalPageIndex(updater.pageIndex);
            }
        },
        onGlobalFilterChange: onSearchChange,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });

    const totalPages = Math.max(1, Math.ceil(totalCount / limit));

    const previousPageHandler = () => {
        if (localPageIndex > 0) {
            setLocalPageIndex((prev) => Math.max(prev - 1, 0));
            table.previousPage();
            previousPage && previousPage();
        }
    };

    const nextPageHandler = () => {
        if (localPageIndex < totalPages - 1) {
            setLocalPageIndex((prev) => Math.min(prev + 1, totalPages - 1));
            table.nextPage();
            nextPage && nextPage();
        }
    };

    return (
        <div className="space-y-6">
            {/* Search & Add New */}
            <div className="mb-4 flex items-center justify-between">
                <div className="relative w-full max-w-md">
                    <Input
                        placeholder={searchTerm ?? 'Search...'}
                        value={searchValue}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="rounded-xl border border-blue-300 bg-white py-2 pr-4 pl-10 font-medium text-blue-700 shadow transition focus:border-blue-500 focus:bg-blue-50 focus:text-blue-900 focus:ring-2 focus:ring-blue-200"
                    />
                    <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-blue-400">
                        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                            <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M20 20l-3.5-3.5" />
                        </svg>
                    </span>
                </div>
                <Link
                    href={'/golden-homes/create'}
                    className="ml-4 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2 font-semibold text-white shadow transition hover:bg-blue-700"
                >
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    Add New
                </Link>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-lg">
                <div className="border-b border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-2">
                    <p className="flex items-center gap-1 text-xs font-medium text-blue-600">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" className="text-blue-500">
                            <path
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                            <path
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                            />
                        </svg>
                        Click any row to view details
                    </p>
                </div>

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
                                <tr
                                    key={row.id}
                                    className="cursor-pointer transition-all duration-200 hover:bg-blue-100 hover:shadow-md"
                                    onClick={() => onRowClick?.(row.original)}
                                >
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
                    onClick={previousPageHandler}
                    disabled={localPageIndex <= 0}
                    className="rounded-full border border-blue-300 bg-white px-5 py-2 font-semibold text-blue-600 shadow transition hover:bg-blue-100 disabled:opacity-50"
                >
                    ← Previous
                </Button>
                <span className="text-base font-semibold text-blue-700">
                    Page <span className="rounded bg-blue-200 px-2 py-1">{localPageIndex + 1}</span> of{' '}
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
                        {[10, 20, 30, 40, 50, 100].map((opt) => (
                            <option key={opt} value={opt}>
                                {opt}
                            </option>
                        ))}
                    </select>
                </div>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={nextPageHandler}
                    disabled={localPageIndex >= totalPages - 1}
                    className="rounded-full border border-blue-300 bg-white px-5 py-2 font-semibold text-blue-600 shadow transition hover:bg-blue-100 disabled:opacity-50"
                >
                    Next →
                </Button>
            </div>
        </div>
    );
}
