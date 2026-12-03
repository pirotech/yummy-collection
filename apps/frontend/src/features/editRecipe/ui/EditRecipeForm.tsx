import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'
import { ApiError } from '@/shared/api'
import { type Recipe, RecipeFormFields } from '@/entities/recipe'
import { Alert, AlertDescription } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import {
  recipeFormSchema,
  type RecipeFormValues,
  toFormValues,
  toRecipeInput
} from '@/entities/recipe/model/recipeForm'
import { useUpdateRecipe } from '../model/useUpdateRecipe'

type Props = {
  recipe: Recipe
  onSaved: () => void
  onCancel: () => void
}

export function EditRecipeForm({ recipe, onSaved, onCancel }: Props) {
  // defaultValues читаются ОДИН раз, при первом рендере. Форма — локальная копия:
  // если в фоне придут свежие данные, набранный текст не затрётся.
  const form = useForm<RecipeFormValues>({
    resolver: zodResolver(recipeFormSchema),
    defaultValues: toFormValues(recipe)
  })
  const {
    handleSubmit,
    formState: { isDirty }
  } = form

  const { mutate, isPending, error } = useUpdateRecipe(recipe.id)

  const onSubmit = handleSubmit((values) => {
    mutate(toRecipeInput(values), { onSuccess: onSaved })
  })

  const errorMessage =
    error instanceof ApiError && error.status === 404
      ? 'Рецепт не найден: возможно, его удалили на другом устройстве.'
      : error?.message

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="space-y-8" noValidate>
        <RecipeFormFields />
        {errorMessage && (
          <Alert variant="destructive">
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        )}
        <div className="flex gap-3 border-t pt-6">
          <Button type="submit" disabled={isPending || !isDirty}>
            {isPending ? 'Сохраняем…' : 'Сохранить'}
          </Button>
          <Button type="button" variant="outline" disabled={isPending} onClick={onCancel}>
            Отмена
          </Button>
        </div>
      </form>
    </FormProvider>
  )
}
