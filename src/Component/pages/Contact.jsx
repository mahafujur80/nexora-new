import { useState } from "react";
import { FiCheckCircle, FiClock, FiMail, FiPhone, FiSend } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  };

  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
      <div className="text-center max-w-xl mx-auto mb-12">
        <p className="text-primary font-semibold text-xs uppercase tracking-wider">
          Get In Touch
        </p>
        <h1 className="text-4xl md:text-5xl font-black mt-2">Contact Us</h1>
        <p className="text-muted-foreground mt-3">
          Have a question about an order, product, or integration? Send us a
          message.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        <Card className="bg-muted/30">
          <CardContent className="p-8 space-y-7">
            <div>
              <h2 className="text-2xl font-bold">Let's Talk</h2>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                Our support team responds within 24 hours on business days.
              </p>
            </div>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                  <FiMail className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-muted-foreground">support@nexora.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                  <FiPhone className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p className="text-muted-foreground">+880 1234-567890</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                  <FiClock className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-semibold">Business Hours</h3>
                  <p className="text-muted-foreground">
                    Saturday - Thursday, 9 AM - 6 PM
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="contact-name">Your Name</Label>
                <Input
                  id="contact-name"
                  required
                  placeholder="Enter your name"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-email">Email Address</Label>
                <Input
                  id="contact-email"
                  required
                  type="email"
                  placeholder="Enter your email"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-subject">Subject</Label>
                <Input
                  id="contact-subject"
                  required
                  placeholder="Enter subject"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="Write your message..."
                />
              </div>

              {sent && (
                <div className="flex items-center gap-2 rounded-lg bg-emerald-50 text-emerald-700 px-3 py-2 text-sm">
                  <FiCheckCircle className="h-4 w-4" />
                  Thank you! Your message has been received.
                </div>
              )}

              <Button type="submit" size="lg" className="w-full sm:w-auto">
                <FiSend className="h-4 w-4" /> Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
