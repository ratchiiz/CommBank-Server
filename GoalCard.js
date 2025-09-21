import 'emoji-mart/css/emoji-mart.css';
import { Picker } from 'emoji-mart';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateGoalIcon } from '../../lib/goals.api';
import { updateGoal as updateGoalAction } from '../../store/goals/goals.actions';
import styles from './GoalCard.module.scss';

export const GoalCard = ({ goal, onSelect }) => {
  const dispatch = useDispatch();
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const progress = Math.round((goal.currentAmount / goal.targetAmount) * 100);

  /**
   * Handles the emoji selection. It calls the API to persist the change
   * and then dispatches an action to update the Redux store.
   */
  const pickEmojiOnClick = async (emoji) => {
    try {
      const updatedGoal = await updateGoalIcon(goal._id, emoji.native);
      dispatch(updateGoalAction(updatedGoal));
      setShowEmojiPicker(false);
    } catch (error) {
      console.error('Failed to update icon:', error);
      setShowEmojiPicker(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleContainer}>
          <div className={styles.iconContainer}>
            <button className={styles.icon} onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
              {goal.icon || '🎯'}
            </button>
            {showEmojiPicker && (
              <div className={styles.emojiPicker}>
                <Picker onSelect={pickEmojiOnClick} set="apple" />
              </div>
            )}
          </div>
          <h3 className={styles.name} onClick={() => onSelect(goal)}>
            {goal.name}
          </h3>
        </div>
        <p className={styles.amount} onClick={() => onSelect(goal)}>
          ${goal.currentAmount} / ${goal.targetAmount}
        </p>
      </div>
      <div className={styles.progress} onClick={() => onSelect(goal)}>
        <div className={styles.progressBar} style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  );
};