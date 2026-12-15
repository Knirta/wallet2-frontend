import { useId } from 'react';
import { Formik, Form } from 'formik';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/app/hooks';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import { BiSolidUserRectangle } from 'react-icons/bi';
import { MdEmail } from 'react-icons/md';
import { IoMdLock } from 'react-icons/io';
import Button from '@/components/ui/Button';
import FormInput from '@/components/ui/FormInput';
import { register } from '@/features/auth/state/operations.js';

const RegisterForm = () => {
  const nameFieldId = useId();
  const emailFieldId = useId();
  const passwordFieldId = useId();

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const initialValues = { name: '', email: '', password: '' };

  const registerSchema = Yup.object().shape({
    name: Yup.string()
      .min(2, "Ім'я занадто коротке!")
      .max(40, "Ім'я занадто довге!")
      .required("Обов'язкове поле!"),
    email: Yup.string()
      .email('Повинна бути коректна електронна пошта!')
      .required("Обов'язкове поле!"),
    password: Yup.string()
      .min(8, 'Пароль повинен містити щонайменше 8 символів!')
      .matches(/[A-Z]/, 'Додайте хоча б одну велику літеру')
      .matches(/[0-9]/, 'Додайте хоча б одну цифру')
      .test(
        'no-cyrillic',
        'Кирилиця заборонена',
        val => !/[а-яА-ЯёЁіІїЇєЄ]/.test(val || ''),
      )
      .required("Обов'язкове поле!"),
  });

  const handleSubmit = async (values, actions) => {
    const resultAction = await dispatch(register(values));
    if (register.fulfilled.match(resultAction)) {
      actions.resetForm();
      navigate('/register-success', { state: { email: values.email } });
    }
    if (register.rejected.match(resultAction)) {
      const error = resultAction.payload;
      if (error === 'Не вдалося надіслати лист для підтвердження реєстрації') {
        toast.success(
          'Рестрація успішна! Але виникли труднощі з відправкою листа для підтвердження. Ви можете спробувати надіслати його повторно з сторінки успішної реєстрації.',
          { duration: 6000 },
        );
        navigate('/register-success', { state: { email: values.email } });
      } else {
        toast.error(error);
      }
    }
    actions.setSubmitting(false);
  };

  return (
    <div className="w-full min-w-70 max-md:max-w-md">
      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        validationSchema={registerSchema}
      >
        {({ isSubmitting }) => (
          <Form className="mt-12 flex flex-col gap-8 bg-white/30 backdrop-blur-md">
            <FormInput
              type="text"
              name="name"
              id={nameFieldId}
              placeholder="Ваше ім'я"
              aria-label="Ім'я користувача"
              icon={BiSolidUserRectangle}
            />
            <FormInput
              type="email"
              name="email"
              id={emailFieldId}
              placeholder="Email"
              aria-label="Електронна пошта"
              icon={MdEmail}
            />
            <FormInput
              type="password"
              name="password"
              id={passwordFieldId}
              placeholder="Пароль"
              aria-label="Пароль"
              icon={IoMdLock}
            />
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-75"
            >
              {isSubmitting && (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
              )}
              {isSubmitting ? 'Завантаження...' : 'Реєстрація'}
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default RegisterForm;
