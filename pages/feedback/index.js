import { getFeedbackById } from '../../services/apis/feedback';
import { getData, getPath } from '../api/feedback';
import { useState } from 'react';

function AllFeedbacks({ feedbacks }) {
  const [email, setEmail] = useState('');
  const handleClick = async id => {
    const feedbackDetails = await getFeedbackById(id);
    setEmail(feedbackDetails.data.email);
  };

  return (
    <div>
      {email && <p>{email}</p>}
      <ul>
        {feedbacks.map(feedback => (
          <li onClick={handleClick.bind(null, feedback.id)} key={feedback.id}>
            {feedback.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export const getStaticProps = async () => {
  const pathName = getPath();
  const data = getData(pathName);
  return {
    props: {
      feedbacks: data,
    },
  };
};

export default AllFeedbacks;
