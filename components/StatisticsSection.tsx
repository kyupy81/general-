
import React, { useEffect, useRef, useMemo } from 'react';
import * as d3 from 'd3';
import { LandDomain } from '../types';

interface StatisticsSectionProps {
  lands: LandDomain[];
}

const StatisticsSection: React.FC<StatisticsSectionProps> = ({ lands }) => {
  const barChartRef = useRef<SVGSVGElement>(null);
  const pieChartRef = useRef<SVGSVGElement>(null);

  const stats = useMemo(() => {
    const communeGroups = d3.group(lands, d => d.zone);
    const avgPriceData = Array.from(communeGroups, ([zone, values]) => ({
      zone,
      avgPrice: d3.mean(values, d => d.monthlyPriceUSD) || 0,
      count: values.length
    })).sort((a, b) => b.avgPrice - a.avgPrice);

    const surfaceData = [
      { label: '< 200m²', count: lands.filter(d => d.area < 200).length },
      { label: '200 - 400m²', count: lands.filter(d => d.area >= 200 && d.area <= 400).length },
      { label: '> 400m²', count: lands.filter(d => d.area > 400).length },
    ];

    return { avgPriceData, surfaceData };
  }, [lands]);

  useEffect(() => {
    if (!barChartRef.current || stats.avgPriceData.length === 0) return;

    const svg = d3.select(barChartRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 20, right: 20, bottom: 60, left: 50 };
    const width = 600 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const x = d3.scaleBand()
      .range([0, width])
      .domain(stats.avgPriceData.map(d => d.zone))
      .padding(0.3);

    const y = d3.scaleLinear()
      .domain([0, d3.max(stats.avgPriceData, d => d.avgPrice) || 0])
      .nice()
      .range([height, 0]);

    const g = svg.append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Grid lines
    g.append("g")
      .attr("class", "grid")
      .attr("stroke", "#f1f5f9")
      .call(d3.axisLeft(y).tickSize(-width).tickFormat(() => ""));

    // Bars
    g.selectAll(".bar")
      .data(stats.avgPriceData)
      .enter().append("rect")
      .attr("class", "bar")
      .attr("x", d => x(d.zone) || 0)
      .attr("y", height)
      .attr("width", x.bandwidth())
      .attr("height", 0)
      .attr("fill", "#10b981")
      .attr("rx", 8)
      .transition()
      .duration(1000)
      .attr("y", d => y(d.avgPrice))
      .attr("height", d => height - y(d.avgPrice));

    // X Axis
    g.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .attr("transform", "translate(-10,0)rotate(-45)")
      .style("text-anchor", "end")
      .attr("font-family", "inherit")
      .attr("font-weight", "bold")
      .attr("font-size", "10px")
      .attr("fill", "#64748b");

    // Y Axis
    g.append("g")
      .call(d3.axisLeft(y).ticks(5).tickFormat(d => `$${d}`))
      .attr("font-family", "inherit")
      .attr("font-weight", "bold")
      .attr("font-size", "10px")
      .attr("fill", "#64748b");

  }, [stats]);

  useEffect(() => {
    if (!pieChartRef.current) return;

    const svg = d3.select(pieChartRef.current);
    svg.selectAll("*").remove();

    const width = 300;
    const height = 300;
    const radius = Math.min(width, height) / 2;

    const g = svg.append("g")
      .attr("transform", `translate(${width / 2},${height / 2})`);

    const color = d3.scaleOrdinal<string>()
      .domain(stats.surfaceData.map(d => d.label))
      .range(["#064e3b", "#10b981", "#6ee7b7"]);

    const pie = d3.pie<{label: string, count: number}>()
      .value(d => d.count)
      .sort(null);

    const arc = d3.arc<d3.PieArcDatum<{label: string, count: number}>>()
      .innerRadius(radius * 0.6)
      .outerRadius(radius);

    const arcs = g.selectAll(".arc")
      .data(pie(stats.surfaceData))
      .enter().append("g")
      .attr("class", "arc");

    arcs.append("path")
      .attr("d", arc)
      .attr("fill", d => color(d.data.label))
      .attr("stroke", "#fff")
      .attr("stroke-width", 4)
      .transition()
      .duration(1000)
      .attrTween("d", function(d) {
        const i = d3.interpolate({startAngle: 0, endAngle: 0}, d);
        return function(t) { return arc(i(t)) || ""; };
      });

    // Center Text
    g.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", ".35em")
      .attr("font-weight", "900")
      .attr("font-size", "24px")
      .attr("fill", "#064e3b")
      .text(lands.length);
      
    g.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "2em")
      .attr("font-weight", "bold")
      .attr("font-size", "8px")
      .attr("fill", "#94a3b8")
      .attr("class", "uppercase tracking-widest")
      .text("Unités");

  }, [stats, lands.length]);

  return (
    <section className="space-y-12 animate-in fade-in duration-700">
      <div className="bg-white p-10 rounded-[3rem] border border-stone-100 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h3 className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.3em] mb-2 flex items-center gap-2">
              <i className="fa-solid fa-chart-line"></i>
              Data Center GADM
            </h3>
            <h2 className="text-3xl font-black text-stone-900 tracking-tighter">Statistiques Immobilières</h2>
          </div>
          <div className="flex gap-4">
             <div className="bg-stone-50 px-6 py-4 rounded-2xl border border-stone-100 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-stone-900">${d3.mean(lands, d => d.monthlyPriceUSD)?.toFixed(0)}</span>
                <span className="text-[8px] font-black text-stone-400 uppercase tracking-widest">Moyenne Ville</span>
             </div>
             <div className="bg-emerald-50 px-6 py-4 rounded-2xl border border-emerald-100 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-emerald-600">{d3.sum(lands, d => d.area).toLocaleString()}</span>
                <span className="text-[8px] font-black text-emerald-800 uppercase tracking-widest">m² Disponibles</span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Bar Chart Card */}
          <div className="lg:col-span-2 bg-stone-50/50 p-8 rounded-[2.5rem] border border-stone-100 group">
            <h4 className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-6">Prix Mensuel Moyen par Commune (USD)</h4>
            <div className="w-full overflow-x-auto">
              <svg ref={barChartRef} viewBox="0 0 600 300" className="w-full h-auto" />
            </div>
          </div>

          {/* Pie Chart Card */}
          <div className="bg-stone-50/50 p-8 rounded-[2.5rem] border border-stone-100 flex flex-col items-center">
            <h4 className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-6 w-full">Segmentation des Surfaces</h4>
            <div className="relative">
              <svg ref={pieChartRef} width="300" height="300" className="drop-shadow-xl" />
            </div>
            <div className="mt-8 grid grid-cols-1 gap-3 w-full">
              {stats.surfaceData.map((d, i) => (
                <div key={i} className="flex items-center justify-between bg-white px-4 py-3 rounded-xl border border-stone-100">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: ["#064e3b", "#10b981", "#6ee7b7"][i] }}></span>
                    <span className="text-[10px] font-black text-stone-600">{d.label}</span>
                  </div>
                  <span className="text-xs font-black text-stone-900">{((d.count / lands.length) * 100).toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 bg-emerald-950 rounded-[2rem] text-white flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 blur-3xl rounded-full"></div>
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-2xl">
              <i className="fa-solid fa-seedling text-emerald-400"></i>
            </div>
            <div>
              <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">Analyse Prédictive</p>
              <h4 className="text-lg font-black tracking-tight">Le marché de Maluku prévoit une croissance de 15% d'ici 2026.</h4>
            </div>
          </div>
          <button className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black px-8 py-4 rounded-xl text-[10px] uppercase tracking-widest transition-all active:scale-95 whitespace-nowrap">
            Voir le rapport complet
          </button>
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;
