import { useState, useCallback } from "react";
import { motion } from "motion/react";
import {
  FileSpreadsheet,
  Plus,
  Trash2,
  Save,
  X,
  Download,
  Upload,
  Copy,
  Scissors,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
} from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { toast } from "sonner@2.0.3";

interface Cell {
  value: string;
  style?: {
    bold?: boolean;
    italic?: boolean;
    underline?: boolean;
    align?: "left" | "center" | "right";
    bgColor?: string;
    textColor?: string;
  };
}

interface ExcelEditorProps {
  initialData?: Cell[][];
  fileName: string;
  onSave: (data: Cell[][]) => void;
  onClose: () => void;
}

export function ExcelEditor({ initialData, fileName, onSave, onClose }: ExcelEditorProps) {
  const [data, setData] = useState<Cell[][]>(
    initialData || Array(20).fill(null).map(() => Array(10).fill(null).map(() => ({ value: "" })))
  );
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
  const [clipboard, setClipboard] = useState<Cell | null>(null);

  const columns = Array.from({ length: data[0]?.length || 10 }, (_, i) => 
    String.fromCharCode(65 + i)
  );

  const handleCellChange = (row: number, col: number, value: string) => {
    const newData = [...data];
    if (!newData[row]) {
      newData[row] = Array(columns.length).fill(null).map(() => ({ value: "" }));
    }
    newData[row][col] = { ...newData[row][col], value };
    setData(newData);
  };

  const handleCellStyle = (style: Partial<Cell["style"]>) => {
    if (!selectedCell) return;
    const newData = [...data];
    newData[selectedCell.row][selectedCell.col] = {
      ...newData[selectedCell.row][selectedCell.col],
      style: {
        ...newData[selectedCell.row][selectedCell.col].style,
        ...style,
      },
    };
    setData(newData);
  };

  const addRow = () => {
    setData([...data, Array(columns.length).fill(null).map(() => ({ value: "" }))]);
    toast.success("Ligne ajoutée");
  };

  const addColumn = () => {
    setData(data.map((row) => [...row, { value: "" }]));
    toast.success("Colonne ajoutée");
  };

  const deleteRow = (rowIndex: number) => {
    if (data.length <= 1) {
      toast.error("Impossible de supprimer la dernière ligne");
      return;
    }
    setData(data.filter((_, i) => i !== rowIndex));
    toast.success("Ligne supprimée");
  };

  const deleteColumn = (colIndex: number) => {
    if (data[0]?.length <= 1) {
      toast.error("Impossible de supprimer la dernière colonne");
      return;
    }
    setData(data.map((row) => row.filter((_, i) => i !== colIndex)));
    toast.success("Colonne supprimée");
  };

  const handleCopy = () => {
    if (selectedCell) {
      setClipboard(data[selectedCell.row][selectedCell.col]);
      toast.success("Cellule copiée");
    }
  };

  const handlePaste = () => {
    if (selectedCell && clipboard) {
      const newData = [...data];
      newData[selectedCell.row][selectedCell.col] = { ...clipboard };
      setData(newData);
      toast.success("Cellule collée");
    }
  };

  const handleSave = () => {
    onSave(data);
    toast.success("Fichier sauvegardé avec succès");
  };

  const getCellStyle = (cell: Cell) => {
    const style: any = {
      textAlign: cell.style?.align || "left",
      backgroundColor: cell.style?.bgColor,
      color: cell.style?.textColor,
    };

    if (cell.style?.bold) style.fontWeight = "bold";
    if (cell.style?.italic) style.fontStyle = "italic";
    if (cell.style?.underline) style.textDecoration = "underline";

    return style;
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="border-b bg-card">
          <div className="container mx-auto p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="h-6 w-6 text-green-600" />
                <div>
                  <h2 className="text-xl font-medium">{fileName}</h2>
                  <p className="text-sm text-muted-foreground">Éditeur Excel</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleSave}>
                  <Save className="mr-2 h-4 w-4" />
                  Sauvegarder
                </Button>
                <Button variant="outline" onClick={onClose}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-wrap gap-2 p-3 bg-secondary/50 rounded-lg">
              <div className="flex gap-1 border-r pr-2">
                <Button
                  size="sm"
                  variant={selectedCell && data[selectedCell.row][selectedCell.col].style?.bold ? "default" : "ghost"}
                  onClick={() => handleCellStyle({ bold: !data[selectedCell?.row || 0][selectedCell?.col || 0].style?.bold })}
                  disabled={!selectedCell}
                >
                  <Bold className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant={selectedCell && data[selectedCell.row][selectedCell.col].style?.italic ? "default" : "ghost"}
                  onClick={() => handleCellStyle({ italic: !data[selectedCell?.row || 0][selectedCell?.col || 0].style?.italic })}
                  disabled={!selectedCell}
                >
                  <Italic className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant={selectedCell && data[selectedCell.row][selectedCell.col].style?.underline ? "default" : "ghost"}
                  onClick={() => handleCellStyle({ underline: !data[selectedCell?.row || 0][selectedCell?.col || 0].style?.underline })}
                  disabled={!selectedCell}
                >
                  <Underline className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex gap-1 border-r pr-2">
                <Button
                  size="sm"
                  variant={selectedCell && data[selectedCell.row][selectedCell.col].style?.align === "left" ? "default" : "ghost"}
                  onClick={() => handleCellStyle({ align: "left" })}
                  disabled={!selectedCell}
                >
                  <AlignLeft className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant={selectedCell && data[selectedCell.row][selectedCell.col].style?.align === "center" ? "default" : "ghost"}
                  onClick={() => handleCellStyle({ align: "center" })}
                  disabled={!selectedCell}
                >
                  <AlignCenter className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant={selectedCell && data[selectedCell.row][selectedCell.col].style?.align === "right" ? "default" : "ghost"}
                  onClick={() => handleCellStyle({ align: "right" })}
                  disabled={!selectedCell}
                >
                  <AlignRight className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex gap-1 border-r pr-2">
                <Button size="sm" variant="ghost" onClick={handleCopy} disabled={!selectedCell}>
                  <Copy className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="ghost" onClick={handlePaste} disabled={!selectedCell || !clipboard}>
                  <Scissors className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex gap-1 border-r pr-2">
                <Select
                  value={selectedCell ? data[selectedCell.row][selectedCell.col].style?.bgColor : ""}
                  onValueChange={(value) => handleCellStyle({ bgColor: value })}
                  disabled={!selectedCell}
                >
                  <SelectTrigger className="h-8 w-[120px]">
                    <SelectValue placeholder="Fond" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Aucun</SelectItem>
                    <SelectItem value="#fee2e2">Rouge clair</SelectItem>
                    <SelectItem value="#dbeafe">Bleu clair</SelectItem>
                    <SelectItem value="#dcfce7">Vert clair</SelectItem>
                    <SelectItem value="#fef3c7">Jaune clair</SelectItem>
                    <SelectItem value="#f3e8ff">Violet clair</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-1">
                <Button size="sm" variant="outline" onClick={addRow}>
                  <Plus className="mr-2 h-4 w-4" />
                  Ligne
                </Button>
                <Button size="sm" variant="outline" onClick={addColumn}>
                  <Plus className="mr-2 h-4 w-4" />
                  Colonne
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Spreadsheet */}
        <div className="flex-1 overflow-auto p-4 bg-secondary/20">
          <div className="inline-block min-w-full">
            <table className="border-collapse">
              <thead>
                <tr>
                  <th className="sticky top-0 left-0 z-20 bg-secondary border border-border w-12 h-8 text-xs font-medium"></th>
                  {columns.map((col, i) => (
                    <th
                      key={col}
                      className="sticky top-0 z-10 bg-secondary border border-border min-w-[120px] h-8 text-xs font-medium relative group"
                    >
                      <span>{col}</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="absolute right-0 top-0 h-full w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => deleteColumn(i)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    <td className="sticky left-0 z-10 bg-secondary border border-border w-12 h-8 text-xs font-medium text-center relative group">
                      <span>{rowIndex + 1}</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="absolute right-0 top-0 h-full w-full opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => deleteRow(rowIndex)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </td>
                    {row.map((cell, colIndex) => (
                      <td
                        key={colIndex}
                        className={`border border-border p-0 ${
                          selectedCell?.row === rowIndex && selectedCell?.col === colIndex
                            ? "ring-2 ring-primary"
                            : ""
                        }`}
                        onClick={() => setSelectedCell({ row: rowIndex, col: colIndex })}
                      >
                        <Input
                          value={cell.value}
                          onChange={(e) => handleCellChange(rowIndex, colIndex, e.target.value)}
                          className="border-0 rounded-none h-8 focus-visible:ring-0 text-sm"
                          style={getCellStyle(cell)}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t bg-card p-2">
          <div className="container mx-auto flex items-center justify-between text-sm text-muted-foreground">
            <div>
              {data.length} lignes × {columns.length} colonnes
              {selectedCell && ` · Cellule ${columns[selectedCell.col]}${selectedCell.row + 1}`}
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost">
                <Download className="mr-2 h-4 w-4" />
                Exporter
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
