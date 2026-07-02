import { useCallback, useMemo } from 'react';
import * as echarts from 'echarts';
import ReactECharts from 'echarts-for-react';
import chinaGeoJson from '../data/china.geo.json';
import {
  ALL_PROVINCES,
  CHINA_PROVINCE_REGIONS,
  geoNameToProvince,
  provinceToGeoName,
} from '../data/provinceRegions';
import { provinceSummaryByName } from '../data/provinceLoaders';

const CHINA_MAP_NAME = 'china';
const validChinaGeoJson = {
  ...chinaGeoJson,
  features: chinaGeoJson.features.filter((feature) => feature.properties?.name),
};

echarts.registerMap(
  CHINA_MAP_NAME,
  validChinaGeoJson as Parameters<typeof echarts.registerMap>[1],
);

interface ChinaMapProps {
  selectedProvince: string;
  onProvinceChange: (province: string) => void;
}

export function ChinaMap({ selectedProvince, onProvinceChange }: ChinaMapProps) {
  const selectedGeoName = provinceToGeoName.get(selectedProvince);

  const chartOption = useMemo(
    () => ({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        formatter: (params: { name?: string }) => {
          const province = params.name ? geoNameToProvince.get(params.name) : undefined;
          const summary = province ? provinceSummaryByName.get(province) : undefined;

          if (!summary) {
            return province ?? params.name ?? '';
          }

          return `
            <div style="min-width: 132px">
              <div style="font-weight: 700; margin-bottom: 6px">${summary.province}</div>
              <div style="font-size: 12px; opacity: .88">城市：${summary.cityCount}</div>
              <div style="font-size: 12px; opacity: .88">美食：${summary.foodCount}</div>
            </div>
          `;
        },
        borderWidth: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        textStyle: {
          color: '#fff',
        },
      },
      series: [
        {
          type: 'map',
          map: CHINA_MAP_NAME,
          nameProperty: 'name',
          roam: true,
          selectedMode: false,
          layoutCenter: ['50%', '52%'],
          layoutSize: '98%',
          animationDurationUpdate: 450,
          animationEasingUpdate: 'cubicOut',
          label: {
            show: false,
          },
          itemStyle: {
            areaColor: '#fff4e6',
            borderColor: '#cbd5e1',
            borderWidth: 1,
          },
          emphasis: {
            label: {
              show: true,
              color: '#7f1d1d',
              fontSize: 12,
              fontWeight: 700,
            },
            itemStyle: {
              areaColor: '#fdba74',
              borderColor: '#b91c1c',
              borderWidth: 1.4,
              shadowBlur: 18,
              shadowColor: 'rgba(185, 28, 28, 0.28)',
            },
          },
          data: CHINA_PROVINCE_REGIONS.map((region) => ({
            name: region.geoName,
            value: 1,
            itemStyle: {
              areaColor: selectedGeoName === region.geoName ? '#ef4444' : '#fff4e6',
              borderColor: selectedGeoName === region.geoName ? '#7f1d1d' : '#cbd5e1',
              borderWidth: selectedGeoName === region.geoName ? 2 : 1,
            },
          })),
        },
      ],
    }),
    [selectedGeoName],
  );

  const handleChartClick = useCallback(
    (params: { name?: string }) => {
      const province = params.name ? geoNameToProvince.get(params.name) : undefined;

      if (province) {
        onProvinceChange(province);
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
    <section className="overflow-hidden rounded-xl border border-white/70 bg-white/90 p-4 shadow-sm backdrop-blur">
      <div className="flex flex-col gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">互动中国地图</h2>
              <p className="text-sm text-slate-500">点击省级区域，加载对应城市与美食数据</p>
            </div>
            <span className="w-fit rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-700">
              当前：{selectedProvince === ALL_PROVINCES ? '全国' : selectedProvince}
            </span>
          </div>

          <div className="mt-4 overflow-hidden rounded-xl border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-red-50 shadow-inner">
            <ReactECharts
              echarts={echarts}
              option={chartOption}
              style={{ height: 'clamp(320px, 58vw, 520px)', width: '100%' }}
              onEvents={chartEvents}
              notMerge
            />
          </div>
        </div>
      </div>
    </section>
  );
}
