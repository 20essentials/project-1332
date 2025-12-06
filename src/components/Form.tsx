'use client';
import { LoginUser } from '@/actions/form';
import { email_field_name, password_field_name } from '@/lib/const';
import '@/styles/Form.css';
import { toast } from 'sonner';

export function Form() {
  return (
    <div className='form-container'>
      <p className='title'>Welcome back</p>
      <form
        className='form'
        action={async (formData: FormData) => {
          const result = await LoginUser(formData);
          toast.info('This is just a project to practice.');
          if (result.success) {
            const { email, password } = result.data;
            toast(<pre>{JSON.stringify({ email, password }, null, 2)}</pre>);
            toast.success('User Login Correctly!');
            return;
          }
          toast.error(result.message);
        }}
      >
        <input
          name={email_field_name}
          className='input'
          placeholder='Email'
          type='email'
          required
        />
        <input
          name={password_field_name}
          type='password'
          className='input'
          placeholder='Password'
          required
        />
        <button className='form-btn'>Log in</button>
      </form>
    </div>
  );
}
