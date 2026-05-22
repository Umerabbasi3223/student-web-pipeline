import { useState, useCallback } from 'react';

const useForm = (initialState = {}, validateFn = null) => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  }, [errors]);

  // Set form data (useful for editing)
  const setFormValues = useCallback((values) => {
    setFormData(values);
  }, []);

  // Reset form to initial state
  const resetForm = useCallback(() => {
    setFormData(initialState);
    setErrors({});
    setIsSubmitting(false);
  }, [initialState]);

  // Validate form
  const validateForm = useCallback(() => {
    if (!validateFn) return true;
    
    const validationErrors = validateFn(formData);
    setErrors(validationErrors);
    
    return Object.keys(validationErrors).length === 0;
  }, [formData, validateFn]);

  // Handle form submission
  const handleSubmit = useCallback((submitFn) => async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (validateForm()) {
      try {
        await submitFn(formData);
        resetForm();
      } catch (error) {
        console.error('Form submission error:', error);
      
      }
    }
    
    setIsSubmitting(false);
  }, [formData, validateForm, resetForm]);

  return {
    formData,
    errors,
    isSubmitting,
    handleChange,
    setFormValues,
    resetForm,
    handleSubmit,
    validateForm
  };
};

export default useForm;