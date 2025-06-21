import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  bio: string;
  experience: string;
  education: string;
  achievements: string[];
  image: string;
  email: string;
  linkedin?: string;
}

interface LeadershipModalProps {
  employee: Employee;
  isOpen: boolean;
  onClose: () => void;
}

const LeadershipModal: React.FC<LeadershipModalProps> = ({
  employee,
  isOpen,
  onClose,
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-50 to-emerald-50 border-emerald-200">
        <DialogHeader>
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="flex-shrink-0">
              <img
                src={employee.image}
                alt={employee.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-emerald-200 shadow-lg"
              />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold text-slate-800 mb-2">
                {employee.name}
              </DialogTitle>
              <DialogDescription className="text-lg text-emerald-700 font-semibold mb-2">
                {employee.position}
              </DialogDescription>
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 mb-4">
                {employee.department}
              </Badge>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Biography</h3>
            <p className="text-slate-600 leading-relaxed">{employee.bio}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Experience</h3>
            <p className="text-slate-600 leading-relaxed">{employee.experience}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Education</h3>
            <p className="text-slate-600 leading-relaxed">{employee.education}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Key Achievements</h3>
            <ul className="space-y-2">
              {employee.achievements.map((achievement, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span className="text-slate-600">{achievement}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-emerald-200 pt-4">
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Contact</h3>
            <div className="space-y-2">
              <p className="text-slate-600">
                <span className="font-medium">Email:</span> {employee.email}
              </p>
              {employee.linkedin && (
                <p className="text-slate-600">
                  <span className="font-medium">LinkedIn:</span>{' '}
                  <a
                    href={employee.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 hover:text-emerald-800 transition-colors"
                  >
                    View Profile
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LeadershipModal;
export type { Employee };