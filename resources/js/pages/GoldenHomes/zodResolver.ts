// Minimal zodResolver for react-hook-form
import { FieldValues, Resolver, ResolverResult } from 'react-hook-form';
import { ZodSchema } from 'zod';

export const zodResolver =
    (schema: ZodSchema): Resolver =>
    async (values: FieldValues): Promise<ResolverResult<FieldValues, FieldValues>> => {
        const result = schema.safeParse(values);
        if (result.success) {
            return { values: result.data as FieldValues, errors: {} };
        }
        const errors: Record<string, any> = {};
        for (const issue of result.error.issues) {
            const key = String(issue.path[0]);
            errors[key] = {
                type: issue.code,
                message: issue.message,
            };
        }
        return { values: {}, errors };
    };
