import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";

interface ContactFormProps {
    serviceType: 'farming' | 'real-estate' | 'legal' | 'general' | 'tax';
    theme?: {
        accent: string;
    };
}

interface FormValues {
    name: string;
    email: string;
    phone: string;
    message: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ 
    serviceType, 
    theme 
}) => {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const form = useForm<FormValues>({
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            message: "",
        },
    });

    const onSubmit = async (data: FormValues) => {
        setStatus('loading');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    phone: data.phone,
                    message: data.message,
                    serviceType,
                }),
            });

            const result = await response.json();

            if (response.ok && result.success) {
                setStatus('success');
                form.reset();
            } else {
                console.error('Contact API error:', result.error || 'Unknown error');
                setStatus('error');
            }
        } catch (error) {
            console.error('Contact form error:', error);
            setStatus('error');
        }
    };

    const accentColor = theme?.accent || '#3b82f6';

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                    control={form.control}
                    name="name"
                    rules={{
                        required: "Name is required",
                        minLength: {
                            value: 2,
                            message: "Name must be at least 2 characters"
                        }
                    }}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-slate-200">Name</FormLabel>
                            <FormControl>
                                <Input 
                                    placeholder="Your name" 
                                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                                    {...field} 
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="email"
                    rules={{
                        required: "Email is required",
                        pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address"
                        }
                    }}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-slate-200">Email</FormLabel>
                            <FormControl>
                                <Input 
                                    type="email" 
                                    placeholder="your.email@example.com" 
                                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                                    {...field} 
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="phone"
                    rules={{
                        required: "Phone number is required"
                    }}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-slate-200">Phone</FormLabel>
                            <FormControl>
                                <Input 
                                    type="tel" 
                                    placeholder="Your phone number" 
                                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                                    {...field} 
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="message"
                    rules={{
                        required: "Message is required",
                        minLength: {
                            value: 10,
                            message: "Message must be at least 10 characters"
                        }
                    }}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-slate-200">Message</FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder="How can we help you?"
                                    className="min-h-[120px] bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button
                    type="submit"
                    className="w-full font-semibold"
                    disabled={status === 'loading'}
                    style={{ backgroundColor: accentColor }}
                >
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                </Button>

                {status === 'success' && (
                    <p className="text-green-400 text-center text-sm">Message sent successfully!</p>
                )}

                {status === 'error' && (
                    <p className="text-red-400 text-center text-sm">Failed to send message. Please try again.</p>
                )}
            </form>
        </Form>
    );
};

export default ContactForm;
