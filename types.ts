import React from 'react';

export type PageView = 'home' | 'about' | 'services' | 'work' | 'insights' | 'contact';

export interface NavItem {
  label: string;
  view: PageView;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  items: string[];
  icon: React.ComponentType<any>;
}

export interface CaseStudy {
  title: string;
  industry: string;
  problem: string;
  approach: string;
  outcome: string;
}

export interface BlogPost {
  title: string;
  category: string;
  excerpt: string;
  date: string;
}