
"use client";

import { useState, useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { LogIn, Building, BookUser, GraduationCap } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import type { UserRole } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

const FormSchema = z.object({
  role: z.enum(["admin", "faculty", "student"]),
  username: z.string().min(1, "Username is required."),
  password: z.string().min(1, "Password is required."),
});

export function LoginForm() {
  const { login } = useAppContext();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      role: "admin",
      username: "admin",
      password: "password",
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    const success = login(data.role as UserRole, data.username);
    if (success) {
      toast({
        title: "Login Successful",
        description: `Welcome back, ${data.username}!`,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Invalid credentials for the selected role.",
      });
    }
    setIsLoading(false);
  }

  const renderForm = () => (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Role</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="admin">
                    <div className="flex items-center gap-2">
                      <Building className="h-4 w-4" /> Admin
                    </div>
                  </SelectItem>
                  <SelectItem value="faculty">
                    <div className="flex items-center gap-2">
                      <BookUser className="h-4 w-4" /> Faculty
                    </div>
                  </SelectItem>
                  <SelectItem value="student">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" /> Student
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="e.g., admin, varsha, student01" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full font-bold" disabled={isLoading}>
          <LogIn className="mr-2 h-4 w-4" />
          {isLoading ? "Logging in..." : "Login"}
        </Button>
      </form>
    </Form>
  );

  const renderSkeleton = () => (
      <div className="space-y-6">
          <div className="space-y-2">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-10 w-full" />
          </div>
          <div className="space-y-2">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-10 w-full" />
          </div>
          <div className="space-y-2">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-10 w-full" />
          </div>
          <Skeleton className="h-10 w-full" />
      </div>
  );

  return (
    <div className="w-full max-w-4xl bg-card rounded-2xl shadow-xl overflow-hidden md:grid md:grid-cols-2 animate-in fade-in-0 zoom-in-95 duration-500">
      <div className="hidden md:flex flex-col justify-center p-12 bg-primary/80 text-primary-foreground">
        <h2 className="text-3xl font-bold mb-4 font-headline">Welcome Back!</h2>
        <p className="mb-2">
          Automate your schedules, manage attendance, and streamline your institution's workflow with a single, powerful tool.
        </p>
        <p className="opacity-80">Login to access your personalized dashboard.</p>
      </div>
      <div className="p-8">
        <Card className="border-0 shadow-none">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold font-headline">ClassPal</CardTitle>
            <CardDescription>Unified Dashboard Login</CardDescription>
          </CardHeader>
          <CardContent>
            {isClient ? renderForm() : renderSkeleton()}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
