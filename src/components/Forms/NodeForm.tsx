import React, { useEffect } from 'react';
import { useForm, type UseFormReturn, type FieldValues, type DefaultValues } from 'react-hook-form';

interface NodeFormProps<T extends FieldValues> {
    defaultValues: DefaultValues<T>;
    onSubmit: (data: T) => void;
    children: (methods: UseFormReturn<T>) => React.ReactNode;
    title: string;
}

export const NodeForm = <T extends FieldValues>({ defaultValues, onSubmit, children, title }: NodeFormProps<T>) => {
    const methods = useForm<T>({ defaultValues });

    // reset form when defaultValues (selected node data) changes
    useEffect(() => {
        methods.reset(defaultValues);
    }, [defaultValues, methods]);

    return (
        <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">{title}</h3>
                <button
                    type="submit"
                    className="px-3 py-1 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700"
                >
                    Save
                </button>
            </div>
            {children(methods)}
        </form>
    );
};
