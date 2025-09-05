import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import React from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Edit Post',
        href: '/post/edit',
    },
];

type PostFormData = {
    title: string;
    content: string;
};

export default function Edit({ post }: any) {
    const { data, setData, put, processing, reset } = useForm<PostFormData>({
        title: post.title,
        content: post.content,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/posts/${post.id}`, {
            onSuccess: () => {
                reset();
            },
        });
    };
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Post" />
            <div className="container ms-auto p-4">
                <div className="mb-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Edit Post</h1>
                    <Link href={'/posts'} className="rounded bg-gray-500 px-4 py-1 text-white hover:bg-gray-600">
                        Back to Posts
                    </Link>
                </div>
                <form onSubmit={submit} method="post">
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700" htmlFor="title">
                            Title
                        </label>
                        <input
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none sm:text-sm"
                            type="text"
                            id="title"
                            name="title"
                            value={data.title}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setData('title', e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700" htmlFor="content">
                            Content
                        </label>
                        <textarea
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none sm:text-sm"
                            id="content"
                            name="content"
                            value={data.content}
                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setData('content', e.target.value)}
                            rows={4}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <button type="submit" className="cursor-pointer rounded bg-gray-500 px-4 py-1 text-white hover:bg-gray-600">
                            {processing ? 'Updating...' : 'Update Post'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
