import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { Navigation } from '../components/Navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../context/AuthContext';
import { mockJobs, mockApplications, Employer } from '../data/mockData';
import { Briefcase, Users, Eye, PlusCircle, TrendingUp, Clock } from 'lucide-react';

export function EmployerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'employer') {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user || user.role !== 'employer') return null;

  const employer = user as Employer;

  // Get employer's posted jobs
  const myJobs = mockJobs.filter(job => job.postedBy === user.id);
  const activeJobs = myJobs.filter(job => job.status === 'active');

  // Get applications for employer's jobs
  const myApplications = mockApplications.filter(app =>
    myJobs.some(job => job.id === app.jobId)
  );

  const pendingApplications = myApplications.filter(app => app.status === 'pending');
  const shortlistedApplications = myApplications.filter(app => app.status === 'shortlisted');

  const stats = [
    {
      title: 'Active Jobs',
      value: activeJobs.length,
      icon: Briefcase,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Total Applications',
      value: myApplications.length,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Pending Review',
      value: pendingApplications.length,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      title: 'Shortlisted',
      value: shortlistedApplications.length,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {employer.company}! 👋</h1>
          <p className="text-gray-600">Manage your job postings and review applications.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`${stat.bgColor} p-3 rounded-lg`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card className="mb-8 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">Post a New Job</h3>
                <p className="text-blue-100">Find the perfect candidates for your team</p>
              </div>
              <Link to="/employer/post-job">
                <Button size="lg" variant="secondary" className="gap-2">
                  <PlusCircle className="h-5 w-5" />
                  Post Job
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Active Job Postings */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Active Job Postings</CardTitle>
                    <CardDescription>Manage your current openings</CardDescription>
                  </div>
                  <Link to="/employer/post-job">
                    <Button size="sm" className="gap-2">
                      <PlusCircle className="h-4 w-4" />
                      New Job
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {activeJobs.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Briefcase className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <p>No active job postings</p>
                    <Link to="/employer/post-job">
                      <Button className="mt-4">Post Your First Job</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {activeJobs.map((job) => {
                      const jobApplications = myApplications.filter(app => app.jobId === job.id);
                      const pendingCount = jobApplications.filter(app => app.status === 'pending').length;

                      return (
                        <div key={job.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="font-semibold mb-1">{job.title}</h3>
                              <p className="text-sm text-gray-600">{job.location.city} • {job.type}</p>
                            </div>
                            <Badge variant="outline" className="text-green-600 border-green-600">
                              Active
                            </Badge>
                          </div>

                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {jobApplications.length} applicants
                            </span>
                            {pendingCount > 0 && (
                              <Badge className="bg-yellow-100 text-yellow-700">
                                {pendingCount} pending
                              </Badge>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <Link to={`/employer/applicants/${job.id}`} className="flex-1">
                              <Button variant="outline" size="sm" className="w-full gap-2">
                                <Eye className="h-4 w-4" />
                                View Applicants ({jobApplications.length})
                              </Button>
                            </Link>
                            <Button variant="ghost" size="sm">
                              Edit
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Recent Applications */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Recent Applications</CardTitle>
                <CardDescription>Latest candidate submissions</CardDescription>
              </CardHeader>
              <CardContent>
                {myApplications.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Users className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <p className="text-sm">No applications yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {myApplications.slice(0, 5).map((app) => {
                      const job = myJobs.find(j => j.id === app.jobId);
                      return (
                        <div key={app.id} className="border-l-2 border-blue-600 pl-3">
                          <p className="font-semibold text-sm">{app.applicantName}</p>
                          <p className="text-xs text-gray-600">{job?.title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {app.matchScore}% match
                            </Badge>
                            <Badge
                              variant="outline"
                              className={`text-xs ${
                                app.status === 'pending'
                                  ? 'text-yellow-600'
                                  : app.status === 'shortlisted'
                                  ? 'text-green-600'
                                  : ''
                              }`}
                            >
                              {app.status}
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
