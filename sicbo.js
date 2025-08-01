import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const weights = [0.5, 0.3, 0.2];

export default function SicboTracker() {
  const [results, setResults] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const handleAddResult = () => {
    if (input !== "Tài" && input !== "Xỉu") return;
    setResults([...results, input]);
    setInput("");
  };

  const calculateStreak = (index: number) => {
    let count = 1;
    for (let i = index - 1; i >= 0; i--) {
      if (results[i] === results[index]) count++;
      else break;
    }
    return count;
  };

  const calculateTaiRatio = () => {
    const taiCount = results.filter((r) => r === "Tài").length;
    return results.length === 0 ? 0 : taiCount / results.length;
  };

  const calculateVolatility = (index: number) => {
    if (index < 5) return null;
    let changes = 0;
    for (let i = index - 5; i < index - 1; i++) {
      if (results[i] !== results[i + 1]) changes++;
    }
    return changes;
  };

  const weightedScore = (index: number) => {
    if (index < 3) return null;
    let score = 0;
    for (let i = 0; i < 3; i++) {
      if (results[index - 3 + i] === "Tài") score += weights[i];
    }
    return score;
  };

  const predictNext = (index: number) => {
    const streak = calculateStreak(index);
    const ratio = calculateTaiRatio();
    const volatility = calculateVolatility(index);
    const wScore = weightedScore(index);

    if (streak >= 4) return results[index] === "Tài" ? "Xỉu" : "Tài";
    if (ratio > 0.65) return "Xỉu";
    if (volatility !== null && volatility <= 1)
      return results[index] === "Tài" ? "Xỉu" : "Tài";
    if (wScore !== null) return wScore > 0.5 ? "Tài" : "Xỉu";
    return "Chưa đủ dữ liệu";
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex gap-2">
        <Input
          placeholder="Nhập kết quả (Tài hoặc Xỉu)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <Button onClick={handleAddResult}>Thêm</Button>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {results.map((result, index) => (
          <Card key={index} className="bg-white">
            <CardContent className="p-4">
              <p><strong>Phiên {index + 1}:</strong> {result}</p>
              <p>Chuỗi: {calculateStreak(index)}</p>
              <p>Tỷ lệ Tài: {(calculateTaiRatio() * 100).toFixed(1)}%</p>
              <p>Biến động 5 phiên: {calculateVolatility(index) ?? "N/A"}</p>
              <p>Weighted Score: {weightedScore(index)?.toFixed(2) ?? "N/A"}</p>
              <p><strong>Dự đoán:</strong> {predictNext(index)}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
