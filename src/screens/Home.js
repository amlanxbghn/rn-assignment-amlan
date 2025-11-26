import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import CounterDisplay from '../components/CounterDisplay';

const Home = () => {
    const [count, setCount] = useState(0);

    const increment = () => setCount(prev => prev + 1);
    const decrement = () => setCount(prev => prev - 1);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Counter App</Text>

                <CounterDisplay count={count} />

                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={[styles.button, styles.decrementButton]} onPress={decrement}>
                        <Text style={styles.buttonText}>-</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.button, styles.incrementButton]} onPress={increment}>
                        <Text style={styles.buttonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 40,
        color: '#555',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        maxWidth: 300,
        marginTop: 40,
    },
    button: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    incrementButton: {
        backgroundColor: '#4CAF50',
    },
    decrementButton: {
        backgroundColor: '#F44336',
    },
    buttonText: {
        fontSize: 40,
        color: 'white',
        fontWeight: 'bold',
    },
});

export default Home;
