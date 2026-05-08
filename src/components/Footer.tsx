import { footerData, personalInfo } from '../data/manageData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-gradient-to-b from-white to-[#E7EBF0] dark:from-[#020B24] dark:to-[#082B70] border-t border-gray-200 dark:border-[#00E1FF]/20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-gray-600 dark:text-gray-300 font-medium">
          © {currentYear} | {personalInfo.name.full.trim()} — {footerData.role}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          {footerData.tagline}
        </p>
      </div>
    </footer>
  );
}
