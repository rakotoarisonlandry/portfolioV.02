import Image from "next/image";
import { Star, Quote } from "lucide-react";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  image: string;
  rating: number;
  text: string;
  project: string;
  company?: string;
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "SARRON Sandra",
    role: "Marketing et Communication",
    image: "/assets/sarron.png",
    rating: 4,
    text: "Landry excels at team collaboration and communication, consistently meets deadlines, and takes full ownership of his responsibilities.",
    project: "Plastikôo plateform",
    company: "Plastikôo",
  },
  {
    id: 2,
    name: "Nomena Andrianiaina",
    role: "Mobile Developer ",
    image: "/assets/nomena.png",
    rating: 4,
    text: "Working with Landry was a genuine pleasure. He demonstrated professionalism, active listening skills, and exceptional teamwork throughout our collaboration.",
    project: "Mobile app for fast AI-powered consultation",
    company: "Sekolintsika",
  },
  {
    id: 3,
    name: "Nomenjanahary Riry",
    role: "Mobile Developer",
    image: "/assets/riry.png",
    rating: 5,
    text: "I had the opportunity to collaborate with Landry on a mobile application development project. From the outset, he demonstrated remarkable adaptability to technical requirements, combining autonomous problem-solving with active listening skills. His energy and commitment to rapid, high-quality deliveries made the collaboration seamless and enjoyable.",
    project: "Sekolintsika plateform",
    company: "Sekolintsika",
  },
  {
    id: 4,
    name: " Razafindrabe Tanteliniaina Vanessa",
    role: "Designer and développeur",
    image: "/assets/vanessa.png",
    rating: 4,
    text: "Landry is someone serious and committed to what he does. He demonstrated responsiveness and collaboration throughout the project. He was a person who was: dynamic, a good listener, with strong adaptability skills.",
    project: "Plastikôo Web application.",
    company: "Plastikôo",
  },
  {
    id: 5,
    name: "RAKOTONDRAZAKA Fitia Ismael",
    role: "Backend Développer",
    image: "/assets/ismael.png",
    rating: 4.5,
    text: "He has unwavering motivation and a thirst for knowledge; he's the person you want on your team.",
    project: "SaaS Dashboard",
    company: "Freelance",
  },
];

export default function TestimonialPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="px-6 lg:px-8 mb-16">
        <div className="max-w-7xl mx-auto text-center">
          <div className="space-y-6">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-100 lg:text-6xl">
              <span className="bg-gradient-to-r from-yellow-400 to-purple-600 bg-clip-text text-transparent">Testimonials</span>
            </h1>
            <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-600 dark:text-gray-300">
              Don&apos;t just take my word for it. Here&apos;s what my colaborator
              have to say about working with me.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {/* <section className="px-6 lg:px-8 mb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="bg-gradient-to-r from-yellow-400 to-purple-600 bg-clip-text text-4xl font-bold text-transparent">50+</div>
              <p className="text-gray-600">Happy Clients</p>
            </div>
            <div className="space-y-2">
              <div className="bg-gradient-to-r from-yellow-400 to-purple-600 bg-clip-text text-4xl font-bold text-transparent">100%</div>
              <p className="text-gray-600">Satisfaction Rate</p>
            </div>
            <div className="space-y-2">
              <div className="bg-gradient-to-r from-yellow-400 to-purple-600 bg-clip-text text-4xl font-bold text-transparent">25+</div>
              <p className="text-gray-600">Projects Delivered</p>
            </div>
            <div className="space-y-2">
              <div className="bg-gradient-to-r from-yellow-400 to-purple-600 bg-clip-text text-4xl font-bold text-transparent">3+</div>
              <p className="text-gray-600">Years Experience</p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Testimonials Grid */}
      <section className="px-6 lg:px-8 mb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                data-cursor="card"
                className="relative rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:shadow-xl dark:border-[#39323f] dark:bg-[#1c1d23]"
              >
                <Quote
                  className="absolute top-6 right-6 text-orange-200"
                  size={32}
                />

                <div className="flex  items-center mb-6">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    width={60}
                    height={60}
                    className="rounded-full mr-4"
                  />
                  <div className="text-justify">
                    <h3 className="font-bold text-gray-900 dark:text-gray-100">
                      {testimonial.name}
                    </h3>
                    <p className="text-justify text-sm text-gray-600 dark:text-gray-300">
                      {testimonial.role}
                    </p>
                    <p className="text-gray-500 text-sm">
                      {testimonial.company}
                    </p>
                  </div>
                </div>

                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => {
                    if (i < Math.floor(testimonial.rating)) {
                      // Étoile pleine
                      return (
                        <Star
                          key={i}
                          className="text-yellow-400 fill-current"
                          size={16}
                        />
                      );
                    } else if (
                      i === Math.floor(testimonial.rating) &&
                      testimonial.rating % 1 !== 0
                    ) {
                      // Demi-étoile
                      return (
                        <div key={i} className="relative">
                          <Star
                            className="text-gray-300 fill-current"
                            size={16}
                          />
                          <div className="absolute left-0 top-0 w-1/2 overflow-hidden">
                            <Star
                              className="text-yellow-400 fill-current"
                              size={16}
                            />
                          </div>
                        </div>
                      );
                    } else {
                      return (
                        <Star
                          key={i}
                          className="text-gray-300 fill-current"
                          size={16}
                        />
                      );
                    }
                  })}
                </div>

                <p className="mb-4 text-justify leading-relaxed text-gray-700 dark:text-gray-300">
                  &quot;{testimonial.text}&quot;
                </p>

                <div className="border-t border-gray-100 pt-4">
                  <span className="text-sm font-medium text-orange-500">
                    {testimonial.project}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="px-6 lg:px-8 mb-20">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-3xl bg-gradient-to-r from-orange-50 to-yellow-50 p-12 text-center">
            <Quote className="text-orange-300 mx-auto mb-6" size={48} />
            <blockquote className="text-2xl lg:text-3xl font-medium text-gray-900 mb-8 leading-relaxed">
              &quot;Landry is not just a developer, he&apos;s a problem solver.
              He took our complex requirements and turned them into an elegant,
              user-friendly solution.&quot;
            </blockquote>

          </div>
        </div>
      </section>
    </div>
  );
}
