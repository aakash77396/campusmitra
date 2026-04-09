"use client"

import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils"; // or replace with (a, b) => a + ' ' + b;

const Tabs = TabsPrimitive.Root;

const TabsList = ({ className, ...props }) => (
  <TabsPrimitive.List className={cn("inline-flex bg-gray-800 rounded-md p-1", className)} {...props} />
);

const TabsTrigger = ({ className, ...props }) => (
  <TabsPrimitive.Trigger
    className={cn(
      "px-3 py-1.5 text-sm font-medium text-gray-300 data-[state=active]:bg-purple-600 data-[state=active]:text-white rounded-md",
      className
    )}
    {...props}
  />
);

const TabsContent = TabsPrimitive.Content;

export { Tabs, TabsList, TabsTrigger, TabsContent };
