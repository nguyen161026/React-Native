import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_KEY = '@offline_note_app_notes_v1';
const DRAFT_KEY = '@offline_note_app_draft_v1';

export const loadNotes = async () => {
  const raw = await AsyncStorage.getItem(NOTES_KEY);
  return raw ? JSON.parse(raw) : [];
};

export const saveNotes = async (notes) => {
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
};

export const loadDraft = async () => {
  const raw = await AsyncStorage.getItem(DRAFT_KEY);
  return raw ? JSON.parse(raw) : null;
};

export const saveDraft = async (draft) => {
  await AsyncStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
};

export const clearDraft = async () => {
  await AsyncStorage.removeItem(DRAFT_KEY);
};