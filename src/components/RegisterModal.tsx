import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface RegisterModalProps {
  open: boolean;
  onClose: () => void;
}

export const RegisterModal = ({ open, onClose }: RegisterModalProps) => {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [courseInterest, setCourseInterest] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Registration Submitted!",
      description: "We'll get back to you shortly.",
    });
    setName("");
    setEmail("");
    setPhone("");
    setCourseInterest("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">Register at AIVIIO</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-2">
          <div>
            <Label htmlFor="reg-name">Full Name</Label>
            <Input id="reg-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
          </div>
          <div>
            <Label htmlFor="reg-email">Email</Label>
            <Input id="reg-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
          </div>
          <div>
            <Label htmlFor="reg-phone">Phone</Label>
            <Input id="reg-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" />
          </div>
          <div>
            <Label htmlFor="reg-course">Course Interest</Label>
            <Select value={courseInterest} onValueChange={setCourseInterest}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="generative-ai">Generative AI</SelectItem>
                <SelectItem value="ai-ml">AI & ML</SelectItem>
                <SelectItem value="data-science">Data Science with AI</SelectItem>
                <SelectItem value="cyber-security">Cyber Security with AI</SelectItem>
                <SelectItem value="business-analytics">Business Analytics with AI</SelectItem>
                <SelectItem value="data-analytics">Data Analytics with AI</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" className="mt-2 w-full">Register Now</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
