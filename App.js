import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import HomeScreen from './src/screens/HomeScreen';
import PerfilScreen from './src/screens/PerfilScreen';
import TarefaScreen from './src/screens/TarefaScreen';
import DisciplinaScreen from './src/screens/DisciplinaScreen';

const Drawer = createDrawerNavigator();

export default function App() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <NavigationContainer>
                <Drawer.Navigator
                    initialRouteName="Home"
                    screenOptions={{
                        headerStyle: {
                            backgroundColor: '#af1e1e',
                        },
                        headerTintColor: '#fff',
                        headerTitleStyle: {
                            fontWeight: 'bold',
                        },
                        drawerActiveTintColor: '#af1e1e',
                        drawerActiveBackgroundColor: '#DBEAFE',
                        drawerInactiveTintColor: '#334155',

                        drawerLabelStyle: {
                            fontSize: 16,
                            fontWeight: '500',
                        },
                    }}>
                    <Drawer.Screen name="Home" component={HomeScreen} />
                    <Drawer.Screen name="Perfil" component={PerfilScreen} />
                    <Drawer.Screen name="Tarefas" component={TarefaScreen} />
                    <Drawer.Screen name="Disciplina" component={DisciplinaScreen} />
                </Drawer.Navigator>
            </NavigationContainer>
        </GestureHandlerRootView>
    );
}
