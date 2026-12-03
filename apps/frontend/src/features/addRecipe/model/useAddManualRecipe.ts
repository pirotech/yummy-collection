import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createManualRecipe, recipeKeys } from '@/entities/recipe'

export function useAddManualRecipe() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createManualRecipe,
    onSuccess: async (recipe) => {
      queryClient.setQueryData(recipeKeys.detail(recipe.id), recipe)
      await queryClient.invalidateQueries({ queryKey: recipeKeys.list() })
    }
  })
}
