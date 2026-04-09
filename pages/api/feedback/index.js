import path from 'path';
import fs from 'node:fs';

export const getPath = () => {
  const pathName = path.join(process.cwd(), 'data', 'feedback.json');
  return pathName;
};

export const getData = pathName => {
  const data = fs.readFileSync(pathName);
  const parsedData = JSON.parse(data);
  return parsedData;
};

const handler = (req, res) => {
  if (req.method == 'POST') {
    const { email, text } = req.body;

    const newFeedback = {
      id: new Date().toISOString(),
      email,
      text,
    };

    const pathName = getPath();
    const data = getData(pathName) || [];
    data.push(newFeedback);
    fs.writeFileSync(pathName, JSON.stringify(data));

    res.status(200).json({ message: 'Feedback is received', data: newFeedback });
  } else {
    const pathName = getPath();
    const data = getData(pathName) || [];
    res.status(200).json({ message: 'All feedbacks', data });
  }
};

export default handler;
