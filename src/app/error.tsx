"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <AlertTriangle className="h-16 w-16 text-crimson" />
        </div>
        <h2 className="text-2xl font-semibold text-white">
          Une erreur est survenue
        </h2>
        <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
          Nous sommes désolés, un problème inattendu s&apos;est produit.
        </p>
        <div className="mt-8">
          <Button
            size="lg"
            onClick={() => {
              window.location.href = "/";
            }}
          >
            Retour à l&apos;accueil
          </Button>
        </div>
      </div>
    </div>
  );
}
