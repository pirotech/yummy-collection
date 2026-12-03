import { z } from 'zod'
import type { Recipe, RecipeInput } from '../api/recipeApi'

const ingredientSchema = z.object({
  raw: z.string().trim().min(1, 'Заполните строку или удалите её')
})

function isHttpUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value)
    return protocol === 'http:' || protocol === 'https:'
  } catch {
    return false
  }
}

export const recipeFormSchema = z.object({
  title: z.string().trim().min(1, 'Введите название'),
  imageUrl: z
    .string()
    .trim()
    .refine((v) => v === '' || isHttpUrl(v), 'Нужна ссылка вида https://…'),
  servings: z.string().trim().max(100, 'Не больше 100 символов'),
  totalTimeMinutes: z
    .string()
    .trim()
    .regex(/^\d{0,6}$/, 'Целое число минут, до 6 цифр'),
  ingredients: z.array(ingredientSchema),
  steps: z.array(
    z.object({
      text: z.string().trim().min(1, 'Опишите шаг или удалите его'),
      imageUrl: z.string() // в форме не редактируется, едет скрытым полем
    })
  )
})

export type RecipeFormValues = z.infer<typeof recipeFormSchema>

export function toFormValues(recipe: Recipe): RecipeFormValues {
  return {
    title: recipe.title,
    imageUrl: recipe.imageUrl ?? '',
    servings: recipe.servings ?? '',
    totalTimeMinutes: recipe.totalTimeMinutes?.toString() ?? '',
    ingredients: recipe.ingredients.map((i) => ({ raw: i.raw })),
    steps: recipe.steps.map((s) => ({
      text: s.text,
      imageUrl: s.imageUrl ?? ''
    }))
  }
}

export const newRecipeFormSchema = recipeFormSchema.extend({
  ingredients: z.array(ingredientSchema).min(1, 'Добавьте хотя бы один ингредиент')
})

// Значения для пустой формы: по одной пустой строке ингредиента и шага
export const emptyFormValues: RecipeFormValues = {
  title: '',
  imageUrl: '',
  servings: '',
  totalTimeMinutes: '',
  ingredients: [{ raw: '' }],
  steps: [{ text: '', imageUrl: '' }]
}

export function toRecipeInput(values: RecipeFormValues): RecipeInput {
  return {
    title: values.title,
    imageUrl: values.imageUrl || null,
    servings: values.servings || null,
    totalTimeMinutes: values.totalTimeMinutes === '' ? null : Number(values.totalTimeMinutes),
    ingredients: values.ingredients.map(({ raw }) => ({ raw })),
    steps: values.steps.map((s) => ({
      text: s.text,
      imageUrl: s.imageUrl || null
    }))
  }
}
