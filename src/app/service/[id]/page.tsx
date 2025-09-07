
"use client"

import { useState } from "react";
import Image from "next/image";
import { services } from "@/lib/data";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Tag, User, MapPin } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { BookingForm } from "@/components/booking-form";

export default function ServiceDetailPage({ params }: { params: { id: string } }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const service = services.find((s) => s.id === params.id);

  if (!service) {
    notFound();
  }

  const handleBookingSuccess = () => {
    setDialogOpen(false);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="flex flex-col gap-4">
           <Carousel className="w-full">
            <CarouselContent>
              {service.images.map((img, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-[4/3] relative rounded-lg overflow-hidden border">
                    <Image
                      src={img}
                      alt={`${service.title} image ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      data-ai-hint="skill service"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <Badge variant="secondary">{service.category}</Badge>
            <h1 className="text-3xl lg:text-4xl font-bold font-headline mt-2">{service.title}</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarImage src={service.provider.avatarUrl} alt={service.provider.name} />
                <AvatarFallback>{service.provider.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="font-medium">{service.provider.name}</span>
            </div>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span className="font-bold text-lg">{service.rating.toFixed(1)}</span>
              <span className="text-sm text-muted-foreground">({service.reviewCount} reviews)</span>
            </div>
          </div>
          
          <p className="text-lg text-muted-foreground">{service.description}</p>
          
          <div className="bg-muted/50 rounded-lg p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-center sm:text-left">
              <p className="text-sm text-muted-foreground">Price</p>
              <p className="text-3xl font-bold font-headline text-primary">
                R{service.price.cash?.toFixed(2)}
              </p>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="w-full sm:w-auto">
                  Book Session
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Book a session</DialogTitle>
                  <DialogDescription>
                    Fill in the details below to book your session for "{service.title}".
                  </DialogDescription>
                </DialogHeader>
                <BookingForm service={service} onBookingSuccess={handleBookingSuccess} />
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
             <div className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                <Tag className="w-5 h-5 text-primary" />
                <div>
                    <p className="text-muted-foreground">Category</p>
                    <p className="font-medium">{service.category}</p>
                </div>
            </div>
             <div className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                    <p className="text-muted-foreground">Location</p>
                    <p className="font-medium">Cape Town</p>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
