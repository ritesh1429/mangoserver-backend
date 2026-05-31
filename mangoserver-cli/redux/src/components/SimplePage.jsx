import React, { useMemo, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useGetDataQuery } from '../app/apiSlice';

export const SimplePage = () => {
  const { data, isLoading, error } = useGetDataQuery();
  const { register, handleSubmit } = useForm();

  const memoizedData = useMemo(() => data || [], [data]);

  const onSubmit = useCallback((formData) => {
    console.log(formData);
  }, []);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading data</div>;

  return (
    <div>
      <h1>Simple Page</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register('inputField')} />
        <button type="submit">Submit</button>
      </form>
      <ul>
        {memoizedData.map((item) => <li key={item.id}>{item.name}</li>)}
      </ul>
    </div>
  );
};