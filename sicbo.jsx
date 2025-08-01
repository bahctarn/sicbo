import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SicboTracker() {
  const [results, setResults] = useState([]);

  const handleAddResult = (result) => {
    setResults((prev) => [...prev, result]);
  };

  const getStreak = () => {
    if (results.length === 0) return 0;
    const last = results[results.length - 1];
    let streak = 1;
    for (let i = results.length - 2; i >= 0; i--) {
      if (results[i] === last) streak++;
      else break;
    }
    return streak;
  };

  const countResults = (value) => results.filter((r) => r === value).length;

  const getVolatility = (window = 5) => {
    let changes = 0;
    for (let i = results.length - window; i < results.length - 1; i++) {
      if (results[i] && results[i + 1] && results[i] !== results[i + 1]) {
        changes++;
      }
    }
    return changes;
  };

  const getWeightedScore = () => {
    const weights = [0.5, 0.3, 0.2];
    let score = 0;
    for (let i = 0; i < weights.length; i++) {
      const val = results[results.length - 1 - i];
      if (val === "Tài") score += weights[i];
    }
    return score;
  };

  const predictNext = () => {
    const streak = getStreak();
    const last = results[results.length - 1];
    const taiCount = countResults("Tài");
    const total = results.length;
    const ratio = taiCount / total;
    const volatility = getVolatility();
    const weightedScore = getWeightedScore();

    if (streak >= 4) return last === "Tài" ? "Xỉu" : "Tài";
    if (ratio > 0.65) return "Xỉu";
    if (volatility <= 1) return last === "Tài" ? "Xỉu" : "Tài";
    return weightedScore > 0.5 ? "Tài" : "Xỉu";
  };

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Sicbo 20s Tracker Nâng Cao</h1>

      <div className="flex space-x-2">
        <Button onClick={() => handleAddResult("Tài")} variant="default">Tài</Button>
        <Button onClick={() => handleAddResult("Xỉu")} variant="secondary">Xỉu</Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold">Kết quả gần đây</h2>
          <div className="mt-2 flex flex-wrap gap-1">
            {results.map((res, idx) => (
              <span
                key={idx}
                className={`px-2 py-1 rounded-full text-white text-sm ${res === "Tài" ? "bg-green-600" : "bg-blue-600"}`}
              >
                {res}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4 space-y-2">
          <div>🔁 Chuỗi hiện tại: {getStreak()} lần {results[results.length - 1] || "-"}</div>
          <div>📊 Tổng Tài: {countResults("Tài")}, Tổng Xỉu: {countResults("Xỉu")}</div>
          <div>📉 Biến động 5 phiên gần nhất: {getVolatility()}</div>
          <div>⚖️ Tỷ lệ Tài: {((countResults("Tài") / results.length) * 100).toFixed(1)}%</div>
          <div>🔢 Weighted Score: {(getWeightedScore() * 100).toFixed(1)}%</div>
          <div>🔮 Dự đoán tiếp theo: <strong>{results.length >= 5 ? predictNext() : "Chưa đủ dữ liệu"}</strong></div>
        </CardContent>
      </Card>
    </div>
  );
}
