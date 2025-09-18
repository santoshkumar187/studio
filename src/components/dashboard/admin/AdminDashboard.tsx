"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutDashboard, Database, Settings, CheckCircle } from "lucide-react";
import DashboardTab from "./DashboardTab";
import InputDataTab from "./InputDataTab";
import GenerateTab from "./GenerateTab";
import ReviewTab from "./ReviewTab";

export default function AdminDashboard() {
  return (
    <div className="animate-in fade-in-0 duration-500">
      <Tabs defaultValue="dashboard">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
          <TabsTrigger value="dashboard"><LayoutDashboard className="mr-2" /> Dashboard</TabsTrigger>
          <TabsTrigger value="input"><Database className="mr-2" /> Input Data</TabsTrigger>
          <TabsTrigger value="generate"><Settings className="mr-2" /> Generate</TabsTrigger>
          <TabsTrigger value="review"><CheckCircle className="mr-2" /> Review &amp; Manage</TabsTrigger>
        </TabsList>
        <TabsContent value="dashboard">
          <DashboardTab />
        </TabsContent>
        <TabsContent value="input">
          <InputDataTab />
        </TabsContent>
        <TabsContent value="generate">
            <GenerateTab />
        </TabsContent>
        <TabsContent value="review">
          <ReviewTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
