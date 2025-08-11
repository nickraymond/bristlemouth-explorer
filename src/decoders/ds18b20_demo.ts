export type DSPoint = { timestamp: string; tempC: number };

export function decodeDs18b20(points: DSPoint[]) {
  return points
    .filter(p => p && p.timestamp && typeof p.tempC === 'number')
    .map(p => ({ t: new Date(p.timestamp), y: p.tempC }))
    .sort((a, b) => +a.t - +b.t);
}
