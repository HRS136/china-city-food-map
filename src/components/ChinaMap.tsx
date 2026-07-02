import { useCallback, useMemo } from 'react';
import ReactECharts from 'echarts-for-react';

const MAP_PROVINCES = ['北京', '天津', '河北', '山西'];
const ALL_PROVINCES = '全部';

interface ChinaMapProps {
  selectedProvince: string;
  onProvinceChange: (province: string) => void;
}

export function ChinaMap({ selectedProvince, onProvinceChange }: ChinaMapProps) {
  const chartOption = useMemo(
    () => ({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        formatter: '{b}',
        borderWidth: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        textStyle: {
          color: '#fff',
        },
      },
      xAxis: {
        show: false,
        min: 0,
        max: 100,
      },
      yAxis: {
        show: false,
        min: 0,
        max: 100,
      },
      grid: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
      },
      series: [
        {
          type: 'graph',
          layout: 'none',
          coordinateSystem: 'cartesian2d',
          symbol: 'roundRect',
          symbolSize: [112, 58],
          roam: false,
          label: {
            show: true,
            color: '#1f2937',
            fontWeight: 700,
            fontSize: 14,
          },
          emphasis: {
            label: {
              color: '#991b1b',
            },
            itemStyle: {
              shadowBlur: 16,
              shadowColor: 'rgba(153, 27, 27, 0.22)',
            },
          },
          data: [
            provinceNode('北京', 58, 72, selectedProvince),
            provinceNode('天津', 68, 63, selectedProvince),
            provinceNode('河北', 48, 54, selectedProvince),
            provinceNode('山西', 33, 48, selectedProvince),
          ],
          links: [
            { source: '北京', target: '河北' },
            { source: '天津', target: '河北' },
            { source: '河北', target: '山西' },
          ],
          lineStyle: {
            color: 'rgba(148, 163, 184, 0.55)',
            width: 2,
            curveness: 0.15,
          },
        },
      ],
    }),
    [selectedProvince],
  );

  const handleChartClick = useCallback(
    (params: { name?: string }) => {
      if (params.name && MAP_PROVINCES.includes(params.name)) {
        onProvinceChange(params.name);
      }
    },
    [onProvinceChange],
  );

  const chartEvents = useMemo(
    () => ({
      click: handleChartClick,
    }),
    [handleChartClick],
  );

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">中国地图区域</h2>
              <p className="text-sm text-slate-500">地图模块准备中</p>
            </div>
            <span className="w-fit rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-700">
              当前：{selectedProvince === ALL_PROVINCES ? '全国' : selectedProvince}
            </span>
          </div>

          <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-[#f8f4ec] shadow-inner">
            <ReactECharts
              option={chartOption}
              style={{ height: 260, width: '100%' }}
              onEvents={chartEvents}
            />
          </div>
        </div>

        <div className="w-full lg:w-56">
          <h3 className="text-sm font-semibold text-slate-800">省份快捷选择</h3>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-1">
            <ProvinceButton
              isActive={selectedProvince === ALL_PROVINCES}
              label="全国"
              onClick={() => onProvinceChange(ALL_PROVINCES)}
            />
            {MAP_PROVINCES.map((province) => (
              <ProvinceButton
                key={province}
                isActive={selectedProvince === province}
                label={province}
                onClick={() => onProvinceChange(province)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function provinceNode(name: string, x: number, y: number, selectedProvince: string) {
  const isSelected = selectedProvince === name;

  return {
    name,
    value: [x, y],
    itemStyle: {
      color: isSelected ? '#fee2e2' : '#ffffff',
      borderColor: isSelected ? '#dc2626' : '#cbd5e1',
      borderWidth: isSelected ? 2 : 1,
      shadowBlur: isSelected ? 18 : 8,
      shadowColor: isSelected ? 'rgba(220, 38, 38, 0.24)' : 'rgba(15, 23, 42, 0.08)',
    },
  };
}

function ProvinceButton({
  isActive,
  label,
  onClick,
}: {
  isActive: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-md border px-3 py-2 text-sm font-medium transition ${
        isActive
          ? 'border-red-600 bg-red-50 text-red-800 shadow-sm'
          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white'
      }`}
    >
      {label}
    </button>
  );
}
