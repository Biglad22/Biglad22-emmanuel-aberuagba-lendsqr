import React from 'react'
import { Button } from '../../components/ui/Button'
import { Link } from 'react-router-dom'
import { Input } from '../../components/ui/Input'
import useSignInService from '../../services/hooks/useSignInService'
import { Controller } from 'react-hook-form'

export default function SignInPage() {
  const { handleSubmission, control, formState } = useSignInService();

  return (
    <div className='space-y-s4 w-full'>
      <div className='space-y-s1 pb-s8'>
        <h1 className='text-4xl sm:text-5xl  font-roboto mb-s2 text-secondary'>
          Welcome.
        </h1>
        <h5 className='text-lg sm:text-xl font-roboto font-normal medium-emphasis-text'>
          Enter details to login
        </h5>
      </div>

      <form onSubmit={handleSubmission} className='space-y-s4'>
        <Controller
          control={control}
          name="email"
          render={({ field, fieldState }) => (
            <Input
              {...field}
              type='text'
              placeholder='Email'
              containerClass='rounded-md'
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field, fieldState }) => (
            <Input
              {...field}
              type='password'
              placeholder='Password'
              containerClass='rounded-md'
              error={fieldState.error?.message}
            />
          )}
        />

        <Link to="/auth/forgot-password" className='text-sm w-fit block sm:text-base uppercase font-semibold text-primary'>
          forgot password?
        </Link>

        <Button className='w-full' size='md' type='submit' rounded>
          log in
        </Button>
      </form>
    </div>
  )
}