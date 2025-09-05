import AppLayout from '@/layouts/app-layout';

import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Posts',
        href: '/posts',
    },
];

export default function Posts({ posts }: { posts: Array<{ id: number; title: string; content: string; created_at: string; updated_at: string }> }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Posts" />
            <div className="container mx-auto p-4">
                <div className="mb-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Blog Posts</h1>
                    <Link href={'/posts/create'} className="rounded bg-gray-500 px-4 py-1 text-white hover:bg-gray-600">
                        Create Post
                    </Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full table-auto rounded-lg bg-white shadow-lg dark:bg-neutral-800">
                        <thead>
                            <tr className="bg-neutral-50 text-left dark:bg-neutral-700">
                                <th className="px-4 py-2 text-left">ID</th>
                                <th className="px-4 py-2 text-left">Title</th>
                                <th className="px-4 py-2 text-left">Content</th>
                                <th className="px-4 py-2 text-left">Updated At</th>
                                <th className="px-4 py-2 text-left">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {posts.map((post) => (
                                <tr
                                    key={post.id}
                                    className="border-b border-neutral-200 text-left align-middle transition-colors last:border-b-0 hover:bg-neutral-50 dark:border-neutral-700 dark:hover:bg-neutral-800"
                                >
                                    <td className="px-4 py-3 text-left align-middle">{post.id}</td>
                                    <td className="px-4 py-3 text-left align-middle font-semibold text-neutral-800 dark:text-neutral-100">
                                        {post.title}
                                    </td>
                                    <td className="px-4 py-3 text-left align-middle text-neutral-600 dark:text-neutral-300">{post.content}</td>
                                    <td className="px-4 py-3 text-left align-middle text-sm text-neutral-500 dark:text-neutral-400">
                                        {new Date(post.updated_at).toLocaleString()}
                                    </td>
                                    <td className="px-4 py-3 text-left align-middle">
                                        <div className="flex gap-2">
                                            <Link
                                                href={`/posts/${post.id}/edit`}
                                                className="inline-flex items-center rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white shadow hover:bg-blue-700 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                                            >
                                                Edit
                                            </Link>
                                            <Link
                                                href={`/posts/${post.id}`}
                                                method="delete"
                                                as="button"
                                                onClick={(e) => {
                                                    if (!confirm('Are you sure you want to delete this post?')) {
                                                        e.preventDefault();
                                                    }
                                                }}
                                                className="inline-flex items-center rounded-md bg-red-600 px-3 py-1 text-sm font-medium text-white shadow hover:bg-red-700 focus:ring-2 focus:ring-red-400 focus:outline-none"
                                            >
                                                Delete
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
