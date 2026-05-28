// app/index.tsx
import { useState } from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import CategoryFilter from '../components/CategoryFilter'
import RecipeCard from '../components/RecipeCard'
import SearchBar from '../components/SearchBar'
import colours, { fonts } from '../constants/colours'
import { recipes } from '../constants/recipes'

export default function HomeScreen() {
	const [searchQuery, setSearchQuery] = useState('')
	const [selectedCategory, setSelectedCategory] = useState('All')

	const filteredRecipes = recipes.filter((recipe) => {
		const query = searchQuery.toLowerCase().trim()
		const matchesSearch =
			query === '' ||
			recipe.title.toLowerCase().includes(query) ||
			recipe.category.toLowerCase().includes(query) ||
			recipe.description.toLowerCase().includes(query)

		const matchesCategory =
			selectedCategory === 'All' || recipe.category === selectedCategory

		return matchesSearch && matchesCategory
	})

	return (
		<View style={styles.container}>
			<FlatList
				data={filteredRecipes}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => <RecipeCard recipe={item} />}
				contentContainerStyle={styles.list}
				showsVerticalScrollIndicator={false}
				keyboardShouldPersistTaps='handled'
				ListHeaderComponent={
					<View>
						{/* Greeting Header */}
						<View style={styles.header}>
							<Text style={styles.greeting}>Hello, Chef! 👋</Text>
							<Text style={styles.subtitle}>What are you cooking today?</Text>
						</View>

						{/* Search Bar */}
						<SearchBar
							value={searchQuery}
							onChangeText={(text) => {
								setSearchQuery(text)
								setSelectedCategory('All')
							}}
						/>

						{/* Category Chips */}
						<CategoryFilter
							selected={selectedCategory}
							onSelect={(cat) => {
								setSelectedCategory(cat)
								setSearchQuery('')
							}}
						/>

						{/* Result count */}
						{(searchQuery.length > 0 || selectedCategory !== 'All') && (
							<Text style={styles.resultCount}>
								{filteredRecipes.length}{' '}
								{filteredRecipes.length === 1 ? 'recipe' : 'recipes'} found
							</Text>
						)}
					</View>
				}
				ListEmptyComponent={
					<View style={styles.empty}>
						<Text style={styles.emptyTitle}>No recipes found</Text>
						<Text style={styles.emptySubtitle}>
							Try a different search or category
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
		paddingTop: 20,
		paddingBottom: 12,
	},
	greeting: {
		fontSize: 28,
		fontFamily: fonts.heading,
		color: colours.secondary,
	},
	subtitle: {
		fontSize: 14,
		fontFamily: fonts.body,
		color: colours.textLight,
		marginTop: 4,
	},
	resultCount: {
		fontSize: 13,
		fontFamily: fonts.body,
		color: colours.textLight,
		paddingHorizontal: 16,
		paddingVertical: 6,
		fontStyle: 'italic',
	},
	empty: {
		alignItems: 'center',
		paddingTop: 60,
		gap: 10,
	},
	emptyTitle: {
		fontSize: 18,
		fontFamily: fonts.bodyBold,
		color: colours.secondary,
	},
	emptySubtitle: {
		fontSize: 13,
		fontFamily: fonts.body,
		color: colours.textLight,
		textAlign: 'center',
		paddingHorizontal: 32,
	},
})
