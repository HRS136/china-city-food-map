import { useCallback, useMemo } from "react"
import ReactECharts from "echarts-for-react"
import { MapChart } from "echarts/charts"
import { TooltipComponent } from "echarts/components"
import * as echarts from "echarts/core"
import { CanvasRenderer } from "echarts/renderers"
import chinaGeoJson from "../data/china.geo.json"
import {
  ALL_PROVINCES,
  CHINA_PROVINCE_REGIONS,
  geoNameToProvince,
  provinceToGeoName,
} from "../data/provinceRegions"
import { provinceSummaryByName } from "../data/provinceLoaders"

const CHINA_MAP_NAME = "china"
echarts.use([MapChart, TooltipComponent, CanvasRenderer])

const validChinaGeoJson = {
  ...chinaGeoJson,
  features: chinaGeoJson.features.filter((feature) => feature.properties?.name),
}

echarts.registerMap(CHINA_MAP_NAME, validChinaGeoJson as Parameters<typeof echarts.registerMap>[1])

interface ChinaMapProps {
  selectedProvince: string
  onProvinceChange: (province: string) => void
}

export function ChinaMap({ selectedProvince, onProvinceChange }: ChinaMapProps) {
  const selectedGeoName = provinceToGeoName.get(selectedProvince)

  const chartOption = useMemo(
    () => ({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "item",
        formatter: (params: { name?: string }) => {
          const province = params.name ? geoNameToProvince.get(params.name) : undefined
          const summary = province ? provinceSummaryByName.get(province) : undefined

          if (!summary) {
            return province ?? params.name ?? ""
          }

          return `
            <div style="min-width: 132px">
              <div style="font-weight: 800; margin-bottom: 6px; color: #ffd166">${summary.province}</div>
              <div style="font-size: 12px; opacity: .92">城市：${summary.cityCount}</div>
              <div style="font-size: 12px; opacity: .92">美食：${summary.foodCount}</div>
            </div>
          `
        },
        borderWidth: 1,
        borderColor: "rgba(255, 209, 102, 0.28)",
        backgroundColor: "rgba(7, 7, 11, 0.92)",
        textStyle: {
          color: "#fff7ed",
        },
      },
      series: [
        {
          type: "map",
          map: CHINA_MAP_NAME,
          nameProperty: "name",
          roam: true,
          selectedMode: false,
          layoutCenter: ["50%", "52%"],
          layoutSize: "98%",
          animationDurationUpdate: 450,
          animationEasingUpdate: "cubicOut",
          label: {
            show: false,
          },
          itemStyle: {
            areaColor: "#231016",
            borderColor: "rgba(255, 209, 102, 0.32)",
            borderWidth: 1,
          },
          emphasis: {
            label: {
              show: true,
              color: "#fff7ed",
              fontSize: 12,
              fontWeight: 700,
            },
            itemStyle: {
              areaColor: "#ff7a18",
              borderColor: "#ffd166",
              borderWidth: 1.4,
              shadowBlur: 30,
              shadowColor: "rgba(255, 122, 24, 0.78)",
            },
          },
          data: CHINA_PROVINCE_REGIONS.map((region) => ({
            name: region.geoName,
            value: 1,
            itemStyle: {
              areaColor: selectedGeoName === region.geoName ? "#ef4444" : "#231016",
              borderColor: selectedGeoName === region.geoName ? "#ffd166" : "rgba(255, 209, 102, 0.32)",
              borderWidth: selectedGeoName === region.geoName ? 2 : 1,
              shadowBlur: selectedGeoName === region.geoName ? 24 : 0,
              shadowColor: selectedGeoName === region.geoName ? "rgba(255, 209, 102, 0.72)" : "transparent",
            },
          })),
        },
      ],
    }),
    [selectedGeoName],
  )

  const handleChartClick = useCallback(
    (params: { name?: string }) => {
      const province = params.name ? geoNameToProvince.get(params.name) : undefined

      if (province) {
        onProvinceChange(province)
      }
    },
    [onProvinceChange],
  )

  const chartEvents = useMemo(
    () => ({
      click: handleChartClick,
    }),
    [handleChartClick],
  )

  return (
    <section id="atlas-stage" className="cyber-grid-panel p-4">
      <div className="guochao-corner guochao-corner-left" />
      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="cyber-kicker">Interactive Atlas Stage</p>
            <h2 className="section-title-cyber mt-1 text-2xl">数字风味展台</h2>
            <p className="section-subtitle-cyber mt-1">从省份进入城市风味网络，点击地图区域即可切换城市与美食节点。</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="neon-chip">可拖拽缩放</span>
            <span className="neon-chip">可点击省份</span>
            <span className="neon-chip">当前：{selectedProvince === ALL_PROVINCES ? "全国" : selectedProvince}</span>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-orange-300/20 bg-[radial-gradient(circle_at_50%_10%,rgba(255,122,24,0.20),transparent_45%),linear-gradient(135deg,rgba(15,23,42,0.92),rgba(69,10,10,0.58))] shadow-glow-gold">
          <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-xl border border-orange-300/18 bg-slate-950/60 px-3 py-2 text-xs text-orange-50/70 backdrop-blur">
            Legend · <span className="text-cyber-gold">金色描边</span> 为当前选择
          </div>
          <ReactECharts
            echarts={echarts}
            option={chartOption}
            style={{ height: "clamp(320px, 58vw, 520px)", width: "100%" }}
            onEvents={chartEvents}
            notMerge
          />
          <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 hidden rounded-2xl border border-orange-300/18 bg-slate-950/66 px-4 py-3 text-xs leading-5 text-orange-50/70 shadow-glow-gold backdrop-blur sm:block">
            点击省份后，右侧洞察面板与下方城市节点墙会同步刷新；在移动端可先选择省份，再向下浏览完整城市列表。
          </div>
        </div>
      </div>
    </section>
  )
}
