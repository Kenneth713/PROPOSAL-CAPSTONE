import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Navigation } from '../components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../context/AuthContext';
import { mockJobs, mockApplications, mockJobSeekers, mockEmployers } from '../data/mockData';
import { Users, Briefcase, FileText, Building, TrendingUp, Activity } from 'lucide-react';

export function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user || user.role !== 'admin') return null;

  const stats = [
    {
      title: 'Total Job Seekers',
      value: mockJobSeekers.length,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      trend: '+12% this month'
    },
    {
      title: 'Total Employers',
      value: mockEmployers.length,
      icon: Building,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      trend: '+8% this month'
    },
    {
      title: 'Active Jobs',
      value: mockJobs.filter(j => j.status === 'active').length,
      icon: Briefcase,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      trend: `${mockJobs.length} total`
    },
    {
      title: 'Total Applications',
      value: mockApplications.length,
      icon: FileText,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      trend: '+24% this week'
    }
  ];

  const recentJobs = mockJobs.slice(0, 5);
  const recentApplications = mockApplications.slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Monitor and manage the WorkMatch platform</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.bgColor} p-3 rounded-lg`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-3xl font-bold mb-1">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.trend}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Job Postings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Recent Job Postings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentJobs.map((job) => (
                  <div key={job.id} className="border-l-2 border-blue-600 pl-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold">{job.title}</h3>
                        <p className="text-sm text-gray-600">{job.company}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {job.location.city}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {job.type}
                          </Badge>
                        </div>
                      </div>
                      <Badge className={job.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}>
                        {job.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Posted {new Date(job.postedDate).toLocaleDateString()} • {job.applicants} applicants
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Applications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Recent Applications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentApplications.map((app) => (
                  <div key={app.id} className="border-l-2 border-green-600 pl-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold">{app.applicantName}</h3>
                        <p className="text-sm text-gray-600">{app.jobTitle}</p>
                        <p className="text-xs text-gray-500">{app.company}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {app.matchScore}% match
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge
                        className={
                          app.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : app.status === 'shortlisted'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-blue-100 text-blue-700'
                        }
                      >
                        {app.status}
                      </Badge>
                      <span className="text-xs text-gray-500">
                        {new Date(app.appliedDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Platform Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Platform Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-semibold">Job Match Rate</p>
                    <p className="text-sm text-gray-600">Average skill match percentage</p>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">87%</p>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-semibold">Application Success</p>
                    <p className="text-sm text-gray-600">Shortlisted applications</p>
                  </div>
                  <p className="text-2xl font-bold text-green-600">
                    {Math.round((mockApplications.filter(a => a.status === 'shortlisted').length / mockApplications.length) * 100)}%
                  </p>
                </div>
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div>
                    <p className="font-semibold">Avg. Distance</p>
                    <p className="text-sm text-gray-600">Job location from applicant</p>
                  </div>
                  <p className="text-2xl font-bold text-purple-600">12km</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Statistics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                User Statistics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium">Job Seekers</p>
                    <p className="text-sm font-semibold">{mockJobSeekers.length}</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: '75%' }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium">Employers</p>
                    <p className="text-sm font-semibold">{mockEmployers.length}</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: '25%' }}
                    />
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-600 mb-2">Active Users by Location</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Manila</span>
                      <Badge variant="outline">8 users</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Makati</span>
                      <Badge variant="outline">6 users</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Quezon City</span>
                      <Badge variant="outline">5 users</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
