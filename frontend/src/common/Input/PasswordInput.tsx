    import { useState } from 'react';
    import type { FieldValues } from 'react-hook-form';
    import Input, { type InputProps } from '.';
    import CloseEyeSVG from '../../assets/close-eye.svg';
    import EyeSVG from '../../assets/eye.svg';

    type PasswordInputProps<TFormValues extends FieldValues> = Omit<
    InputProps<TFormValues>,
    'type' | 'icon' | 'onIconClick' | 'iconClassName'
    >;

    const PasswordInput = <TFormValues extends FieldValues>(
    props: PasswordInputProps<TFormValues>
    ) => {
    const [show, setShow] = useState(false);

    return (
        <div>
        <Input
            type={show ? 'text' : 'password'}
            icon={show ? EyeSVG : CloseEyeSVG}
            onIconClick={() => setShow(!show)}
            {...props}
        />
        </div>
    );
    };

    export default PasswordInput;
