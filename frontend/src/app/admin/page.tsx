'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Building, Users, Database, ShieldCheck, Activity, CheckCircle, XCircle } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip as ChartTooltip, Legend, ArcElement, PointElement, LineElement } from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import { toast } from 'sonner';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, ChartTooltip, Legend, ArcElement, PointElement, LineElement);

export default function AdminDashboard() {
  const { user, isAdmin, isResearcher } = useAuth();
  const router = useRouter();
  
  // Mock data state for killer demo
  const [reconstructions, setReconstructions] = useState([
    { id: '1', monument: 'Sun Temple, Konark', element: 'Main Shikhara', confidence: 85, status: 'pending_review', author: 'AI Model v2.1' },
    { id: '2', monument: 'Sun Temple, Konark', element: 'Nata Mandir Roof', confidence: 92, status: 'approved', author: 'AI Model v2.1' },
    { id: '3', monument: 'Vijaya Vittala, Hampi', element: 'Musical Pillars', confidence: 78, status: 'pending_review', author: 'AI Model v1.8' }
  ]);

  // Auth protection disabled for demo purposes, but this is how it would work
  // if (!isAdmin && !isResearcher) {
  //   router.push('/');
  //   return null;
  // }

  const handleApprove = (id: string) => {
    setReconstructions(prev => prev.map(r => r.id === id ? { ...r, status: 'approved' } : r));
    toast.success('Reconstruction approved. Confidence score updated.');
  };

  const handleFlag = (id: string) => {
    setReconstructions(prev => prev.map(r => r.id === id ? { ...r, status: 'flagged' } : r));
    toast.error('Reconstruction flagged for review.');
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-200 pb-20">
      <div className="border-b border-stone-800 bg-navy/50">
        <div className="container mx-auto px-6 py-8">
          <h1 className="text-3xl font-serif text-sand mb-2">Admin Dashboard</h1>
          <p className="text-stone-400">System management and AI reconstruction validation.</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 space-y-8">
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-stone-900 border-stone-800">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-blue-900/30 text-blue-400 rounded-lg"><Building className="w-6 h-6" /></div>
              <div>
                <p className="text-sm text-stone-400">Total Monuments</p>
                <p className="text-2xl font-bold text-sand">12</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-stone-900 border-stone-800">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-purple-900/30 text-purple-400 rounded-lg"><Database className="w-6 h-6" /></div>
              <div>
                <p className="text-sm text-stone-400">Evidence Sources</p>
                <p className="text-2xl font-bold text-sand">843</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-stone-900 border-stone-800">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-orange-900/30 text-orange-400 rounded-lg"><ShieldCheck className="w-6 h-6" /></div>
              <div>
                <p className="text-sm text-stone-400">Pending Reviews</p>
                <p className="text-2xl font-bold text-sand">{reconstructions.filter(r => r.status === 'pending_review').length}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-stone-900 border-stone-800">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-green-900/30 text-green-400 rounded-lg"><Users className="w-6 h-6" /></div>
              <div>
                <p className="text-sm text-stone-400">Active Users</p>
                <p className="text-2xl font-bold text-sand">1,204</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="reconstructions" className="w-full">
          <TabsList className="bg-stone-900 border border-stone-800 p-1 mb-6">
            <TabsTrigger value="reconstructions" className="data-[state=active]:bg-stone-800 data-[state=active]:text-terracotta">Reconstructions Validation</TabsTrigger>
            <TabsTrigger value="monuments" className="data-[state=active]:bg-stone-800 data-[state=active]:text-terracotta">Monuments</TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-stone-800 data-[state=active]:text-terracotta">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="reconstructions">
            <Card className="bg-stone-900 border-stone-800">
              <CardHeader>
                <CardTitle className="text-sand font-serif">Pending Expert Validations</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-stone-800 hover:bg-transparent">
                      <TableHead className="text-stone-400">Monument</TableHead>
                      <TableHead className="text-stone-400">Element</TableHead>
                      <TableHead className="text-stone-400">Model Confidence</TableHead>
                      <TableHead className="text-stone-400">Status</TableHead>
                      <TableHead className="text-right text-stone-400">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reconstructions.map((rec) => (
                      <TableRow key={rec.id} className="border-stone-800 hover:bg-stone-800/50">
                        <TableCell className="font-medium text-stone-300">{rec.monument}</TableCell>
                        <TableCell className="text-stone-400">{rec.element}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 bg-stone-800 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-500" style={{ width: `${rec.confidence}%` }}></div>
                            </div>
                            <span className="text-sm font-mono">{rec.confidence}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {rec.status === 'approved' && <Badge className="bg-green-900/50 text-green-400 border-green-800">Approved</Badge>}
                          {rec.status === 'pending_review' && <Badge className="bg-amber-900/50 text-amber-400 border-amber-800">Pending Review</Badge>}
                          {rec.status === 'flagged' && <Badge className="bg-red-900/50 text-red-400 border-red-800">Flagged</Badge>}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="outline" className="border-stone-700 bg-stone-800 text-stone-300 hover:bg-stone-700">View 3D</Button>
                            {rec.status !== 'approved' && (
                              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white" onClick={() => handleApprove(rec.id)}>
                                <CheckCircle className="w-4 h-4 mr-1" /> Approve
                              </Button>
                            )}
                            {rec.status !== 'flagged' && (
                              <Button size="sm" variant="destructive" className="bg-red-900/50 text-red-400 hover:bg-red-900" onClick={() => handleFlag(rec.id)}>
                                <XCircle className="w-4 h-4 mr-1" /> Flag
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-stone-900 border-stone-800">
                <CardHeader>
                  <CardTitle className="text-sand font-serif text-lg">Evidence Distribution</CardTitle>
                </CardHeader>
                <CardContent className="h-72">
                  <Bar 
                    data={{
                      labels: ['Photos', 'Sketches', 'Reports', 'Papers', 'UNESCO'],
                      datasets: [{
                        label: 'Count',
                        data: [120, 45, 80, 200, 15],
                        backgroundColor: '#C1654A',
                      }]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: { legend: { display: false } },
                      scales: {
                        y: { grid: { color: '#292524' }, ticks: { color: '#a8a29e' } },
                        x: { grid: { display: false }, ticks: { color: '#a8a29e' } }
                      }
                    }}
                  />
                </CardContent>
              </Card>

              <Card className="bg-stone-900 border-stone-800">
                <CardHeader>
                  <CardTitle className="text-sand font-serif text-lg">Model Accuracy Over Time</CardTitle>
                </CardHeader>
                <CardContent className="h-72">
                  <Line 
                    data={{
                      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                      datasets: [{
                        label: 'Avg Confidence Score',
                        data: [65, 68, 72, 79, 82, 85],
                        borderColor: '#C9A227',
                        tension: 0.4,
                        fill: false
                      }]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: { legend: { display: false } },
                      scales: {
                        y: { grid: { color: '#292524' }, ticks: { color: '#a8a29e' }, min: 50, max: 100 },
                        x: { grid: { display: false }, ticks: { color: '#a8a29e' } }
                      }
                    }}
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="monuments">
            <div className="bg-stone-900 border border-stone-800 rounded-lg p-8 text-center text-stone-500">
              Monument management interface would go here.
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
