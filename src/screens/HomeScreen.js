import { View, Text, StyleSheet } from 'react-native';

export default function ConfigScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>🏠</Text>
            <Text style={styles.text}>Tela Home</Text>
            <Text style={styles.subtitle}>Bem-vindo ao app!</Text>
            <Text style={styles.proposta}> Aplicativo para ajudar alunos a acessarem informações importantes do dia a dia.
            </Text>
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
    proposta: {
        fontSize: 16,
        color: '#64748b',
        marginTop: 8,
    },
});
