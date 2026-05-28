// components/CategoryFilter.tsx
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native'
import colours, { fonts } from '../constants/colours'

type Props = {
	selected: string
	onSelect: (category: string) => void
}

const CATEGORIES = [
	{ label: 'All', icon: '🍽️' },
	{ label: 'Italian', icon: '🍝' },
	{ label: 'Breakfast', icon: '🍳' },
	{ label: 'Indian', icon: '🍛' },
	{ label: 'American', icon: '🍔' },
]

export default function CategoryFilter({ selected, onSelect }: Props) {
	return (
		<ScrollView
			horizontal
			showsHorizontalScrollIndicator={false}
			contentContainerStyle={styles.container}
		>
			{CATEGORIES.map((cat) => {
				const isSelected = selected === cat.label
				return (
					<TouchableOpacity
						key={cat.label}
						style={[styles.chip, isSelected && styles.chipSelected]}
						onPress={() => onSelect(cat.label)}
						activeOpacity={0.75}
					>
						<Text style={styles.chipIcon}>{cat.icon}</Text>
						<Text
							style={[styles.chipLabel, isSelected && styles.chipLabelSelected]}
						>
							{cat.label}
						</Text>
					</TouchableOpacity>
				)
			})}
		</ScrollView>
	)
}

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: 16,
		paddingVertical: 8,
		gap: 8,
		flexDirection: 'row',
	},
	chip: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 6,
		paddingHorizontal: 14,
		paddingVertical: 8,
		borderRadius: 20,
		backgroundColor: colours.card,
		borderWidth: 1,
		borderColor: colours.border,
	},
	chipSelected: {
		backgroundColor: colours.primary,
		borderColor: colours.primary,
	},
	chipIcon: {
		fontSize: 14,
	},
	chipLabel: {
		fontSize: 13,
		fontFamily: fonts.bodyMedium,
		color: colours.textDark,
	},
	chipLabelSelected: {
		color: colours.white,
		fontFamily: fonts.bodySemiBold,
	},
})
