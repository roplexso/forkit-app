// app/favourites.tsx
import { Ionicons } from '@expo/vector-icons'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import RecipeCard from '../components/RecipeCard'
import colours, { fonts } from '../constants/colours'

import { recipes } from '../constants/recipes'
import { useFavourites } from '../context/FavouritesContext'

export default function FavouritesScreen() {
	const { favourites } = useFavourites()

	// Filter the full recipe list to only favourited ones
	const favouriteRecipes = recipes.filter((r) => favourites.includes(r.id))

	// Empty state — shown when no favourites saved yet
	if (favouriteRecipes.length === 0) {
		return (
			<View style={styles.empty}>
				<Ionicons name='heart-outline' size={64} color={colours.border} />
				<Text style={styles.emptyTitle}>No favourites yet</Text>
				<Text style={styles.emptySubtitle}>
					Tap the heart on any recipe to save it here
				</Text>
			</View>
		)
	}

	return (
		<View style={styles.container}>
			<FlatList
				data={favouriteRecipes}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => <RecipeCard recipe={item} />}
				contentContainerStyle={styles.list}
				showsVerticalScrollIndicator={false}
				ListHeaderComponent={
					<View style={styles.header}>
						<Text style={styles.headerText}>
							{favouriteRecipes.length}{' '}
							{favouriteRecipes.length === 1 ? 'Recipe' : 'Recipes'} saved
						</Text>
					</View>
				}
			/>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: colours.background,
	},
	list: {
		paddingTop: 8,
		paddingBottom: 32,
	},
	header: {
		paddingHorizontal: 16,
		paddingVertical: 16,
	},
	headerText: {
		fontSize: 14,
		fontFamily: fonts.bodyMedium,
		color: colours.textLight,
	},
	empty: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: colours.background,
		padding: 32,
		gap: 12,
	},
	emptyTitle: {
		fontSize: 20,
		fontFamily: fonts.heading,
		color: colours.secondary,
	},
	emptySubtitle: {
		fontSize: 14,
		fontFamily: fonts.body,
		color: colours.textLight,
		textAlign: 'center',
	},
})
