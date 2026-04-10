import { View, Text, StyleSheet } from 'react-native';

export default function ConfigScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>📚</Text>
            <Text style={styles.text}>Tela Disciplinas</Text>
            <Text style={styles.subtitle}>Conheça as disciplinas disponiveis!</Text>
            <Text style={styles.matematica}>Matemática 🔢</Text>
            <Text style={styles.portugues}>Português📖</Text>
            <Text style={styles.banco}>Banco de Dados 👩‍💻</Text>
            <Text style={styles.react}> React Native 📱</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F0F4FF',
    },
    emoji: {
        fontSize: 48,
        marginBottom: 12,
    },
    text: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1e40af',
    },
    subtitle: {
        fontSize: 16,
        color: '#64748b',
        marginTop: 8,
    },
    matematica: {
        fontSize: 20,
        color: '#af1e1e',
        marginTop: 8,
    },
    portugues: {
        fontSize: 20,
        color: '#ff0000',
        marginTop: 8,
    },
    banco: {
        fontSize: 20,
        color: '#00ff4c',
        marginTop: 8,
    },
    react: {
        fontSize: 20,
        color: '#d9ff00',
        marginTop: 8,
    },
});
