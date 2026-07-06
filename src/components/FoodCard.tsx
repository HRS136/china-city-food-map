import { memo } from "react"
import { Link } from "react-router-dom"
import type { Food } from "../data/types"
import { useFavorites } from "../hooks/useFavorites"
import { InfoPill, TagList } from "./DetailFields"
import { FoodImage } from "./FoodImage"

interface FoodCardProps {
  food: Food
  compact?: boolean
}

export const FoodCard = memo(function FoodCard({ food, compact = false }: FoodCardProps) {
  const { isFoodFavorite, toggleFoodFavorite } = useFavorites()
  const isFavorite = isFoodFavorite(food.id)

  return (
    <article className="food-card-cyber group">
      <Link to={`/food/${food.id}`} className="block focus:outline-none focus:ring-4 focus:ring-orange-300/25">
        <div className="p-3">
          <FoodImage
            food={food}
            imageClassName="group-hover:scale-110"
            titleClassName={compact ? "text-lg" : "text-2xl"}
          />
        </div>
      </Link>

      <div className="space-y-4 px-4 pb-4">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <Link to={`/food/${food.id}`} className="hover:text-cyber-gold">
              <h3 className="text-xl font-semibold tracking-normal text-orange-50 transition group-hover:text-cyber-gold">
                {food.name}
              </h3>
            </Link>
            <span className="neon-chip bg-red-600/16 text-cyber-gold">{food.category}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <InfoPill label="分类" value={food.category} />
            <InfoPill label="口味" value={food.taste ?? "待补充"} />
          </div>
        </div>

        <p className={`text-sm leading-6 text-orange-50/76 ${compact ? "line-clamp-3" : ""}`}>{food.intro}</p>

        {!compact ? (
          <>
            <div>
              <h4 className="text-sm font-semibold text-cyber-gold">主要食材</h4>
              <TagList items={food.ingredients?.length ? food.ingredients : ["待补充"]} tone="amber" />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-cyber-gold">图片关键词</h4>
              <TagList items={food.imageKeywords} tone="slate" />
            </div>
          </>
        ) : null}

        <button
          type="button"
          onClick={() => toggleFoodFavorite(food.id)}
          className={`w-full rounded-xl border px-3 py-2 text-sm font-medium transition ${
            isFavorite
              ? "border-cyber-gold bg-gradient-to-r from-red-600/80 to-orange-500/70 text-white shadow-glow"
              : "border-orange-300/20 bg-slate-950/55 text-orange-50/82 hover:border-cyber-gold hover:text-white hover:shadow-glow-gold"
          }`}
        >
          {isFavorite ? "已收藏" : "收藏美食"}
        </button>
      </div>
    </article>
  )
})
