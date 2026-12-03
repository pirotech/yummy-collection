import { Link, useNavigate } from 'react-router'
import { ManualRecipeForm } from '@/features/addRecipe'
import { ArrowLeft } from 'lucide-react'

export function RecipeNewPage() {
  const navigate = useNavigate()
  return (
    <div className="space-y-6">
      <Link
        to="/"
        className="flex gap-2 items-center text-sm text-muted-foreground underline-offset-4 hover:underline"
      >
        <ArrowLeft className="inline w-4" /> Все рецепты
      </Link>
      <h1 className="text-2xl font-semibold">Новый рецепт</h1>
      <ManualRecipeForm
        onCreated={(recipe) => navigate(`/recipes/${recipe.id}`, { replace: true })}
        onCancel={() => navigate('/')}
      />
    </div>
  )
}
