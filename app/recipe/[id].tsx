// app/recipe/[id].tsx
import { Ionicons } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import {
	Image,
	ScrollView,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from 'react-native'
import colours, { fonts } from '../../constants/colours'
import { recipes } from '../../constants/recipes'
import { useFavourites } from '../../context/FavouritesContext'

export default function RecipeDetailScreen() {
	const { id } = useLocalSearchParams()
	const router = useRouter()
	const { isFavourite, toggleFavourite } = useFavourites()

	// Find the recipe that matches the id in the URL
	const recipe = recipes.find((r) => r.id === id)

	// Safety check — if recipe not found, show a fallback
	if (!recipe) {
		return (
			<View style={styles.notFound}>
				<Text style={styles.notFoundText}>Recipe not found.</Text>
				<TouchableOpacity onPress={() => router.back()}>
					<Text style={styles.backLink}>Go Back</Text>
				</TouchableOpacity>
			</View>
		)
	}

	const favourited = isFavourite(recipe.id)

	const difficultyColour = {
		Easy: '#4CAF50',
		Medium: '#FF9800',
		Hard: '#F44336',
	}[recipe.difficulty]

	return (
		<ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
			{/* Hero Image */}
			<View style={styles.imageContainer}>
				<Image
					source={{ uri: recipe.image }}
					style={styles.image}
					resizeMode='cover'
				/>

				{/* Back Button — floating over the image */}
				<TouchableOpacity
					style={styles.backButton}
					onPress={() => router.back()}
				>
					<Ionicons name='arrow-back' size={22} color={colours.textDark} />
				</TouchableOpacity>
			</View>

			{/* Content */}
			<View style={styles.content}>
				{/* Title Row with Heart Button */}
				<View style={styles.titleRow}>
					<Text style={styles.title}>{recipe.title}</Text>
					<TouchableOpacity
						onPress={() => toggleFavourite(recipe.id)}
						style={styles.heartButton}
					>
						<Ionicons
							name={favourited ? 'heart' : 'heart-outline'}
							size={26}
							color={favourited ? colours.favourite : colours.textLight}
						/>
					</TouchableOpacity>
				</View>

				{/* Category + Difficulty */}
				<View style={styles.tagRow}>
					<View style={styles.categoryTag}>
						<Text style={styles.categoryText}>
							{recipe.category.toUpperCase()}
						</Text>
					</View>
					<View
						style={[
							styles.difficultyTag,
							{ backgroundColor: difficultyColour },
						]}
					>
						<Text style={styles.difficultyText}>{recipe.difficulty}</Text>
					</View>
				</View>

				{/* Description */}
				<Text style={styles.description}>{recipe.description}</Text>

				{/* Stats Row */}
				<View style={styles.statsRow}>
					<View style={styles.statItem}>
						<Ionicons name='time-outline' size={22} color={colours.primary} />
						<Text style={styles.statValue}>{recipe.time}</Text>
						<Text style={styles.statLabel}>Time</Text>
					</View>
					<View style={styles.statDivider} />
					<View style={styles.statItem}>
						<Ionicons name='people-outline' size={22} color={colours.primary} />
						<Text style={styles.statValue}>{recipe.servings}</Text>
						<Text style={styles.statLabel}>Servings</Text>
					</View>
					<View style={styles.statDivider} />
					<View style={styles.statItem}>
						<Ionicons
							name='bar-chart-outline'
							size={22}
							color={colours.primary}
						/>
						<Text style={styles.statValue}>{recipe.difficulty}</Text>
						<Text style={styles.statLabel}>Difficulty</Text>
					</View>
				</View>

				{/* Ingredients */}
				<Text style={styles.sectionTitle}>Ingredients</Text>
				{recipe.ingredients.map((ingredient, index) => (
					<View key={index} style={styles.ingredientRow}>
						<View style={styles.bullet} />
						<Text style={styles.ingredientText}>{ingredient}</Text>
					</View>
				))}

				{/* Steps */}
				<Text style={styles.sectionTitle}>Instructions</Text>
				{recipe.steps.map((step, index) => (
					<View key={index} style={styles.stepRow}>
						<View style={styles.stepNumber}>
							<Text style={styles.stepNumberText}>{index + 1}</Text>
						</View>
						<Text style={styles.stepText}>{step}</Text>
					</View>
				))}

				<View style={styles.bottomSpacer} />
			</View>
		</ScrollView>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: colours.background,
	},
	imageContainer: {
		position: 'relative',
	},
	image: {
		width: '100%',
		height: 280,
	},
	backButton: {
		position: 'absolute',
		top: 50,
		left: 16,
		backgroundColor: colours.white,
		borderRadius: 20,
		padding: 8,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.15,
		shadowRadius: 4,
		elevation: 4,
	},
	content: {
		padding: 16,
		paddingTop: 20,
	},
	titleRow: {
		flexDirection: 'row',
		alignItems: 'flex-start',
		justifyContent: 'space-between',
		marginBottom: 10,
	},
	title: {
		fontSize: 24,
		fontFamily: fonts.heading,
		color: colours.secondary,
		lineHeight: 32,
		flex: 1,
	},
	heartButton: {
		padding: 4,
		marginTop: 2,
	},
	tagRow: {
		flexDirection: 'row',
		gap: 8,
		marginBottom: 12,
	},
	categoryTag: {
		backgroundColor: colours.border,
		paddingHorizontal: 12,
		paddingVertical: 4,
		borderRadius: 20,
	},
	categoryText: {
		fontSize: 11,
		fontFamily: fonts.bodySemiBold,
		color: colours.primary,
		letterSpacing: 1,
	},
	difficultyTag: {
		paddingHorizontal: 12,
		paddingVertical: 4,
		borderRadius: 20,
	},
	difficultyText: {
		fontSize: 11,
		fontFamily: fonts.bodyBold,
		color: colours.white,
	},
	description: {
		fontSize: 14,
		fontFamily: fonts.body,
		color: colours.textLight,
		lineHeight: 22,
		marginBottom: 20,
	},
	statsRow: {
		flexDirection: 'row',
		backgroundColor: colours.card,
		borderRadius: 16,
		padding: 16,
		marginBottom: 24,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.06,
		shadowRadius: 4,
		elevation: 2,
	},
	statItem: {
		flex: 1,
		alignItems: 'center',
		gap: 4,
	},
	statValue: {
		fontSize: 13,
		fontFamily: fonts.bodyBold,
		color: colours.textDark,
	},
	statLabel: {
		fontSize: 11,
		fontFamily: fonts.body,
		color: colours.textLight,
	},
	statDivider: {
		width: 1,
		backgroundColor: colours.border,
		marginVertical: 4,
	},
	sectionTitle: {
		fontSize: 18,
		fontFamily: fonts.heading,
		color: colours.secondary,
		marginBottom: 12,
		marginTop: 8,
	},
	ingredientRow: {
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 10,
		gap: 10,
	},
	bullet: {
		width: 7,
		height: 7,
		borderRadius: 4,
		backgroundColor: colours.primary,
	},
	ingredientText: {
		fontSize: 14,
		fontFamily: fonts.body,
		color: colours.textDark,
		flex: 1,
	},
	stepRow: {
		flexDirection: 'row',
		marginBottom: 16,
		gap: 12,
	},
	stepNumber: {
		width: 28,
		height: 28,
		borderRadius: 14,
		backgroundColor: colours.primary,
		alignItems: 'center',
		justifyContent: 'center',
		marginTop: 1,
		flexShrink: 0,
	},
	stepNumberText: {
		color: colours.white,
		fontSize: 13,
		fontFamily: fonts.bodyBold,
	},
	stepText: {
		fontSize: 14,
		fontFamily: fonts.body,
		color: colours.textDark,
		lineHeight: 22,
		flex: 1,
	},
	bottomSpacer: {
		height: 40,
	},
	notFound: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: colours.background,
	},
	notFoundText: {
		fontSize: 16,
		fontFamily: fonts.body,
		color: colours.textDark,
		marginBottom: 12,
	},
	backLink: {
		fontFamily: fonts.bodyMedium,
		color: colours.primary,
		fontSize: 14,
	},
})
