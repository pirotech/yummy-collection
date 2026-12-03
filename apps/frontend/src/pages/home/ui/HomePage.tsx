import { Plus } from 'lucide-react'
import { Link } from 'react-router'
import { AddRecipeForm } from '@/features/addRecipe'
import { Button } from '@/shared/ui/button'
import { RecipeList } from '@/widgets/recipeList'

export function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="sr-only">Мои рецепты</h1>
      <div className="space-y-3">
        <AddRecipeForm />
        <Link to="/recipes/new">
          <Button variant="outline" size="sm">
            <Plus /> Добавить рецепт вручную
          </Button>
        </Link>
      </div>
      <RecipeList />
    </div>
  )
}
