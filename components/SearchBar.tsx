// components/SearchBar.tsx
import { Ionicons } from '@expo/vector-icons'
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native'
import colours from '../constants/colours'

type Props = {
	value: string
	onChangeText: (text: string) => void
	placeholder?: string
}

export default function SearchBar({ value, onChangeText, placeholder }: Props) {
	return (
		<View style={styles.container}>
			{/* Search Icon */}
			<Ionicons
				name='search-outline'
				size={18}
				color={colours.textLight}
				style={styles.searchIcon}
			/>

			{/* Text Input */}
			<TextInput
				style={styles.input}
				value={value}
				onChangeText={onChangeText}
				placeholder={placeholder ?? 'Search recipes...'}
				placeholderTextColor={colours.textLight}
				returnKeyType='search'
				clearButtonMode='never'
				autoCorrect={false}
				autoCapitalize='none'
			/>

			{/* Clear Button — only shows when there is text */}
			{value.length > 0 && (
				<TouchableOpacity onPress={() => onChangeText('')}>
					<Ionicons name='close-circle' size={18} color={colours.textLight} />
				</TouchableOpacity>
			)}
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: colours.card,
		borderRadius: 12,
		marginHorizontal: 16,
		marginBottom: 8,
		paddingHorizontal: 12,
		paddingVertical: 10,
		borderWidth: 1,
		borderColor: colours.border,
		gap: 8,
	},
	searchIcon: {
		flexShrink: 0,
	},
	input: {
		flex: 1,
		fontSize: 14,
		color: colours.textDark,
		padding: 0, // removes default Android padding
		margin: 0, // removes default Android margin
	},
})
