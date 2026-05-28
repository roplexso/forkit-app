// components/RecipeCard.tsx
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import colours, { fonts } from '../constants/colours'
import { Recipe } from '../constants/recipes'

type Props = {
	recipe: Recipe
}

export default function RecipeCard({ recipe }: Props) {
	const router = useRouter()

	const difficultyColour = {
		Easy: '#4CAF50',
		Medium: '#FF9800',
		Hard: '#F44336',
	}[recipe.difficulty]

	return (
		<TouchableOpacity
			style={styles.card}
			onPress={() => router.push(`/recipe/${recipe.id}`)}
			activeOpacity={0.92}
		>
			{/* Recipe Image */}
			<Image
				source={{ uri: recipe.image }}
				style={styles.image}
				resizeMode='cover'
			/>

			{/* Difficulty Badge */}
			<View style={[styles.badge, { backgroundColor: difficultyColour }]}>
				<Text style={styles.badgeText}>{recipe.difficulty}</Text>
			</View>

			{/* Card Content */}
			<View style={styles.content}>
				<Text style={styles.category}>{recipe.category.toUpperCase()}</Text>
				<Text style={styles.title} numberOfLines={1}>
					{recipe.title}
				</Text>
				<Text style={styles.description} numberOfLines={2}>
					{recipe.description}
				</Text>

				{/* Footer Row */}
				<View style={styles.footer}>
					<View style={styles.footerItem}>
						<Ionicons name='time-outline' size={14} color={colours.textLight} />
						<Text style={styles.footerText}>{recipe.time}</Text>
					</View>
					<View style={styles.footerItem}>
						<Ionicons
							name='people-outline'
							size={14}
							color={colours.textLight}
						/>
						<Text style={styles.footerText}>{recipe.servings} servings</Text>
					</View>
				</View>
			</View>
		</TouchableOpacity>
	)
}

// REPLACE the styles object at the bottom with this:
const styles = StyleSheet.create({
	card: {
		backgroundColor: colours.card,
		borderRadius: 16,
		marginHorizontal: 16,
		marginBottom: 16,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.08,
		shadowRadius: 8,
		elevation: 3,
		overflow: 'hidden',
	},
	image: {
		width: '100%',
		height: 200,
	},
	badge: {
		position: 'absolute',
		top: 12,
		right: 12,
		paddingHorizontal: 10,
		paddingVertical: 4,
		borderRadius: 20,
	},
	badgeText: {
		color: colours.white,
		fontSize: 11,
		fontFamily: fonts.bodyBold,
	},
	content: {
		padding: 14,
	},
	category: {
		fontSize: 11,
		fontFamily: fonts.bodySemiBold,
		color: colours.primary,
		letterSpacing: 1,
		marginBottom: 4,
	},
	title: {
		fontSize: 18,
		fontFamily: fonts.heading,
		color: colours.textDark,
		marginBottom: 6,
	},
	description: {
		fontSize: 13,
		fontFamily: fonts.body,
		color: colours.textLight,
		lineHeight: 19,
		marginBottom: 12,
	},
	footer: {
		flexDirection: 'row',
		gap: 16,
	},
	footerItem: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 4,
	},
	footerText: {
		fontSize: 12,
		fontFamily: fonts.body,
		color: colours.textLight,
	},
})
