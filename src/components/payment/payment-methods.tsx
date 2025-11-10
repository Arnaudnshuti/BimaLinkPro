"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Smartphone, CreditCard } from "lucide-react";
import { toast } from "sonner";

interface PaymentMethodsProps {
  amount: number;
  onPaymentComplete?: (method: string, transactionId: string) => void;
}

export function PaymentMethods({ amount, onPaymentComplete }: PaymentMethodsProps) {
  const [selectedMethod, setSelectedMethod] = useState<string>("");
  const [processing, setProcessing] = useState(false);

  const paymentMethods = [
    {
      id: "mtn-momo",
      name: "MTN Mobile Money",
      icon: (
        <div className="w-12 h-12 rounded-lg bg-yellow-500 flex items-center justify-center text-white font-bold text-lg">
          MTN
        </div>
      ),
      color: "border-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-900/20",
      description: "Pay via MTN Mobile Money",
    },
    {
      id: "airtel-money",
      name: "Airtel Money",
      icon: (
        <div className="w-12 h-12 rounded-lg bg-red-600 flex items-center justify-center text-white font-bold text-lg">
          AM
        </div>
      ),
      color: "border-red-600 hover:bg-red-50 dark:hover:bg-red-900/20",
      description: "Pay via Airtel Money",
    },
    {
      id: "card",
      name: "Credit/Debit Card",
      icon: <CreditCard className="w-12 h-12 text-primary-600" />,
      color: "border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20",
      description: "Pay with card (Visa, Mastercard)",
    },
  ];

  const handlePayment = async () => {
    if (!selectedMethod) {
      toast.error("Please select a payment method");
      return;
    }

    setProcessing(true);
    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const transactionId = `TXN${Date.now()}`;
      toast.success("Payment successful!", {
        description: `Transaction ID: ${transactionId}`,
      });
      if (onPaymentComplete) {
        onPaymentComplete(selectedMethod, transactionId);
      }
    } catch (error) {
      toast.error("Payment failed", {
        description: "Please try again",
      });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Pay FRW {amount.toLocaleString()}
        </h3>
        <p className="text-gray-600 dark:text-gray-400">Select your preferred payment method</p>
      </div>

      <RadioGroup value={selectedMethod} onValueChange={setSelectedMethod}>
        <div className="space-y-3">
          {paymentMethods.map((method) => (
            <motion.div
              key={method.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Label
                htmlFor={method.id}
                className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedMethod === method.id
                    ? `${method.color} bg-opacity-10`
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                }`}
              >
                <RadioGroupItem value={method.id} id={method.id} className="sr-only" />
                <div className="flex items-center gap-4 flex-1">
                  {method.icon}
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 dark:text-white">{method.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{method.description}</div>
                  </div>
                  {selectedMethod === method.id && (
                    <CheckCircle2 className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  )}
                </div>
              </Label>
            </motion.div>
          ))}
        </div>
      </RadioGroup>

      <Button
        onClick={handlePayment}
        disabled={!selectedMethod || processing}
        className="w-full"
        size="lg"
      >
        {processing ? (
          <>
            <Smartphone className="w-5 h-5 mr-2 animate-spin" />
            Processing Payment...
          </>
        ) : (
          <>
            <Smartphone className="w-5 h-5 mr-2" />
            Pay FRW {amount.toLocaleString()}
          </>
        )}
      </Button>

      <div className="text-xs text-center text-gray-500 dark:text-gray-400">
        <p>Your payment is secure and encrypted</p>
        <p className="mt-1">BNR Compliant Payment Gateway</p>
      </div>
    </div>
  );
}

