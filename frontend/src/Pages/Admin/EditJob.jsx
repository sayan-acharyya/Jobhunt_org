import React, { useEffect, useState } from 'react'
import Navbar from '@/components/shared/Navbar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Loader2 } from 'lucide-react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useSelector } from 'react-redux'

const EditJob = () => {
  const { id } = useParams(); // Job ID from URL
  const navigate = useNavigate();
  const { companies } = useSelector((store) => store.company);

  const [input, setInput] = useState({
    title: '',
    description: '',
    requirements: '',
    salary: '',
    location: '',
    jobType: '',
    experience: '',
    position: '',
    companyId: '',
  });
  const [loading, setLoading] = useState(false);

  // 🧩 Fetch job details by ID
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/v1/job/get/${id}`, {
          withCredentials: true,
        });
        if (res.data.success) {
          const job = res.data.job;
          setInput({
            title: job.title,
            description: job.description,
            requirements: job.requirements.join(','),
            salary: job.salary,
            location: job.location,
            jobType: job.jobType,
            experience: job.experienceLevel,
            position: job.position,
            companyId: job.company?._id || '',
          });
        }
      } catch (error) {
        console.error(error);
        toast.error('Failed to load job details');
      }
    };
    fetchJob();
  }, [id]);

  // 📩 Handle input change
  const handleChange = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  // 💾 Update job handler
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.put(
        `http://localhost:8000/api/v1/job/update/${id}`,
        input,
        {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        toast.success('Job updated successfully');
        navigate('/admin/jobs');
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to update job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white">
      <Navbar />
      <div className="flex items-center justify-center px-4 py-10">
        <form
          onSubmit={handleUpdate}
          className="w-full max-w-3xl bg-white border border-gray-200 shadow-xl rounded-2xl p-8 transition-all"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-purple-600 border-purple-300 hover:bg-purple-100 transition-all"
            >
              <ArrowLeft size={18} />
              Back
            </Button>
            <h2 className="text-2xl font-semibold text-gray-800 flex-1 text-center">
              Edit Job
            </h2>
            <div className="w-[72px]" />
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { label: 'Title', name: 'title', placeholder: 'Frontend Developer' },
              { label: 'Description', name: 'description', placeholder: 'Short job description' },
              { label: 'Requirements', name: 'requirements', placeholder: 'React, Node.js, MongoDB' },
              { label: 'Salary', name: 'salary', placeholder: '₹50,000/month' },
              { label: 'Location', name: 'location', placeholder: 'Kolkata, Remote' },
              { label: 'Job Type', name: 'jobType', placeholder: 'Full-time' },
              { label: 'Experience Level', name: 'experience', placeholder: '1-3 years' },
              { label: 'Positions', name: 'position', placeholder: '3' },
            ].map((field) => (
              <div key={field.name}>
                <Label>{field.label}</Label>
                <Input
                  type="text"
                  name={field.name}
                  value={input[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="my-1 focus-visible:ring-1 focus-visible:ring-purple-500"
                />
              </div>
            ))}
          </div>

          {/* Submit */}
          <div className="mt-8">
            {loading ? (
              <Button disabled className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait...
              </Button>
            ) : (
              <Button type="submit" className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium">
                Update Job
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditJob;
