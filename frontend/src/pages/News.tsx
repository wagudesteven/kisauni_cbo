import { useEffect, useState } from "react";
import axios from "axios";
import { Navbar } from "@/components/ui/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Users, Gift, AlertCircle } from "lucide-react";

// 🔹 Types aligned with Django serializers
interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  image?: string;
  created_at: string;
}

interface NewsItem {
  id: number;
  title: string;
  body: string;
  published_at: string;
  active: boolean;
}

const getCategoryColor = (category: string) => {
  switch (category) {
    case "welfare":
      return "bg-secondary/10 text-secondary border-secondary/20";
    case "membership":
      return "bg-primary/10 text-primary border-primary/20";
    case "development":
      return "bg-accent/10 text-accent border-accent/20";
    case "governance":
      return "bg-muted text-muted-foreground border-muted/20";
    default:
      return "bg-muted/10 text-muted-foreground border-muted/20";
  }
};

const getPriorityIcon = (priority: string) => {
  if (priority === "high") {
    return <AlertCircle className="w-4 h-4 text-destructive" />;
  }
  return null;
};

const getEventTypeColor = (type: string) => {
  switch (type) {
    case "meeting":
      return "bg-primary/10 text-primary border-primary/20";
    case "welfare":
      return "bg-secondary/10 text-secondary border-secondary/20";
    case "workshop":
      return "bg-accent/10 text-accent border-accent/20";
    default:
      return "bg-muted/10 text-muted-foreground border-muted/20";
  }
};

const News = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [eventsRes, newsRes] = await Promise.all([
          axios.get("http://127.0.0.1:8000/api/events/"),
          axios.get("http://127.0.0.1:8000/api/news/")
        ]);
        setEvents(eventsRes.data);
        setNews(newsRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <p className="text-center py-10">Loading news & events...</p>;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* 🔹 Header */}
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            News & Events
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Stay updated with the latest community news, welfare distributions, and upcoming events.
          </p>
        </div>
      </section>

      {/* 🔹 Latest News */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Latest News
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Recent updates and announcements from our community organization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {news.map((article) => (
              <Card key={article.id} className="hover:shadow-medium transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    {/* 🟢 Category is not in Django yet, you can add a field later */}
                    <Badge className={getCategoryColor("governance")}>
                      News
                    </Badge>
                    {getPriorityIcon("normal")}
                  </div>
                  <CardTitle className="text-xl line-clamp-2">{article.title}</CardTitle>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(article.published_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {article.body}
                  </p>
                  <Button variant="outline" size="sm">
                    Read More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 🔹 Events Calendar */}
      <section className="py-16 bg-community-light/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Upcoming Events Calendar
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Mark your calendar for these important community events and meetings
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {events.map((event) => (
              <Card key={event.id} className="hover:shadow-medium transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <Badge className={getEventTypeColor("meeting")}>
                      Event
                    </Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="w-4 h-4 mr-1" />
                      {Math.floor(Math.random() * 100)} expected
                    </div>
                  </div>
                  <CardTitle className="text-xl">{event.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Calendar className="w-4 h-4 mr-2 text-primary" />
                    <span>{new Date(event.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    })}</span>
                  </div>

                  <div className="flex items-center text-sm">
                    <Clock className="w-4 h-4 mr-2 text-primary" />
                    <span>{new Date(event.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                  </div>

                  <div className="flex items-center text-sm">
                    <MapPin className="w-4 h-4 mr-2 text-primary" />
                    <span>{event.location}</span>
                  </div>

                  {event.image && (
                    <img
                      src={`http://127.0.0.1:8000${event.image}`}
                      alt={event.title}
                      className="mt-3 rounded-lg"
                    />
                  )}

                  <Button className="w-full mt-4">
                    Add to Calendar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;
