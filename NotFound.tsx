import { Link, useNavigate } from 'react-router';
import { Navigation } from '../components/Navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../context/AuthContext';
import { mockJobs, mockApplications, calculateDistance, calculateSkillMatch, JobSeeker } from '../data/mockData';
import { MapPin, Briefcase, Clock, DollarSign, TrendingUp, FileText, Target, ArrowRight } from 'lucide-react';
import { useEffect } from 'react';

export function JobSeekerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'jobseeker') {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user || user.role !== 'jobseeker') return null;

  const jobSeeker = user as JobSeeker;
  
  // Get user's applications
  const myApplications = mockApplications.filter(app => app.applicantId === user.id);

  // Calculate matched jobs based on skills and location
  const matchedJobs = mockJobs
    .filter(job => job.status === 'active')
    .map(job => ({
      ...job,
      distance: calculateDistance(
        jobSeeker.location.lat,
        jobSeeker.location.lng,
        job.location.lat,
        job.location.lng
      ),
      skillMatch: calculateSkillMatch(jobSeeker.skills, job.skills)
    }))
    .filter(job => job.skillMatch > 0 && job.distance <= 30) // Within 30km and has skill match
    .sort((a, b) => b.skillMatch - a.skillMatch)
    .slice(0, 6);

  const stats = [
    {
      title: 'Applications',
      value: myApplications.length,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Job Matches',
      value: matchedJobs.length,
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Profile Strength',
      value: jobSeeker.skills.length > 0 ? '85%' : '20%',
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
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}! 👋</h1>
          <p className="text-gray-600">Here's what's happening with your job search today.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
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

        {/* Profile Completion Alert */}
        {jobSeeker.skills.length === 0 && (
          <Card className="mb-8 border-yellow-200 bg-yellow-50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Complete Your Profile</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Add your skills and experience to get better job matches!
                  </p>
                  <Link to="/jobseeker/profile">
                    <Button size="sm">Complete Profile</Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recommended Jobs */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recommended Jobs</CardTitle>
                    <CardDescription>Based on your skills and location</CardDescription>
                  </div>
                  <Link to="/jobseeker/jobs">
                    <Button variant="ghost" size="sm" className="gap-2">
                      View All <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {matchedJobs.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Briefcase className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <p>No job matches found yet.</p>
                    <p className="text-sm mt-2">Complete your profile to get personalized recommendations.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {matchedJobs.map((job) => (
                      <div key={job.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">{job.title}</h3>
                            <p className="text-sm text-gray-600">{job.company}</p>
                          </div>
                          <Badge className="bg-green-100 text-green-700">
                            {job.skillMatch}% Match
                          </Badge>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {job.location.city} ({job.distance}km away)
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            ₱{job.salary.min.toLocaleString()} - ₱{job.salary.max.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {job.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mb-3">
                          {job.skills.slice(0, 3).map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {job.skills.length > 3 && (
                            <span className="text-xs text-gray-500">+{job.skills.length - 3} more</span>
                          )}
                        </div>
                        <Link to={`/jobseeker/jobs/${job.id}`}>
                          <Button size="sm" variant="outline" className="w-full">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Applications */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Applications</CardTitle>
              </CardHeader>
              <CardContent>
                {myApplications.length === 0 ? (
                  <div className="text-center py-4 text-gray-500">
                    <FileText className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm">No applications yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {myApplications.slice(0, 3).map((app) => (
                      <div key={app.id} className="border-l-2 border-blue-600 pl-3">
                        <p className="font-semibold text-sm">{app.jobTitle}</p>
                        <p className="text-xs text-gray-600">{app.company}</p>
                        <Badge variant="outline" className="text-xs mt-1">
                          {app.status}
                        </Badge>
                      </div>
                    ))}
                    <Link to="/jobseeker/applications">
                      <Button variant="ghost" size="sm" className="w-full gap-2">
                        View All <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link to="/jobseeker/jobs">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Briefcase className="h-4 w-4" />
                    Browse All Jobs
                  </Button>
                </Link>
                <Link to="/jobseeker/profile">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <FileText className="h-4 w-4" />
                    Update Profile
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
