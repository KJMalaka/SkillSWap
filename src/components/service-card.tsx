import Image from "next/image";
import { Star, Coins, CircleDollarSign } from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Service } from "@/lib/types";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3]">
          <Image
            src={service.images[0]}
            alt={service.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            data-ai-hint="skill service"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4 space-y-2">
        <div className="flex justify-between items-start">
            <Badge variant="secondary">{service.category}</Badge>
            <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-sm font-medium">{service.rating.toFixed(1)}</span>
                <span className="text-xs text-muted-foreground">({service.reviewCount})</span>
            </div>
        </div>
        <h3 className="font-semibold font-headline text-lg leading-tight truncate">
          {service.title}
        </h3>
        <div className="flex items-center gap-2 text-sm pt-1">
          <Avatar className="h-6 w-6">
            <AvatarImage src={service.provider.avatarUrl} alt={service.provider.name} />
            <AvatarFallback>
              {service.provider.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <span className="text-muted-foreground">{service.provider.name}</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-end items-center gap-4 bg-card">
        {service.price.credits && (
            <div className="flex items-center gap-1.5 font-semibold text-primary">
                <Coins className="w-5 h-5" />
                <span>{service.price.credits}</span>
            </div>
        )}
        {service.price.cash && (
            <div className="flex items-center gap-1.5 font-semibold text-emerald-600">
                <CircleDollarSign className="w-5 h-5" />
                <span>${service.price.cash.toFixed(2)}</span>
            </div>
        )}
      </CardFooter>
    </Card>
  );
}
