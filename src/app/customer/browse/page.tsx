"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useMockDataStore } from "@/store/mock-data-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Shield, Check } from "lucide-react";
import { toast } from "sonner";
import Confetti from "react-confetti";
import { useWindowSize } from "@/hooks/use-window-size";
import { PremiumCalculator } from "@/components/premium-calculator";
import { PolicyComparison } from "@/components/policy-comparison";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PaymentMethods } from "@/components/payment/payment-methods";

export default function BrowsePage() {
  const { products, addPolicy, initializeMockData } = useMockDataStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const { width, height } = useWindowSize();

  useEffect(() => {
    initializeMockData();
  }, [initializeMockData]);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePurchase = (productId: string) => {
    setSelectedProduct(productId);
    setShowPaymentDialog(true);
  };

  const handlePaymentComplete = (method: string, transactionId: string) => {
    if (!selectedProduct) return;
    
    const product = products.find((p) => p.id === selectedProduct);
    if (product) {
      const newPolicy = {
        id: Date.now().toString(),
        type: product.type as "motor" | "health" | "life" | "property",
        name: product.name,
        insurer: product.insurer,
        premium: product.basePremium,
        coverage: product.coverage,
        status: "active" as const,
        startDate: new Date().toISOString().split("T")[0],
        endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        customerId: "1", // Mock customer ID
      };
      addPolicy(newPolicy);
      setShowPaymentDialog(false);
      setShowConfetti(true);
      toast.success("Policy purchased!", {
        description: `${product.name} has been added to your policies. Transaction: ${transactionId}`,
        action: {
          label: "View",
          onClick: () => window.location.href = "/customer/policies",
        },
      });
      setTimeout(() => setShowConfetti(false), 3000);
      setSelectedProduct(null);
    }
  };

  const typeColors: Record<string, string> = {
    motor: "bg-blue-100 text-blue-700",
    health: "bg-green-100 text-green-700",
    life: "bg-purple-100 text-purple-700",
    property: "bg-orange-100 text-orange-700",
  };

  return (
    <div className="space-y-6">
      {showConfetti && width && height && (
        <Confetti width={width} height={height} recycle={false} />
      )}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Insurance Products</h1>
        <p className="text-gray-600">Find the perfect insurance coverage for your needs</p>
      </motion.div>

      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ y: -4, scale: 1.02 }}
          >
            <Card className="h-full hover:shadow-lg transition-all">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <Shield className="w-8 h-8 text-primary-600" />
                  <Badge className={typeColors[product.type] || "bg-gray-100 text-gray-700"}>
                    {product.type}
                  </Badge>
                </div>
                <CardTitle>{product.name}</CardTitle>
                <CardDescription>{product.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Coverage:</span>
                    <span className="font-semibold">FRW {product.coverage.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Premium:</span>
                    <span className="font-semibold text-primary-600">
                      FRW {product.basePremium.toLocaleString()}/year
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-700">Features:</p>
                  <ul className="space-y-1">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <Check className="w-4 h-4 text-accent-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button
                  className="w-full"
                  onClick={() => handlePurchase(product.id)}
                >
                  Purchase Policy
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <Search className="w-12 h-12 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600">No products found matching your search</p>
        </div>
      )}

      {/* Premium Calculator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <PremiumCalculator />
      </motion.div>

      {/* Policy Comparison */}
      {filteredProducts.length >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <PolicyComparison
            policies={filteredProducts.slice(0, 3).map((p) => ({
              id: p.id,
              name: p.name,
              premium: p.basePremium,
              coverage: p.coverage,
              insurer: p.insurer,
            }))}
            features={[
              {
                name: "Coverage Amount",
                policies: Object.fromEntries(
                  filteredProducts.slice(0, 3).map((p) => [p.id, `FRW ${p.coverage.toLocaleString()}`])
                ),
              },
              {
                name: "Premium",
                policies: Object.fromEntries(
                  filteredProducts.slice(0, 3).map((p) => [p.id, `FRW ${p.basePremium.toLocaleString()}/year`])
                ),
              },
              ...filteredProducts[0].features.map((feature) => ({
                name: feature,
                policies: Object.fromEntries(
                  filteredProducts.slice(0, 3).map((p) => [p.id, p.features.includes(feature)])
                ),
              })),
            ]}
          />
        </motion.div>
      )}

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Complete Payment</DialogTitle>
            <DialogDescription>
              {selectedProduct && products.find((p) => p.id === selectedProduct)?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedProduct && (
            <PaymentMethods
              amount={products.find((p) => p.id === selectedProduct)?.basePremium || 0}
              onPaymentComplete={handlePaymentComplete}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

