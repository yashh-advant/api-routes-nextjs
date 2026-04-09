import { getData, getPath } from '.';

const handler = (req, res) => {
  const { id } = req.query;
  const pathName = getPath();
  const feedbacks = getData(pathName);
  const requiredFeedback = feedbacks.find(feedback => feedback.id == id) || {};
  return res.status(200).json({ message: 'feedback fetched SuccessFully', data: requiredFeedback });
};

export default handler;
