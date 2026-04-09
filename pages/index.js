import { useRef, useState } from 'react';
import { getAllFeedBacks, saveFeedback } from '../services/apis/feedback';

function HomePage() {
  const emailRef = useRef(null);
  const feedbackRef = useRef(null);

  const [feedbacks, setFeedbacks] = useState([]);

  const handleSubmit = async event => {
    event.preventDefault();
    const response = await saveFeedback({
      email: emailRef.current.value,
      text: feedbackRef.current.value,
    });
    console.log(response);
  };

  const handleShowFeedBack = async () => {
    const response = await getAllFeedBacks();
    setFeedbacks(response.data);
  };

  return (
    <div>
      <h1>The Home Page</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Enter Your Email</label>
          <input id="email" ref={emailRef} />
        </div>
        <div>
          <label htmlFor="feedback">Enter Your Feedback</label>
          <textarea id="feedback" ref={feedbackRef} />
        </div>
        <button>Submit</button>
      </form>
      <button onClick={handleShowFeedBack}>Load all feedbacks</button>
      <ul>
        {feedbacks.map(feedback => (
          <li key={feedback.id}>{feedback.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default HomePage;
