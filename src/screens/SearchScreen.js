import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function SearchScreen() {

    const [query, setQuery] = useState('');

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar backgroundColor="#fff" barStyle="dark-content" />

            {/* Search Bar */}
            <View style={styles.searchBarContainer}>
                <View style={styles.searchBar}>
                    <Icon name="search-outline" size={17} color="#999" style={{ marginRight: 7 }} />
                    <TextInput
                        placeholder="Search"
                        placeholderTextColor="#999"
                        style={styles.input}
                        value={query}
                        onChangeText={setQuery}
                        autoCapitalize="none"
                    />
                </View>
            </View>

            {/* Empty State */}
            <View style={styles.emptyState}>
                <Icon name="search-outline" size={60} color="#ddd" />
                <Text style={styles.emptyTitle}>Search</Text>
                <Text style={styles.emptySubtitle}>Search for people and places</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#fff' },
    searchBarContainer: {
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderBottomWidth: 0.5,
        borderColor: '#ddd',
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#efefef',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 9,
    },
    input: { flex: 1, fontSize: 15, color: '#000' },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyTitle: { fontSize: 20, fontWeight: 'bold', marginTop: 12, color: '#000' },
    emptySubtitle: { fontSize: 14, color: '#999', marginTop: 5 },
});