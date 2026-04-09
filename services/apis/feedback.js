export const saveFeedback = async feedback => {
  const response = await fetch('http://localhost:3000/api/feedback', {
    method: 'POST',
    body: JSON.stringify({ ...feedback }),
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const data = await response.json();

  return data;
};

export const getAllFeedBacks = async () => {
  const response = await fetch('http://localhost:3000/api/feedback');
  const data = await response.json();

  return data;
};

export const getFeedbackById = async id => {
  const response = await fetch(`http://localhost:3000/api/feedback/${id}`);
  const data = await response.json();

  return data;
};
