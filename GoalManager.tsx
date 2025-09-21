import 'emoji-mart/css/emoji-mart.css';
import { Picker } from 'emoji-mart';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Goal } from '../../models/Goal';
import { addGoal, updateGoal } from '../../store/goals/goals.actions';
import { Button } from '../Button/Button';
import { Input } from '../Input/Input';
import { Modal } from '../Modal/Modal';
import styles from './GoalManager.module.scss';

interface GoalManagerProps {
  goal?: Goal;
  show: boolean;
  onClose: () => void;
}

export const GoalManager: React.FC<GoalManagerProps> = ({ goal, show, onClose }) => {
  const dispatch = useDispatch();
  const [currentGoal, setCurrentGoal] = useState(goal);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  useEffect(() => {
    setCurrentGoal(goal);
  }, [goal]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCurrentGoal({
      ...currentGoal,
      [event.target.name]: event.target.value,
    });
  };

  const handleEmojiSelect = (emoji: any) => {
    setCurrentGoal({
      ...currentGoal,
      icon: emoji.native,
    });
    setShowEmojiPicker(false);
  };

  const handleSave = () => {
    if (currentGoal?._id) {
      dispatch(updateGoal(currentGoal));
    } else {
      dispatch(addGoal(currentGoal));
    }
    onClose();
  };

  return (
    <Modal show={show} onClose={onClose}>
      <div className={styles.container}>
        <h2>{currentGoal?._id ? 'Edit' : 'New'} Goal</h2>
        <div className={styles.emojiPickerContainer}>
          <button className={styles.emojiButton} onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
            {currentGoal?.icon ? currentGoal.icon : '😀'}
          </button>
          {showEmojiPicker && <Picker onSelect={handleEmojiSelect} set="apple" />}
        </div>
        <Input
          name="name"
          label="Name"
          value={currentGoal?.name}
          onChange={handleInputChange}
          className={styles.input}
        />
        <Input
          name="description"
          label="Description"
          value={currentGoal?.description}
          onChange={handleInputChange}
          className={styles.input}
        />
        <Input
          name="targetAmount"
          label="Target Amount"
          type="number"
          value={currentGoal?.targetAmount}
          onChange={handleInputChange}
          className={styles.input}
        />
        <Input
          name="targetDate"
          label="Target Date"
          type="date"
          value={new Date(currentGoal?.targetDate || '').toISOString().split('T')[0]}
          onChange={handleInputChange}
          className={styles.input}
        />
        <div className={styles.actions}>
          <Button onClick={handleSave}>Save</Button>
          <Button onClick={onClose} variant="secondary">
            Cancel
          </Button>
        </div>
      </div>
    </Modal>
  );
};