// context/FavouritesContext.tsx
import AsyncStorage from '@react-native-async-storage/async-storage'
import {
	createContext,
	ReactNode,
	useContext,
	useEffect,
	useState,
} from 'react'

type FavouritesContextType = {
	favourites: string[]
	toggleFavourite: (id: string) => void
	isFavourite: (id: string) => boolean
}

const FavouritesContext = createContext<FavouritesContextType>({
	favourites: [],
	toggleFavourite: () => {},
	isFavourite: () => false,
})

const STORAGE_KEY = 'forkit_favourites'

export function FavouritesProvider({ children }: { children: ReactNode }) {
	const [favourites, setFavourites] = useState<string[]>([])

	useEffect(() => {
		loadFavourites()
	}, [])

	async function loadFavourites() {
		try {
			const stored = await AsyncStorage.getItem(STORAGE_KEY)
			if (stored !== null) {
				setFavourites(JSON.parse(stored))
			}
		} catch (error) {
			console.error('Failed to load favourites:', error)
		}
	}

	async function saveFavourites(updated: string[]) {
		try {
			await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
		} catch (error) {
			console.error('Failed to save favourites:', error)
		}
	}

	function toggleFavourite(id: string) {
		const updated = favourites.includes(id)
			? favourites.filter((fid) => fid !== id)
			: [...favourites, id]

		setFavourites(updated)
		saveFavourites(updated)
	}

	function isFavourite(id: string): boolean {
		return favourites.includes(id)
	}

	return (
		<FavouritesContext.Provider
			value={{ favourites, toggleFavourite, isFavourite }}
		>
			{children}
		</FavouritesContext.Provider>
	)
}

export function useFavourites() {
	return useContext(FavouritesContext)
}
