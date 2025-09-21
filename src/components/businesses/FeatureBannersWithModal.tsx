import React, { useState } from 'react';
import LeadershipModal, { type Employee } from './LeadershipModal';

// Mock employee data
const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'Vishwamint Ramnarine',
    position: 'Managing Partner',
    department: 'Professional Services',
    bio: 'Vishwamint Ramnarine, the Managing Partner of Jivish & Associates Professional Services, brings over 25 years of expertise in auditing, accounting, and financial management to deliver exceptional client service. His extensive experience and leadership ensure the firm\'s commitment to quality and compliance. Known for his dedication to delivering professional services with integrity, Vishwamint ensures Jivish & Associates upholds the highest ethical standards, fostering client trust and satisfaction.',
    experience: 'Began his career in 1998 at PKF, Barcellos, Narine & Co. as a Junior Audit Clerk, rising to Senior Partner by 2023. His tenure at PKF honed his skills in delivering high-quality professional services across various industries. Over 25 years of expertise in auditing, accounting, and financial management.',
    education: 'Became a Fellow of the Association of Certified Chartered Accountants (ACCA) in 2008 after completing his Chartered Accountant examination in 2002. Earned an MSc in Professional Accountancy from the University of London in 2022. Holds a practice license from the Institute of Chartered Accountants of Guyana (ICAG) and a tax practice certificate from the Guyana Revenue Authority.',
    achievements: [
      'Currently serves as President of ICAG',
      'Director on the Institute of Chartered Accountants of the Caribbean (ICAC) Board',
      'Former Chairman for PKF Caribbean from 2020 to 2023',
      'Director at the Guyana Legal Aid Clinic for over a decade',
      'Audit work consistently met highest standards as validated by ACCA quality control reviews',
      'Maintains professional development through ICAG, ICAC, and ACCA conferences'
    ],
    image: '/images/image_22.jpeg',
    email: 'vishwamint.ramnarine@jivishassociates.com',
    linkedin: 'https://linkedin.com/in/vishwamintramnarine'
  },
  {
    id: '2',
    name: 'Sandia Rebekah Harold-Ramnarine',
    position: 'Associate',
    department: 'Legal & Corporate Services',
    bio: 'Sandia Rebekah Harold-Ramnarine, an Associate at Jivish & Associates, combines her expertise as an ACCA graduate and practicing Attorney at Law to provide comprehensive corporate and legal services. With a decade of professional experience, she drives the firm\'s focus on business development and client support. Sandia is dedicated to delivering timely, value-added services, ensuring clients receive professional support tailored to their business and legal needs.',
    experience: 'Practicing as an Attorney at Law for 10 years, with prior roles at Guyana Revenue Authority (Tax Trainee, VAT Auditor, Planning Officer, Tax Advisory Officer, Corporate Secretary), Guyana Power and Light Inc. (Billing Manager), and Cellsmart Inc. (Internal Auditor). Her diverse background spans tax, auditing, and corporate management.',
    education: 'Graduate of the Association of Certified Chartered Accountants (ACCA) and a qualified Attorney at Law, specializing in corporate services, business development, conveyances, probate, and family law.',
    achievements: [
      'Visionary founder and Senior Director of WIST Ministries International Inc.',
      'Led a 21-year-old not-for-profit organization serving communities across Guyana',
      'Established international partnerships for community development',
      'Expertise in corporate services including company establishment and acquisitions',
      'Specializes in conveyances, probate, and family law',
      'Multidisciplinary background enhancing holistic client solutions'
    ],
    image: '/images/image_25.jpeg',
    email: 'sandia.harold-ramnarine@jivishassociates.com',
    linkedin: 'https://linkedin.com/in/sandiaharold-ramnarine'
  }
];

const FeatureBannersWithModal: React.FC = () => {
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBannerClick = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEmployee(null);
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
        {/* Banner 1 - CEO */}
        <div
          className="relative overflow-hidden rounded-xl shadow-xl bg-white hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-1 hover:scale-105 h-32 sm:h-36 md:h-40 cursor-pointer group"
          onClick={() => handleBannerClick(mockEmployees[0])}
        >
          <img
            src="/images/jivish.png"
            alt="CEO Statement"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 text-white">
              <h3 className="font-semibold text-sm sm:text-base md:text-lg">Jivish Patel</h3>
              <p className="text-xs sm:text-sm opacity-90">Chief Executive Officer</p>
              <p className="text-xs mt-1 opacity-75 hidden sm:block">Click to view profile</p>
            </div>
          </div>
        </div>

        {/* Banner 2 - Chairman */}
        <div
          className="relative overflow-hidden rounded-xl shadow-xl bg-white hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-1 hover:scale-105 h-32 sm:h-36 md:h-40 cursor-pointer group"
          onClick={() => handleBannerClick(mockEmployees[1])}
        >
          <img
            src="/images/sandia.png"
            alt="Group Chairman"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 text-white">
              <h3 className="font-semibold text-sm sm:text-base md:text-lg">Sandia Rodriguez</h3>
              <p className="text-xs sm:text-sm opacity-90">Group Chairman</p>
              <p className="text-xs mt-1 opacity-75 hidden sm:block">Click to view profile</p>
            </div>
          </div>
        </div>

        {/* Banner 3 - CSR (unchanged) */}
        <div className="relative overflow-hidden rounded-xl shadow-xl bg-white hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1 h-32 sm:h-36 md:h-40 col-span-1 sm:col-span-2 md:col-span-1">
          <img
            src="/images/csr.jpg"
            alt="Group CSR"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-end p-3 sm:p-4 md:p-6 text-white">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-1 sm:mb-2">Group CSR</h3>
            <p className="text-xs sm:text-sm opacity-80 mb-2 sm:mb-4">Coming Soon...</p>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedEmployee && (
        <LeadershipModal
          employee={selectedEmployee}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default FeatureBannersWithModal;
