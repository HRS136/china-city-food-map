import { Link, useParams } from 'react-router-dom';
import { InfoPill, InfoRow, TagSection, TextSection } from '../components/DetailFields';
import { FoodImage } from '../components/FoodImage';
import { foodById } from '../data/catalog';
import { useFavorites } from '../hooks/useFavorites';

export function FoodPage() {
  const { foodId = '' } = useParams();
  const { isFoodFavorite, toggleFoodFavorite } = useFavorites();
  const foodRecord = foodById.get(foodId);
  const matchedCity = foodRecord?.city;
  const food = foodRecord?.food;

  if (!matchedCity || !food) {
    return (
      <main className="min-h-screen bg-[#f7f2ea] px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
        <section className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm">
          <p className="text-sm font-semibold text-red-700">Food Not Found</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal">未找到该美食</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            当前地址没有匹配到已收录的美食数据，可以返回首页继续搜索和筛选。
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <Link
              to="/"
              className="inline-flex rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              返回首页
            </Link>
            <Link
              to="/favorites"
              className="inline-flex rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300"
            >
              我的收藏
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const isFavorite = isFoodFavorite(food.id);

  return (
    <main className="min-h-screen bg-[#f7f2ea] px-4 py-5 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap gap-2">
          <Link
            to={`/city/${matchedCity.id}`}
            className="inline-flex rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950"
          >
            返回城市详情
          </Link>
          <Link
            to="/"
            className="inline-flex rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950"
          >
            返回首页
          </Link>
          <Link
            to="/favorites"
            className="inline-flex rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950"
          >
            我的收藏
          </Link>
        </div>

        <section className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_420px]">
            <div className="p-5 sm:p-6">
              <p className="text-sm font-semibold text-red-700">
                {matchedCity.province} · {matchedCity.city}
              </p>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <h1 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
                  {food.name}
                </h1>
                <button
                  type="button"
                  onClick={() => toggleFoodFavorite(food.id)}
                  className={`w-fit rounded-md border px-3 py-2 text-sm font-medium transition ${
                    isFavorite
                      ? 'border-red-600 bg-red-50 text-red-800'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-red-200 hover:text-red-700'
                  }`}
                >
                  {isFavorite ? '已收藏' : '收藏美食'}
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <InfoPill label="分类" value={food.category} />
                <InfoPill label="口味" value={food.taste ?? '待补充'} />
                <InfoPill label="行政类型" value={matchedCity.adminType} />
              </div>

              <div className="mt-6 space-y-6">
                <TextSection title="详细介绍" content={food.intro} />
                <TextSection title="历史故事" content={food.history ?? '待补充'} />
                <TextSection title="推荐季节" content={food.recommendedSeason ?? '四季皆宜'} />

                <TagSection
                  title="主要食材"
                  items={food.ingredients?.length ? food.ingredients : ['待补充']}
                  tone="amber"
                />
                <TagSection title="图片关键词" items={food.imageKeywords} tone="slate" />
              </div>
            </div>

            <aside className="border-t border-slate-200 bg-[#fbf7ef] p-5 lg:border-l lg:border-t-0 sm:p-6">
              <FoodImage
                imageUrl={food.imageUrl}
                name={food.name}
                titleClassName="text-2xl"
              />

              <dl className="mt-5 grid gap-3 text-sm">
                <InfoRow label="所属城市" value={matchedCity.city} />
                <InfoRow label="所属省份" value={matchedCity.province} />
                <InfoRow label="分类" value={food.category} />
                <InfoRow label="口味" value={food.taste ?? '待补充'} />
              </dl>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}
