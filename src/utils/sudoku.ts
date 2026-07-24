export const stringToGrid = (str: string): number[][] => {
  const grid: number[][] = [];
  for (let i = 0; i < 9; i++) {
    const row: number[] = [];
    for (let j = 0; j < 9; j++) {
      row.push(parseInt(str[i * 9 + j]));
    }
    grid.push(row);
  }
  return grid;
};