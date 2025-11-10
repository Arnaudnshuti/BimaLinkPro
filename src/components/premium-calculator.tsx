"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calculator, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

interface PremiumCalculatorProps {
  basePremium?: number;
  coverage?: number;
  onCalculate?: (premium: number) => void;
}

export function PremiumCalculator({
  basePremium = 150000,
  coverage = 5000000,
  onCalculate,
}: PremiumCalculatorProps) {
  const [formData, setFormData] = useState({
    coverage: coverage.toString(),
    age: "30",
    vehicleValue: "5000000",
    noClaimsBonus: "0",
  });

  const calculatePremium = () => {
    const cov = parseFloat(formData.coverage) || 0;
    const age = parseFloat(formData.age) || 30;
    const vehicleValue = parseFloat(formData.vehicleValue) || 5000000;
    const noClaimsBonus = parseFloat(formData.noClaimsBonus) || 0;

    // Base calculation
    let premium = basePremium;

    // Age factor (younger drivers pay more)
    if (age < 25) premium *= 1.3;
    else if (age < 30) premium *= 1.15;
    else if (age >= 50) premium *= 0.9;

    // Coverage factor
    const coverageFactor = cov / 5000000;
    premium *= coverageFactor;

    // Vehicle value factor
    const valueFactor = vehicleValue / 5000000;
    premium *= valueFactor;

    // No claims bonus (discount)
    premium *= 1 - noClaimsBonus / 100;

    const finalPremium = Math.round(premium);
    if (onCalculate) {
      onCalculate(finalPremium);
    }
    return finalPremium;
  };

  const [calculatedPremium, setCalculatedPremium] = useState<number | null>(null);

  const handleCalculate = () => {
    const premium = calculatePremium();
    setCalculatedPremium(premium);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-primary-600" />
          <CardTitle>Premium Calculator</CardTitle>
        </div>
        <CardDescription>Calculate your insurance premium in real-time</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="coverage">Coverage Amount (FRW)</Label>
            <Input
              id="coverage"
              type="number"
              value={formData.coverage}
              onChange={(e) => setFormData({ ...formData, coverage: e.target.value })}
              placeholder="5000000"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="age">Age</Label>
            <Input
              id="age"
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              placeholder="30"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="vehicleValue">Vehicle Value (FRW)</Label>
            <Input
              id="vehicleValue"
              type="number"
              value={formData.vehicleValue}
              onChange={(e) => setFormData({ ...formData, vehicleValue: e.target.value })}
              placeholder="5000000"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="noClaimsBonus">No Claims Bonus (%)</Label>
            <Input
              id="noClaimsBonus"
              type="number"
              value={formData.noClaimsBonus}
              onChange={(e) => setFormData({ ...formData, noClaimsBonus: e.target.value })}
              placeholder="0"
              max="50"
            />
          </div>
        </div>
        <Button onClick={handleCalculate} className="w-full">
          <Calculator className="w-4 h-4 mr-2" />
          Calculate Premium
        </Button>
        {calculatedPremium !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Estimated Premium</p>
                <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  FRW {calculatedPremium.toLocaleString()}/year
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-primary-600 dark:text-primary-400" />
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}

