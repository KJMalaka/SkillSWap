
"use client"

import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const upcomingBookings = [
  {
    id: 'b1',
    serviceTitle: 'Graphic Design & Logo Creation',
    providerName: 'Andile M.',
    providerAvatar: 'https://picsum.photos/seed/p1/100',
    date: '2024-08-15',
    time: '14:00',
    status: 'Confirmed'
  },
  {
    id: 'b2',
    serviceTitle: 'Video Editing for YouTube',
    providerName: 'Chris T.',
    providerAvatar: 'https://picsum.photos/seed/p3/100',
    date: '2024-08-20',
    time: '10:00',
    status: 'Confirmed'
  }
];

const completedBookings = [
    {
        id: 'c1',
        serviceTitle: 'Web Development Tutoring',
        providerName: 'Buhle K.',
        providerAvatar: 'https://picsum.photos/seed/p2/100',
        date: '2024-07-10',
        status: 'Completed'
    },
    {
        id: 'c2',
        serviceTitle: 'Event Photography in CPT',
        providerName: 'Chris T.',
        providerAvatar: 'https://picsum.photos/seed/p3/100',
        date: '2024-06-25',
        status: 'Completed'
    }
];

export default function MyBookingsPage() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get('tab') || 'upcoming';

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline">My Bookings</h1>
        <p className="text-muted-foreground">View your upcoming and past sessions.</p>
      </div>

      <Tabs defaultValue={defaultTab}>
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {upcomingBookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src={booking.providerAvatar} alt={booking.providerName} />
                                <AvatarFallback>{booking.providerName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-medium">{booking.serviceTitle}</p>
                                <p className="text-sm text-muted-foreground">{booking.providerName}</p>
                            </div>
                        </div>
                      </TableCell>
                      <TableCell>
                          {new Date(booking.date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric'})} at {booking.time}
                      </TableCell>
                       <TableCell>
                        <Badge variant={booking.status === 'Confirmed' ? 'default' : 'secondary'}>{booking.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="completed">
           <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {completedBookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src={booking.providerAvatar} alt={booking.providerName} />
                                <AvatarFallback>{booking.providerName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-medium">{booking.serviceTitle}</p>
                                <p className="text-sm text-muted-foreground">{booking.providerName}</p>
                            </div>
                        </div>
                      </TableCell>
                      <TableCell>
                          {new Date(booking.date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric'})}
                      </TableCell>
                       <TableCell>
                        <Badge variant="outline">{booking.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
