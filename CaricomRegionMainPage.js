import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Card } from 'react-native-elements';
import StorageManager from './StorageManager';

const { width } = Dimensions.get('window');

// Sample CARICOM destinations data
const caricomDestinations = {
  west: [
    { id: 1, name: 'Jamaica', flag: '🇯🇲', description: 'Discover beautiful beaches and vibrant culture' },
    { id: 2, name: 'Bahamas', flag: '🇧🇸', description: 'Paradise islands with crystal clear waters' },
    { id: 3, name: 'Haiti', flag: '🇭🇹', description: 'Rich history and stunning mountain landscapes' },
    { id: 4, name: 'Trinidad & Tobago', flag: '🇹🇹', description: 'Carnival capital of the Caribbean' },
  ],
  east: [
    { id: 5, name: 'Barbados', flag: '🇧🇧', description: 'Sophisticated island with rum heritage' },
    { id: 6, name: 'Antigua & Barbuda', flag: '🇦🇬', description: '365 beaches to explore' },
    { id: 7, name: 'Dominica', flag: '🇩🇲', description: 'Nature island with pristine rainforests' },
    { id: 8, name: 'Grenada', flag: '🇬🇩', description: 'Spice island with aromatic adventures' },
    { id: 9, name: 'St. Lucia', flag: '🇱🇨', description: 'Iconic pitons and luxury resorts' },
    { id: 10, name: 'St. Vincent', flag: '🇻🇨', description: 'Unspoiled beauty and sailing paradise' },
  ],
  mainland: [
    { id: 11, name: 'Belize', flag: '🇧🇿', description: 'Barrier reef and ancient Maya ruins' },
    { id: 12, name: 'Guyana', flag: '🇬🇾', description: 'Untamed wilderness and gold rush history' },
    { id: 13, name: 'Suriname', flag: '🇸🇷', description: 'Dutch colonial charm in South America' },
  ],
};

const CaricomRegionMainPage = ({ navigation }) => {
  const [selectedRegion, setSelectedRegion] = useState('west');
  const [searchHistory, setSearchHistory] = useState([]);

  useEffect(() => {
    loadSearchHistory();
  }, []);

  const loadSearchHistory = async () => {
    try {
      const history = await StorageManager.readRecentSearchesInfo();
      setSearchHistory(history);
    } catch (error) {
      console.error('Error loading search history:', error);
    }
  };

  const saveSearchHistory = async (destination) => {
    try {
      const newHistory = [destination, ...searchHistory.slice(0, 4)]; // Keep last 5
      await StorageManager.storeRecentSearchesInfo(newHistory);
      setSearchHistory(newHistory);
    } catch (error) {
      console.error('Error saving search history:', error);
    }
  };

  const handleDestinationPress = async (destination) => {
    await saveSearchHistory(destination.name);
    Alert.alert(
      `${destination.flag} ${destination.name}`,
      `${destination.description}\n\nWould you like to explore properties in ${destination.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Explore', onPress: () => console.log(`Exploring ${destination.name}`) },
      ]
    );
  };

  const renderRegionTabs = () => {
    const regions = [
      { key: 'west', label: 'West Caribbean', icon: '🌴' },
      { key: 'east', label: 'East Caribbean', icon: '🏝️' },
      { key: 'mainland', label: 'Mainland', icon: '🗺️' },
    ];

    return (
      <View style={styles.tabContainer}>
        {regions.map((region) => (
          <TouchableOpacity
            key={region.key}
            style={[
              styles.tab,
              selectedRegion === region.key && styles.activeTab,
            ]}
            onPress={() => setSelectedRegion(region.key)}
          >
            <Text style={styles.tabIcon}>{region.icon}</Text>
            <Text
              style={[
                styles.tabText,
                selectedRegion === region.key && styles.activeTabText,
              ]}
            >
              {region.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderDestinationGrid = () => {
    const destinations = caricomDestinations[selectedRegion] || [];

    return (
      <View style={styles.gridContainer}>
        {destinations.map((destination) => (
          <TouchableOpacity
            key={destination.id}
            style={styles.destinationCard}
            onPress={() => handleDestinationPress(destination)}
          >
            <Card containerStyle={styles.cardStyle}>
              <View style={styles.cardContent}>
                <Text style={styles.flagText}>{destination.flag}</Text>
                <Text style={styles.destinationName}>{destination.name}</Text>
                <Text style={styles.destinationDescription} numberOfLines={2}>
                  {destination.description}
                </Text>
              </View>
            </Card>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderSearchHistory = () => {
    if (searchHistory.length === 0) return null;

    return (
      <View style={styles.historyContainer}>
        <Text style={styles.historyTitle}>Recent Searches</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {searchHistory.map((search, index) => (
            <TouchableOpacity
              key={index}
              style={styles.historyItem}
              onPress={() => console.log(`Search: ${search}`)}
            >
              <Text style={styles.historyText}>{search}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🌴 CARICOM Explorer</Text>
          <Text style={styles.headerSubtitle}>Discover Caribbean Paradise</Text>
        </View>

        {/* Region Tabs */}
        {renderRegionTabs()}

        {/* Destination Grid */}
        {renderDestinationGrid()}

        {/* Search History */}
        {renderSearchHistory()}

        {/* Storage Demo Section */}
        <View style={styles.demoContainer}>
          <Text style={styles.demoTitle}>Storage Demo</Text>
          <TouchableOpacity
            style={styles.demoButton}
            onPress={async () => {
              const keys = await StorageManager.getAllKeys();
              Alert.alert('Storage Keys', keys.join('\n') || 'No keys found');
            }}
          >
            <Text style={styles.demoButtonText}>Show Storage Keys</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.demoButton, styles.clearButton]}
            onPress={async () => {
              await StorageManager.clearData();
              setSearchHistory([]);
              Alert.alert('Storage Cleared', 'All data has been cleared');
            }}
          >
            <Text style={styles.demoButtonText}>Clear Storage</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#2196F3',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  tab: {
    flex: 1,
    padding: 15,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#2196F3',
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 5,
  },
  tabText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  activeTabText: {
    color: '#2196F3',
    fontWeight: 'bold',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    justifyContent: 'space-between',
  },
  destinationCard: {
    width: (width - 30) / 2,
    marginBottom: 10,
  },
  cardStyle: {
    borderRadius: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardContent: {
    alignItems: 'center',
    padding: 10,
  },
  flagText: {
    fontSize: 30,
    marginBottom: 8,
  },
  destinationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    textAlign: 'center',
  },
  destinationDescription: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 16,
  },
  historyContainer: {
    padding: 15,
    backgroundColor: 'white',
    marginTop: 10,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  historyItem: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
  },
  historyText: {
    fontSize: 12,
    color: '#666',
  },
  demoContainer: {
    padding: 20,
    backgroundColor: 'white',
    marginTop: 10,
  },
  demoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  demoButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  clearButton: {
    backgroundColor: '#f44336',
  },
  demoButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default CaricomRegionMainPage;