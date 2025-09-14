import { useEffect, useState } from "react";
import { Users, Calendar, Gift, MapPin } from "lucide-react";

const stats = [
  {
    icon: Users,
    label: "Active Members",
    value: 87,
    suffix: "",
    description: "Registered community members"
  },
  {
    icon: Calendar,
    label: "Events This Month",
    value: 1,
    suffix: "",
    description: "Grand Launch"
  },
  {
    icon: Gift,
    label: "Welfare Distributions",
    value: 0,
    suffix: "",
    description: "Successful support cases this year"
  },
  {
    icon: MapPin,
    label: "Years Serving",
    value: 1,
    suffix: "+",
    description: "Year of community service"
  }
];

function AnimatedCounter({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, duration]);

  return <span>{count.toLocaleString()}</span>;
}

export function StatsSection() {
  return (
    <section className="py-16 bg-gradient-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Community by Numbers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Together we've built something special. These numbers represent real people, real impact, and real change in our community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-6 shadow-soft hover:shadow-medium transition-shadow border border-border"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-lg mx-auto mb-4">
                <stat.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground mb-1">
                  <AnimatedCounter target={stat.value} />
                  {stat.suffix}
                </div>
                <div className="text-lg font-semibold text-primary mb-2">
                  {stat.label}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Live indicator */}
        <div className="flex items-center justify-center mt-8">
          <div className="flex items-center space-x-2 bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20">
            <div className="w-2 h-2 bg-secondary rounded-full animate-bounce-gentle"></div>
            <span className="text-sm font-medium text-secondary">Live member count updated in real-time</span>
          </div>
        </div>
      </div>
    </section>
  );
}