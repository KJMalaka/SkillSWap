import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/data";
import Link from "next/link";

export default function DashboardPage() {
  const userServices = services.slice(0, 2); // Mock data
  const userBookings = services.slice(2, 3); // Mock data

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <Button>Create New Service</Button>
      </div>

      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>My Services</CardTitle>
            <CardDescription>Services you are currently offering.</CardDescription>
          </CardHeader>
          <CardContent>
            {userServices.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {userServices.map((service) => (
                   <Link key={service.id} href={`/service/${service.id}`} className="group">
                    <ServiceCard service={service} />
                  </Link>
                ))}
              </div>
            ) : (
              <p>You haven't listed any services yet.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>My Bookings</CardTitle>
            <CardDescription>Your upcoming and past sessions.</CardDescription>
          </CardHeader>
          <CardContent>
            {userBookings.length > 0 ? (
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {userBookings.map((service) => (
                  <Link key={service.id} href={`/service/${service.id}`} className="group">
                    <ServiceCard service={service} />
                  </Link>
                ))}
              </div>
            ) : (
              <p>You have no bookings.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
