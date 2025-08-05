import React from 'react';
import { Controller, FieldErrors, FieldValues, Path } from 'react-hook-form';
import {
  KeyboardType,
  Text,
  TextInput,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import styles from './styles';

interface InputFieldProps<T extends FieldValues> {
  control: any;
  name: Path<T>;
  placeholder?: string;
  label?: string;
  errors: FieldErrors<T>;
  keyboardType?: KeyboardType;
  multiline?: boolean;
  style?: ViewStyle;
  inputStyle?: TextStyle;
}

const FormInput = <T extends FieldValues>({
  control,
  name,
  placeholder,
  label,
  errors,
  keyboardType = 'default',
  multiline = false,
  style,
  inputStyle,
}: InputFieldProps<T>) => {
  return (
    <View style={style}>
      {label && <Text style={styles.label}>{label}</Text>}
      <Controller
        control={control}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder={placeholder}
            placeholderTextColor={'#ccc'}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            keyboardType={keyboardType}
            multiline={multiline}
            style={[
              {
                backgroundColor: '#f8f9fa',
                padding: 16,
                borderRadius: 12,
                fontSize: 16,
                color: '#1a1a1a',
              },
              inputStyle,
            ]}
          />
        )}
        name={name}
      />
      {errors[name] && (
        <Text style={{ color: 'red' }}>{errors[name]?.message}</Text>
      )}
    </View>
  );
};

export default React.memo(FormInput);
