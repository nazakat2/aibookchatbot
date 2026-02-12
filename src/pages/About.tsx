import { BookOpen, Users, Heart, Award, Target, Sparkles, PenTool, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/layout/Footer";
import { useStats, formatNumber } from "@/hooks/useStats";

export default function About() {
  const { data: stats, isLoading: statsLoading } = useStats();
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    {
      name: "Kanza",
      role: "Head of Design",
      image: "/kanza.jpg",
    },
    {
      name: "Sarim",
      role: "Lead Developer",
      image: "/sarim.png",
    },
  ];

  const values = [
    {
      icon: Heart,
      title: "Passion for Reading",
      description: "We believe in the transformative power of books and stories.",
    },
    {
      icon: Users,
      title: "Community First",
      description: "Building connections between readers and writers worldwide.",
    },
    {
      icon: Sparkles,
      title: "Innovation",
      description: "Using AI to enhance the reading and writing experience.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to delivering the best digital library experience.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <BookOpen className="h-5 w-5" />
              <span className="text-sm font-medium">About Libraria</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Empowering Readers & Writers
              <span className="text-primary block mt-2">Around the World</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Libraria is more than just a digital library. We're a community of book lovers, 
              storytellers, and dreamers united by our passion for the written word. Our mission 
              is to make reading accessible, enjoyable, and enriching for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-primary mb-4">
                <Target className="h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-wider">Our Mission</span>
              </div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                Making Literature Accessible to Everyone
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Founded in 2024, Libraria was born from a simple idea: everyone deserves access 
                to great literature. We've combined cutting-edge AI technology with a vast 
                collection of books to create a platform that adapts to your reading preferences.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Whether you're a casual reader looking for your next favorite book, or an aspiring 
                writer seeking to share your stories with the world, Libraria provides the tools 
                and community you need to thrive.
              </p>
            </div>
            <div className="relative">
              <div className="rounded-2xl bg-violet-50 p-8 flex items-center justify-center">
                {statsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-violet-600" />
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-violet-100 flex items-center justify-center">
                        <BookOpen className="h-6 w-6 text-violet-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-gray-900">
                          {formatNumber(stats?.booksCount || 0)}
                        </p>
                        <p className="text-sm text-gray-500">Books</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-violet-100 flex items-center justify-center">
                        <Users className="h-6 w-6 text-violet-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-gray-900">
                          {formatNumber(stats?.readersCount || 0)}
                        </p>
                        <p className="text-sm text-gray-500">Readers</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-violet-100 flex items-center justify-center">
                        <PenTool className="h-6 w-6 text-violet-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-gray-900">
                          {formatNumber(stats?.writersCount || 0)}
                        </p>
                        <p className="text-sm text-gray-500">Writers</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These core values guide everything we do at Libraria.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The passionate people behind Libraria who work tirelessly to bring you the best reading experience.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-4 mx-auto w-32 h-32">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover border-4 border-primary/20 group-hover:border-primary transition-colors"
                  />
                </div>
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
