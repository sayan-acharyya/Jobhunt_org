import React from 'react';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { useSelector } from 'react-redux';

const AppliedJobTable = () => {
  const { allAppliedJobs } = useSelector(store => store.job);

  return (
    <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Applied Jobs</h2>
      <Table className="min-w-[600px]">
        <TableCaption>A list of your applied jobs</TableCaption>
        <TableHeader>
          <TableRow className="bg-gray-50">
            <TableHead className="font-medium text-gray-700">Date</TableHead>
            <TableHead className="font-medium text-gray-700">Job Role</TableHead>
            <TableHead className="font-medium text-gray-700">Company</TableHead>
            <TableHead className="font-medium text-gray-700 text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {allAppliedJobs.length <= 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center py-6 text-gray-500">
                You haven't applied to any jobs yet.
              </TableCell>
            </TableRow>
          ) : (
            allAppliedJobs.map(appliedJob => (
              <TableRow
                key={appliedJob._id}
                className="hover:bg-gray-50 transition-colors duration-150 cursor-default"
              >
                <TableCell className="py-2">{appliedJob?.createdAt?.split('T')[0]}</TableCell>
                <TableCell className="py-2 font-medium text-gray-700">{appliedJob.job?.title}</TableCell>
                <TableCell className="py-2">{appliedJob.job?.company?.name}</TableCell>
                <TableCell className="py-2 text-right">
                  <Badge
                    className={`px-3 py-1 text-sm font-medium rounded-full ${
                      appliedJob?.status === 'rejected'
                        ? 'bg-red-200 text-red-800'
                        : appliedJob?.status === 'pending'
                        ? 'bg-gray-200 text-gray-800'
                        : 'bg-green-200 text-green-800'
                    }`}
                  >
                    {appliedJob.status.toUpperCase()}
                  </Badge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AppliedJobTable;
