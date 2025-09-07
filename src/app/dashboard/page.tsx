import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Briefcase,
  CheckCircle,
  PlusCircle,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const activities = [
  {
    id: 1,
    type: "booking",
    text: "You received a new booking for 'Graphic Design & Logo Creation'.",
    date: "2 days ago",
  },
  {
    id: 2,
    type: "credit",
    text: "You spent R400.00 on 'Web Development Tutoring'.",
    date: "3 days ago",
  },
  {
    id: 3,
    type: "service",
    text: "You listed a new service: 'Mobile App Prototyping'.",
    date: "5 days ago",
  },
];

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Welcome back, Katlego Malaka!</h1>
        <p className="text-muted-foreground">
          Here's a snapshot of your SkillSwap activity.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Link href="/my-services">
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">My Services</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs text-muted-foreground">
                active listings
              </p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/my-bookings">
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">My Bookings</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1</div>
              <p className="text-xs text-muted-foreground">
                upcoming session
              </p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/my-bookings?tab=completed">
           <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground">
                sessions completed
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {activities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2 rounded-full">
                    {activity.type === "booking" && <BookOpen className="h-5 w-5 text-primary" />}
                    {activity.type === "credit" && <Briefcase className="h-5 w-5 text-primary" />}
                    {activity.type === "service" && <CheckCircle className="h-5 w-5 text-primary" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">{activity.text}</p>
                    <p className="text-xs text-muted-foreground">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle>List a New Skill</CardTitle>
              <CardDescription className="text-primary-foreground/80">
                Ready to share your expertise? Start earning by listing a new service today.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/services/new">
                <Button variant="secondary" className="w-full">
                  <PlusCircle className="mr-2" />
                  Create New Service
                </Button>
              </Link>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle>Explore & Learn</CardTitle>
              <CardDescription>
                Discover new skills and connect with talented providers in your city.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/">
                <Button variant="outline" className="w-full">
                  Browse All Services
                  <ArrowRight className="ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
