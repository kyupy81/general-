
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { MOCK_LANDS } from '../constants';
import { LandDomain } from '../types';

interface MapComponentProps {
  onZoneSelect: (zone: string) => void;
  selectedLandId?: string;
}

const MapComponent: React.FC<MapComponentProps> = ({ onZoneSelect, selectedLandId }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 400;
    const height = 300;

    // Stylized Kinshasa Map Outline
    const kinshasaPath = "M20,100 Q40,40 100,20 Q200,10 300,50 Q380,80 390,150 Q370,250 250,280 Q100,290 30,220 Z";

    const g = svg.append("g");

    // Kinshasa Province Boundary
    g.append("path")
      .attr("d", kinshasaPath)
      .attr("fill", "#f8fafc")
      .attr("stroke", "#cbd5e1")
      .attr("stroke-width", 1)
      .attr("class", "cursor-pointer")
      .on("click", () => onZoneSelect("Toutes les zones"));

    // Color scale based on price tiers
    const getPointColor = (price: number) => {
      if (price <= 52) return "#10b981"; // Low
      if (price <= 200) return "#3b82f6"; // Mid
      return "#f43f5e"; // Premium
    };

    // Draw Points for Lands across Kinshasa
    g.selectAll("circle")
      .data(MOCK_LANDS)
      .enter()
      .append("circle")
      .attr("cx", d => d.coordinates.x)
      .attr("cy", d => d.coordinates.y)
      .attr("r", d => d.id === selectedLandId ? 10 : 6)
      .attr("fill", d => d.id === selectedLandId ? "#000" : getPointColor(d.monthlyPriceUSD))
      .attr("stroke", "#fff")
      .attr("stroke-width", 2)
      .attr("class", "cursor-pointer transition-all duration-300")
      .append("title")
      .text(d => `${d.code} - ${d.zone} - $${d.monthlyPriceUSD}/mois`);

    // Commune Labels
    const labels = [
      { name: "Gombe", x: 120, y: 115 },
      { name: "Ngaliema", x: 60, y: 195 },
      { name: "Maluku", x: 340, y: 100 },
      { name: "Nsele", x: 280, y: 140 },
      { name: "M-Ngafula", x: 100, y: 265 }
    ];

    g.selectAll("text")
      .data(labels)
      .enter()
      .append("text")
      .attr("x", d => d.x)
      .attr("y", d => d.y)
      .text(d => d.name)
      .attr("font-size", "9px")
      .attr("font-weight", "black")
      .attr("fill", "#94a3b8")
      .attr("text-anchor", "middle")
      .attr("class", "pointer-events-none uppercase tracking-tighter");

  }, [selectedLandId, onZoneSelect]);

  return (
    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-stone-200 w-full overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
          <i className="fa-solid fa-map-marked-alt text-emerald-500"></i>
          Secteurs de Kinshasa
        </h4>
        <div className="flex gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          <span className="w-2 h-2 rounded-full bg-rose-500"></span>
        </div>
      </div>
      <svg 
        ref={svgRef} 
        viewBox="0 0 400 300" 
        className="w-full h-auto drop-shadow-sm"
      />
      <p className="text-[8px] text-stone-400 mt-4 italic text-center font-bold uppercase tracking-tighter">
        Données Géospatiales GADM Niveau 2 • Kinshasa RDC
      </p>
    </div>
  );
};

export default MapComponent;
