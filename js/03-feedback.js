const refs = {
  feedbackForm: document.querySelector('.js-feedback-form'),
};

let formData = {
  username: '',
  email: '',
  message: '',
};

const fillFeedbackFormFields = () => {
  try {
    const formDataFromLS = JSON.parse(localStorage.getItem('feedback-form-state'));

    if (formDataFromLS === null) {
      return;
    }

    formData = formDataFromLS;

    const formDataFromLSKeys = Object.keys(formDataFromLS);

    formDataFromLSKeys.forEach(key => {
      refs.feedbackForm.elements[key].value = formDataFromLS[key];
    });
  } catch (err) {
    console.log(err);
  }
};

fillFeedbackFormFields();

const onFeedbackFormFieldChange = ({ target: formFieldEl }) => {
  try {
    // const formFieldEl = event.target;
    // const { target: formFieldEl } = event;

    const formFieldName = formFieldEl.name;
    const formFieldValue = formFieldEl.value;

    formData[formFieldName] = formFieldValue;

    localStorage.setItem('feedback-form-state', JSON.stringify(formData));
  } catch (err) {
    console.log(err);
  }
};

const onFeedbackFormSubmit = event => {
  event.preventDefault();

  const formDataValues = Object.values(formData);

  if (formDataValues.includes('')) {
    alert('Усі поля форми мають бути заповнені!');
    return;
  }

  console.log(formData);

  localStorage.removeItem('feedback-form-state');
  refs.feedbackForm.reset();
};

refs.feedbackForm.addEventListener('change', onFeedbackFormFieldChange);
refs.feedbackForm.addEventListener('submit', onFeedbackFormSubmit);
