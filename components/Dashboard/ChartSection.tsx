'use client';

import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { GlassPanel } from '@/components/Common/GlassPanel';
import { useTaskStore } from '@/store/taskStore';
import { priorityTone } from '@/utils/constants';

export function ChartSection() {
  const tasks = useTaskStore((state) => state.tasks);
  const priorityData = ['urgent', 'high', 'normal', 'low'].map((priority) => ({ name: priority, value: tasks.filter((task) => task.priority === priority).length }));
  const focusData = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => ({ day, hours: Math.max(1, (tasks.length + index) % 6) }));

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <GlassPanel variant="magenta" className="border-neon-cyan/20">
        <h2 className="mb-4 font-display text-sm uppercase tracking-[0.18em] text-neon-cyan">Focus Hours</h2>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={focusData}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00ffff" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#00ffff" stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(0,255,255,.1)" vertical={false} />
              <XAxis dataKey="day" stroke="#00ffff" fontSize={10} axisLine={false} tickLine={false} />
              <YAxis stroke="#00ffff" fontSize={10} axisLine={false} tickLine={false} />
              <Tooltip 
                cursor={{ fill: 'rgba(0,255,255,0.05)' }}
                contentStyle={{ 
                  background: 'rgba(10, 14, 39, 0.9)', 
                  border: '1px solid #00ffff', 
                  boxShadow: '0 0 15px rgba(0,255,255,0.4)',
                  color: '#00ffff',
                  fontFamily: 'monospace'
                }} 
              />
              <Bar dataKey="hours" fill="url(#barGradient)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassPanel>
      <GlassPanel variant="magenta">
        <h2 className="mb-4 font-display text-sm uppercase tracking-[0.18em] text-neon-purple">Priority Matrix</h2>
        <div className="grid h-56 grid-cols-2 gap-3">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie 
                data={priorityData} 
                dataKey="value" 
                nameKey="name" 
                outerRadius={80} 
                innerRadius={60} 
                paddingAngle={5}
                stroke="none"
              >
                {priorityData.map((entry) => (
                  <Cell 
                    key={entry.name} 
                    fill={priorityTone[entry.name as keyof typeof priorityTone]} 
                    style={{ filter: `drop-shadow(0 0 8px ${priorityTone[entry.name as keyof typeof priorityTone]}88)` }}
                  />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  background: 'rgba(10, 14, 39, 0.9)', 
                  border: '1px solid #b600ff', 
                  boxShadow: '0 0 15px rgba(182,0,255,0.4)',
                  color: '#00ffff',
                  fontFamily: 'monospace'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={focusData}>
              <XAxis dataKey="day" hide />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ 
                  background: 'rgba(10, 14, 39, 0.9)', 
                  border: '1px solid #ff0080', 
                  boxShadow: '0 0 15px rgba(255,0,128,0.4)',
                  color: '#00ffff',
                  fontFamily: 'monospace'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="hours" 
                stroke="#ff0080" 
                strokeWidth={3} 
                dot={{ fill: '#ff0080', r: 4, strokeWidth: 2, stroke: '#0a0e27' }} 
                activeDot={{ r: 6, strokeWidth: 0 }}
                style={{ filter: 'drop-shadow(0 0 8px #ff0080aa)' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassPanel>
    </div>
  );
}
