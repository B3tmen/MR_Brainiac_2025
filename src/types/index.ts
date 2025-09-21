
export interface GameCardProps {
    footerTitle: string;
    shortDescription: string;
    description: string;
    rules: string;
    ytLink: string;
    imgLink?: any;
    screenLink: string;
}

export interface SegmentedButtonsProps {
    value: string;
    label: string;
    icon?: string; // optional
    disabled?: boolean; // optional
    // other SegmentedButtons button props as needed
}

export type CellValue = number | null;
export type Board = CellValue[][];

export interface SudokuCell {
  value: CellValue;
  editable: boolean;
  row: number;
  col: number;
}

export interface SudokuGame {
  initialBoard: Board;
  currentBoard: Board;
  solution: Board;
  selectedCell: { row: number; col: number } | null;
  difficulty: 'easy' | 'medium' | 'hard';
  multiplier: 1.0 | 1.5 | 2.0;
}