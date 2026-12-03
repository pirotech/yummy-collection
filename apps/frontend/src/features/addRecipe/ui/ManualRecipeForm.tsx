import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'
import {
  RecipeFormFields,
  emptyFormValues,
  newRecipeFormSchema,
  toRecipeInput,
  type Recipe,
  type RecipeFormValues
} from '@/entities/recipe'
import { Alert, AlertDescription } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { useAddManualRecipe } from '../model/useAddManualRecipe'

type Props = { onCreated: (recipe: Recipe) => void; onCancel: () => void }

export function ManualRecipeForm({ onCreated, onCancel }: Props) {
  const form = useForm<RecipeFormValues>({
    resolver: zodResolver(newRecipeFormSchema),
    defaultValues: emptyFormValues
  })
  const { mutate, isPending, error } = useAddManualRecipe()

  const onSubmit = form.handleSubmit((values) => {
    mutate(toRecipeInput(values), { onSuccess: onCreated })
  })

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="space-y-8" noValidate>
        <RecipeFormFields />
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error.message}</AlertDescription>
          </Alert>
        )}
        <div className="flex gap-3 border-t pt-6">
          <Button type="submit" disabled={isPending}>
            {isPending ? 'Сохраняем…' : 'Сохранить рецепт'}
          </Button>
          <Button type="button" variant="outline" disabled={isPending} onClick={onCancel}>
            Отмена
          </Button>
        </div>
      </form>
    </FormProvider>
  )
}
