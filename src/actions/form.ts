'use server';
import { z, ZodError } from 'zod';
import { password_field_name, email_field_name } from '@/lib/const';

const schema = z.object({
  email: z.email(),
  password: z.string()
});

type LoginData = z.infer<typeof schema>;

export async function LoginUser(
  formData: FormData
): Promise<
  { success: true; data: LoginData } | { success: false; message: string }
> {
  const email = formData.get(email_field_name);
  const password = formData.get(password_field_name);

  try {
    const data = await schema.parseAsync({ email, password });

    return {
      success: true,
      data
    };
  } catch (err) {
    if (err instanceof ZodError) {
      return {
        success: false,
        message: err.issues.map(i => i.message).join(', ')
      };
    }

    return {
      success: false,
      message: 'Error inesperado'
    };
  }
}
