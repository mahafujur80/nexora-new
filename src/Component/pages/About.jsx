import { Link } from "react-router";
import { FiArrowRight, FiAward, FiCompass, FiHeart } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const pillars = [
  {
    icon: FiCompass,
    title: "Our Mission",
    description:
      "Make online shopping effortless with clean interfaces, transparent specs, and fast state updates.",
  },
  {
    icon: FiAward,
    title: "Our Vision",
    description:
      "Deliver a cohesive storefront, authentication flow, and admin dashboard powered by modern React tools.",
  },
  {
    icon: FiHeart,
    title: "Our Promise",
    description:
      "Focus on reliability, accessibility, and delightful user experience across every screen size.",
  },
];

const About = () => {
  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-primary font-semibold text-xs uppercase tracking-wider">
            About Nexora
          </p>
          <h1 className="text-4xl md:text-5xl font-black mt-3 leading-tight">
            Shopping Made Simple, Smart and Better.
          </h1>
          <p className="text-muted-foreground leading-relaxed mt-5">
            Nexora is an e-commerce platform built with React, Redux Toolkit,
            shadcn/ui, and the DummyJSON Products API. It demonstrates three
            coordinated layouts—Main Storefront, Auth Portal, and Admin
            Dashboard—sharing unified state.
          </p>
          <div className="flex flex-wrap gap-3 mt-7">
            <Button size="lg" asChild>
              <Link to="/shop">
                Explore Products <FiArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/dashboard">View Dashboard</Link>
            </Button>
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
          alt="Nexora shopping experience"
          className="w-full h-[380px] object-cover rounded-3xl shadow-lg"
        />
      </div>

      <div className="grid sm:grid-cols-3 gap-6 mt-20">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <Card key={pillar.title} className="bg-muted/20">
              <CardContent className="p-7 text-center space-y-3">
                <div className="mx-auto h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold">{pillar.title}</h2>
                <p className="text-sm text-muted-foreground">
                  {pillar.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default About;
