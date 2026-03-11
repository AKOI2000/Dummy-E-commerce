import { useState } from 'react';
import Button from '../../UI/Button';
import { useDispatch} from 'react-redux';
import { UpdateUser } from './userSlice';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

function CreateUser({animation}) {
  const [username, setUsername] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!username) return;
    dispatch(UpdateUser(username));
    navigate('/menu');
  }

  return (
    <motion.form onSubmit={handleSubmit} variants={animation}>
      <p>👋 Welcome! Please start by telling us your name:</p>

      <input
        type="text"
        placeholder="Your full name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <div>
        <Button visible={username !== ''} onclick={handleSubmit}>
          Start ordering
        </Button>
      </div>
    </motion.form>
  );
}

export default CreateUser;
