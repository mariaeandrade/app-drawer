import { View, Text, StyleSheet } from 'react-native';

export default function ConfigScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>👤</Text>
            <Text style={styles.text}>Tela Perfil</Text>
            <Text style={styles.subtitle}>Informações do Usuário</Text>
            <Text style={styles.perfil}> Maria Eduarda de Andrade</Text>
            <Text style={styles.perfil}> Terceiro Ano do Ensino Médio</Text>
            <Text style={styles.perfil}>Ensino Médio Técnico - Desenvolvimento de Sistemas</Text>
            <Text style={styles.perfil}> Apaixonada por tecnologia, inovação e desafios</Text>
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
        color: '#af1e1e',
    },
    subtitle: {
        fontSize: 16,
        color: '#64748b',
        marginTop: 8,
    },
});
