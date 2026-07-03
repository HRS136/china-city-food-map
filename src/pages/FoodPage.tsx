import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { InfoPill, InfoRow, TagSection, TextSection } from '../components/DetailFields';
import { loadFoodById, type FoodRouteRecord } from '../data/routeLoaders';
import { useFavorites } from '../hooks/useFavorites';
import { usePageMeta } from '../hooks/usePageMeta';
import { getFoodImage, preloadFoodImages } from '@/utils/foodImageResolver';

export function FoodPage() {
  const { foodId = '' } = useParams();
  const { isFoodFavorite, toggleFoodFavorite } = useFavorites();
  const [record, setRecord] = useState<FoodRouteRecord>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCurrent = true;

    async function loadFood() {
      setIsLoading(true);
      const nextRecord = await loadFoodById(foodId);

      if (isCurrent) {
        setRecord(nextRecord);
        setIsLoading(false);
      }
    }

    loadFood();

    return () => {
      isCurrent = false;
    };
  }, [foodId]);

  const matchedCity = record?.city;
  const food = record?.food;

  usePageMeta({
    title: food ? `${food.name}美食介绍` : '美食介绍',
    description:
      matchedCity && food
        ? `${food.name}是${matchedCity.province}${matchedCity.city}代表美食，了解其口味、历史、推荐季节和主要食材。`
        : '探索中国地方美食介绍、历史故事、推荐季节和主要食材。',
  });

  useEffect(() => {
    preloadFoodImages(food ? [food] : []);
  }, [food]);

  if (isLoading) {
    return <DetailLoading />;
  }

  if (!matchedCity || !food) {
    return (
      <main className="min-h-screen bg-[#f7f2ea] px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
        <section className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <p className="text-sm font-semibold text-red-700">Food Not Found</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal">未找到该美食</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            当前地址没有匹配到已收录的美食数据，可以返回首页继续搜索和筛选。
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <Link to="/" className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700">
              返回首页
            </Link>
            <Link to="/favorites" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300">
              我的收藏
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const isFavorite = isFoodFavorite(food.id);
  const imageUrl = getFoodImage(food);

  return (
    <main className="min-h-screen bg-[#f7f2ea] px-4 py-5 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap gap-2">
          <Link to={`/city/${matchedCity.id}`} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950">
            返回城市详情
          </Link>
          <Link to="/" className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950">
            返回首页
          </Link>
          <Link to="/favorites" className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950">
            我的收藏
          </Link>
        </div>

        <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_420px]">
            <div className="p-4 sm:p-5">
              <nav className="text-sm text-slate-500">
                中国 / <span className="font-medium text-red-700">{matchedCity.province}</span> /{' '}
                <Link to={`/city/${matchedCity.id}`} className="font-medium text-slate-900 hover:text-red-700">
                  {matchedCity.city}
                </Link>
              </nav>

              <p className="mt-5 text-sm font-semibold text-red-700">
                {matchedCity.province} · {matchedCity.city}
              </p>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <h1 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
                  {food.name}
                </h1>
                <button
                  type="button"
                  onClick={() => toggleFoodFavorite(food.id)}
                  className={`w-fit rounded-xl border px-3 py-2 text-sm font-medium transition ${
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

            <aside className="border-t border-slate-200 bg-[#fbf7ef] p-4 sm:p-5 lg:border-l lg:border-t-0">
              <div className="relative aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-red-700 via-amber-600 to-teal-700 shadow-sm">
                <img
                  src={imageUrl}
                  alt={food.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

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

function DetailLoading() {
  return (
    <main className="min-h-screen bg-[#f7f2ea] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="h-12 animate-pulse rounded-xl bg-white/80 shadow-sm" />
        <div className="mt-5 h-[640px] animate-pulse rounded-xl bg-white/80 shadow-sm" />
      </div>
    </main>
  );
}
