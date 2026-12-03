import { useFormContext } from 'react-hook-form'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import type { RecipeFormValues } from '@/entities/recipe'
import { IngredientsField } from './IngredientsField'
import { StepsField } from './StepsField'

export function RecipeFormFields() {
  const {
    register,
    formState: { errors }
  } = useFormContext<RecipeFormValues>()

  return (
    <>
      <section className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Название</Label>
          <Input id="title" {...register('title')} />
          {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
        </div>
      </section>
      <IngredientsField />
      <StepsField />
    </>
  )
}
