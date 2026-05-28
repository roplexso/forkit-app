// app/_layout.tsx
import {
	Inter_400Regular,
	Inter_500Medium,
	Inter_600SemiBold,
	Inter_700Bold,
} from '@expo-google-fonts/inter'
import {
	PlayfairDisplay_400Regular,
	PlayfairDisplay_700Bold,
	useFonts,
} from '@expo-google-fonts/playfair-display'
import { Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import { ActivityIndicator, View } from 'react-native'
import colours from '../constants/colours'
import { FavouritesProvider } from '../context/FavouritesContext'

export default function RootLayout() {
	const [fontsLoaded] = useFonts({
		PlayfairDisplay_700Bold,
		PlayfairDisplay_400Regular,
		Inter_400Regular,
		Inter_500Medium,
		Inter_600SemiBold,
		Inter_700Bold,
	})

	// Show a blank screen while fonts load (usually < 1 second)
	if (!fontsLoaded) {
		return (
			<View
				style={{
					flex: 1,
					justifyContent: 'center',
					alignItems: 'center',
					backgroundColor: colours.background,
				}}
			>
				<ActivityIndicator color={colours.primary} />
			</View>
		)
	}

	return (
		<FavouritesProvider>
			<Tabs
				screenOptions={{
					tabBarActiveTintColor: colours.tabActive,
					tabBarInactiveTintColor: colours.tabInactive,
					tabBarStyle: {
						backgroundColor: colours.white,
						borderTopColor: colours.border,
						borderTopWidth: 1,
						paddingBottom: 8,
						paddingTop: 8,
						height: 65,
					},
					tabBarLabelStyle: {
						fontFamily: 'Inter_500Medium',
						fontSize: 11,
					},
					headerStyle: {
						backgroundColor: colours.background,
					},
					headerTintColor: colours.secondary,
					headerTitleStyle: {
						fontFamily: 'PlayfairDisplay_700Bold',
						fontSize: 20,
					},
				}}
			>
				<Tabs.Screen
					name='index'
					options={{
						title: 'ForkIt',
						tabBarLabel: 'Recipes',
						tabBarIcon: ({ color, size }) => (
							<Ionicons name='restaurant-outline' color={color} size={size} />
						),
					}}
				/>
				<Tabs.Screen
					name='favourites'
					options={{
						title: 'Favourites',
						tabBarIcon: ({ color, size }) => (
							<Ionicons name='heart-outline' color={color} size={size} />
						),
					}}
				/>
				<Tabs.Screen name='recipe/[id]' options={{ href: null }} />
			</Tabs>
		</FavouritesProvider>
	)
}
