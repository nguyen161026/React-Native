import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Pressable, Text, View, StyleSheet, StatusBar } from 'react-native';
import { DECKS } from './data/decks';
import DeckCard from './components/DeckCard';
import Flashcard from './components/Flashcard';
import ProgressBar from './components/ProgressBar';
import StudyControls from './components/StudyControls';
import ResultSummary from './components/ResultSummary';

export default function App() {
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [records, setRecords] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  const openDeck = (deck) => {
    setSelectedDeck(deck);
    setCurrentIndex(0);
    setIsFlipped(false);
    setRecords({});
    setIsCompleted(false);
  };

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex + 1 < selectedDeck.cards.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleMarkStatus = (status) => {
    const card = selectedDeck.cards[currentIndex];
    setRecords((prev) => ({ ...prev, [card.id]: status }));
    handleNext();
  };

  if (!selectedDeck) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.headerTitle}>FlashCardApp</Text>
          <Text style={styles.headerSub}>Chọn bộ từ vựng để bắt đầu luyện tập</Text>
          {DECKS.map((deck) => (
            <DeckCard key={deck.id} deck={deck} onPress={() => openDeck(deck)} />
          ))}
        </ScrollView>
      </SafeAreaView>
    );
  }

  const currentCard = selectedDeck.cards[currentIndex];
  const knownCount = Object.values(records).filter((v) => v === 'known').length;
  const reviewCount = Object.values(records).filter((v) => v === 'review').length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.studyWrapper}>
        <View style={styles.topBar}>
          <Pressable onPress={() => setSelectedDeck(null)}>
            <Text style={styles.backLink}>← Bộ từ vựng</Text>
          </Pressable>
          <Text style={styles.deckName}>{selectedDeck.title}</Text>
          <View style={{ width: 70 }} />
        </View>

        {isCompleted ? (
          <ResultSummary
            deckTitle={selectedDeck.title}
            total={selectedDeck.cards.length}
            knownCount={knownCount}
            reviewCount={reviewCount}
            onRestart={() => openDeck(selectedDeck)}
            onChooseDeck={() => setSelectedDeck(null)}
          />
        ) : (
          <>
            <ProgressBar currentIndex={currentIndex} total={selectedDeck.cards.length} />
            <Flashcard
              card={currentCard}
              isFlipped={isFlipped}
              onFlip={() => setIsFlipped((prev) => !prev)}
              status={records[currentCard.id]}
            />
            <StudyControls
              onPrev={handlePrev}
              onNext={handleNext}
              onMarkKnown={() => handleMarkStatus('known')}
              onMarkReview={() => handleMarkStatus('review')}
              canPrev={currentIndex > 0}
              isLastCard={currentIndex === selectedDeck.cards.length - 1}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { padding: 20 },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#0F172A' },
  headerSub: { fontSize: 15, color: '#64748B', marginTop: 4, marginBottom: 20 },
  studyWrapper: { flex: 1, padding: 20, justifyContent: 'center' },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  backLink: { fontSize: 14, fontWeight: '700', color: '#4F46E5', width: 80 },
  deckName: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
});