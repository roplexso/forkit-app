// constants/recipes.ts

export type Recipe = {
	id: string
	title: string
	description: string
	image: string
	time: string
	servings: number
	difficulty: 'Easy' | 'Medium' | 'Hard'
	category: string
	ingredients: string[]
	steps: string[]
}

export const recipes: Recipe[] = [
	{
		id: '1',
		title: 'Creamy Pasta Carbonara',
		description:
			'A classic Italian pasta dish with a rich, creamy egg and cheese sauce.',
		image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800',
		time: '25 mins',
		servings: 2,
		difficulty: 'Medium',
		category: 'Italian',
		ingredients: [
			'200g spaghetti',
			'100g pancetta or bacon',
			'2 large eggs',
			'50g Parmesan cheese, grated',
			'2 cloves garlic',
			'Salt and black pepper',
		],
		steps: [
			'Cook spaghetti in salted boiling water until al dente.',
			'Fry pancetta with garlic in a pan until crispy.',
			'Whisk eggs with grated Parmesan in a bowl.',
			'Remove pan from heat, add drained pasta and toss well.',
			'Pour egg mixture over pasta, tossing quickly to coat.',
			'Season with black pepper and serve immediately.',
		],
	},
	{
		id: '2',
		title: 'Avocado Toast',
		description: 'Simple, nutritious and delicious breakfast ready in minutes.',
		image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=800',
		time: '10 mins',
		servings: 1,
		difficulty: 'Easy',
		category: 'Breakfast',
		ingredients: [
			'2 slices sourdough bread',
			'1 ripe avocado',
			'1 lemon, juiced',
			'2 eggs (optional)',
			'Chilli flakes',
			'Salt and pepper',
		],
		steps: [
			'Toast the sourdough slices until golden and crispy.',
			'Halve the avocado and scoop flesh into a bowl.',
			'Mash avocado with lemon juice, salt and pepper.',
			'Spread generously onto toast.',
			'Top with chilli flakes and a poached egg if desired.',
		],
	},
	{
		id: '3',
		title: 'Chicken Tikka Masala',
		description:
			'A beloved curry with tender chicken in a spiced tomato cream sauce.',
		image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800',
		time: '45 mins',
		servings: 4,
		difficulty: 'Medium',
		category: 'Indian',
		ingredients: [
			'600g chicken breast, cubed',
			'400ml coconut cream',
			'400g tinned tomatoes',
			'2 tbsp tikka masala paste',
			'1 onion, diced',
			'Fresh coriander to serve',
		],
		steps: [
			'Marinate chicken in tikka paste for at least 30 minutes.',
			'Fry onion in oil until soft and golden.',
			'Add marinated chicken and cook until sealed.',
			'Pour in tinned tomatoes and simmer for 15 minutes.',
			'Stir in coconut cream and cook for 10 more minutes.',
			'Serve with rice and fresh coriander.',
		],
	},
	{
		id: '4',
		title: 'Classic Beef Burger',
		description: 'Juicy homemade beef patties with all the classic toppings.',
		image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
		time: '30 mins',
		servings: 4,
		difficulty: 'Easy',
		category: 'American',
		ingredients: [
			'500g beef mince',
			'4 burger buns',
			'4 slices cheddar cheese',
			'Lettuce, tomato, onion',
			'2 tbsp Worcestershire sauce',
			'Salt and pepper',
		],
		steps: [
			'Mix beef mince with Worcestershire sauce, salt and pepper.',
			'Shape into 4 equal patties.',
			'Cook patties on a hot grill for 4 minutes each side.',
			'Add cheese on top in the last minute of cooking.',
			'Toast the buns lightly on the grill.',
			'Assemble with lettuce, tomato, onion and your favourite sauce.',
		],
	},
	{
		id: '5',
		title: 'Mango Smoothie Bowl',
		description:
			'A vibrant, tropical smoothie bowl packed with fresh fruit and crunch.',
		image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=800',
		time: '10 mins',
		servings: 1,
		difficulty: 'Easy',
		category: 'Breakfast',
		ingredients: [
			'2 frozen mangoes, cubed',
			'1 banana',
			'100ml coconut milk',
			'Granola, for topping',
			'Fresh berries, for topping',
			'Honey to drizzle',
		],
		steps: [
			'Blend frozen mango and banana with coconut milk until thick and smooth.',
			'Pour into a bowl — it should be thicker than a drinkable smoothie.',
			'Top with granola, fresh berries and a drizzle of honey.',
			'Serve immediately.',
		],
	},
	{
		id: '6',
		title: 'Mushroom Risotto',
		description:
			'Creamy, comforting Italian risotto with earthy mixed mushrooms.',
		image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800',
		time: '40 mins',
		servings: 3,
		difficulty: 'Hard',
		category: 'Italian',
		ingredients: [
			'300g Arborio rice',
			'400g mixed mushrooms',
			'1L vegetable stock, warm',
			'1 onion, finely diced',
			'100ml white wine',
			'50g Parmesan, grated',
		],
		steps: [
			'Sauté onion in butter until translucent.',
			'Add Arborio rice and toast for 2 minutes.',
			'Pour in white wine and stir until absorbed.',
			'Add warm stock one ladle at a time, stirring constantly.',
			'Fry mushrooms separately and fold in halfway through cooking.',
			'Finish with Parmesan, a knob of butter, and season to taste.',
		],
	},
]
