import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Zap,
  Shield,
  BarChart3,
  Users,
  Clock,
  CheckCircle,
  ChevronRight,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Built on modern infrastructure for blazing fast performance and reliability.",
  },
  {
    icon: Shield,
    title: "Secure by Default",
    description:
      "Enterprise-grade security with encryption at rest and in transit.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description:
      "Get insights into your usage with detailed analytics and reporting.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Work together seamlessly with built-in team features and permissions.",
  },
  {
    icon: Clock,
    title: "99.9% Uptime",
    description:
      "Reliable infrastructure backed by our uptime SLA guarantee.",
  },
  {
    icon: CheckCircle,
    title: "Easy Integration",
    description:
      "Connect with your favorite tools using our REST API and webhooks.",
  },
];

const faqs = [
  {
    question: "How does the free trial work?",
    answer:
      "Start with a 14-day free trial of our Pro plan. No credit card required. You can downgrade to Free at any time.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your billing period.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, Mastercard, American Express) through our secure payment processor, Stripe.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Yes, we offer a 30-day money-back guarantee. If you're not satisfied, contact us for a full refund.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <Badge variant="secondary" className="mb-6">
            Now in Public Beta
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 max-w-3xl mx-auto">
            Build amazing products{" "}
            <span className="text-zinc-400">faster than ever</span>
          </h1>
          <p className="text-xl text-zinc-500 mb-8 max-w-2xl mx-auto">
            The modern platform for building, deploying, and scaling your SaaS
            applications. Start free, scale infinitely.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="px-8">
                Get Started Free
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="px-8">
                Learn More
              </Button>
            </Link>
          </div>
          <p className="mt-6 text-sm text-zinc-500">
            No credit card required. Start building in minutes.
          </p>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 border-y border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="container mx-auto max-w-6xl px-4">
          <p className="text-center text-sm text-zinc-500 mb-8">
            Trusted by developers at
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50">
            {["Company A", "Company B", "Company C", "Company D", "Company E"].map(
              (company) => (
                <span
                  key={company}
                  className="text-xl font-bold text-zinc-400"
                >
                  {company}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Features
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything you need to succeed
            </h2>
            <p className="text-xl text-zinc-500 max-w-2xl mx-auto">
              Powerful features to help you build, launch, and grow your
              application.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="h-12 w-12 rounded-lg bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-zinc-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-zinc-900 dark:bg-zinc-50">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-zinc-900 mb-4">
            Ready to get started?
          </h2>
          <p className="text-xl text-zinc-400 dark:text-zinc-600 mb-8 max-w-2xl mx-auto">
            Join thousands of developers building amazing products with our
            platform.
          </p>
          <Link href="/signup">
            <Button
              size="lg"
              className="bg-white text-zinc-900 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800"
            >
              Start Building for Free
            </Button>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 md:py-32">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              FAQ
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently asked questions
            </h2>
            <p className="text-xl text-zinc-500">
              Everything you need to know about our platform.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-6 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
              >
                <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
                <p className="text-zinc-500">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
