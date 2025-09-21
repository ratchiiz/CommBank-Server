import axios from 'axios';

const API_URL = '/api/goals';

export const getGoals = async () => {
  const { data } = await axios.get(API_URL);
  return data;
};

export const addGoal = async (goal) => {
  const { data } = await axios.post(API_URL, goal);
  return data;
};

export const updateGoal = async (goal) => {
  const { data } = await axios.put(`${API_URL}/${goal._id}`, goal);
  return data;
};

/**
 * NEW FUNCTION: Updates only the icon for a specific goal.
 */
export const updateGoalIcon = async (goalId, icon) => {
  const { data } = await axios.put(`${API_URL}/${goalId}`, { icon });
  return data;
};