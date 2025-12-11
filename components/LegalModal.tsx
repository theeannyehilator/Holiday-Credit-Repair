import React from 'react';
import { X, Shield, ScrollText, AlertTriangle } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'disclaimer' | null;
  onClose: () => void;
}

const Tooltip: React.FC<{ children: React.ReactNode; content: string }> = ({ children, content }) => (
  <span className="group relative inline-block cursor-help border-b border-dashed border-[#FFD700]/50 hover:border-[#FFD700] transition-colors">
    {children}
    <span className="invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-black/95 text-green-50 text-xs rounded-lg shadow-2xl border border-[#FFD700]/30 z-[100] pointer-events-none text-center font-sans font-normal normal-case leading-relaxed">
      {content}
      <span className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-black/95"></span>
    </span>
  </span>
);

const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const getTitle = () => {
    switch (type) {
      case 'privacy': return 'Privacy Policy';
      case 'terms': return 'Terms & Conditions';
      case 'disclaimer': return 'Official Disclaimer';
      default: return '';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'privacy': return <Shield className="w-6 h-6 text-[#FFD700]" />;
      case 'terms': return <ScrollText className="w-6 h-6 text-[#FFD700]" />;
      case 'disclaimer': return <AlertTriangle className="w-6 h-6 text-[#FFD700]" />;
      default: return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-green-950 border border-[#FFD700] w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col relative animate-fade-in-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#FFD700]/30 bg-green-900/50 rounded-t-2xl">
          <div className="flex items-center gap-3">
            {getIcon()}
            <h2 className="text-2xl font-bold text-white font-serif">
              {getTitle()}
            </h2>
          </div>
          <button onClick={onClose} className="text-green-200 hover:text-white hover:bg-green-800 p-2 rounded-full transition-all">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 text-green-100 leading-relaxed scrollbar-thin scrollbar-thumb-[#FFD700]/50 scrollbar-track-green-900">
          {type === 'privacy' && (
            <div className="space-y-6">
              <p className="text-sm text-green-300">Last Updated: {new Date().toLocaleDateString()}</p>
              
              <section>
                <h3 className="text-xl font-bold text-white mb-3">1. Introduction</h3>
                <p>Silent Night Credit Solutions ("we," "our," or "us") respects your privacy and is committed to protecting it through our compliance with this policy. This policy describes the types of information we may collect from you or that you may provide when you visit our website.</p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-white mb-3">2. Information We Collect</h3>
                <p>We collect information directly from you when you provide it to us, including:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Personal identifiers (Name, Email, Phone Number, Address).</li>
                  <li>Financial information relevant to credit repair services (upon consultation).</li>
                  <li>Records of your correspondence with us.</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-bold text-white mb-3">3. How We Use Your Information</h3>
                <p>We use information that we collect about you or that you provide to us:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>To present our website and its contents to you.</li>
                  <li>To provide you with information, products, or services that you request from us.</li>
                  <li>To fulfill any other purpose for which you provide it.</li>
                  <li>To notify you about changes to our website or any products or services we offer or provide though it.</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-bold text-white mb-3">4. Data Security</h3>
                <p>We have implemented measures designed to secure your personal information from accidental loss and from unauthorized access, use, alteration, and disclosure. All information you provide to us is stored on our secure servers behind firewalls.</p>
              </section>
            </div>
          )}

          {type === 'terms' && (
            <div className="space-y-6">
              <p className="text-sm text-green-300">Last Updated: {new Date().toLocaleDateString()}</p>
              
              <section>
                <h3 className="text-xl font-bold text-white mb-3">1. Agreement to Terms</h3>
                <p>By accessing or using the Silent Night Credit Solutions website and services, you agree to be bound by these Terms and Conditions. If you disagree with any part of the terms, you may not access the service.</p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-white mb-3">2. Services Disclaimer</h3>
                <p>The information provided by Silent Night Credit Solutions is for <strong>educational purposes only</strong> and does not constitute legal advice. <strong>I am not a lawyer.</strong> Silent Night Credit Solutions is not a law firm. Credit repair results vary significantly based on individual credit history and responsiveness of credit bureaus.</p>
              </section>

              <section className="bg-red-900/20 border border-red-500/30 p-4 rounded-lg">
                <h3 className="text-xl font-bold text-[#FFD700] mb-3">3. No Refund Policy</h3>
                <p className="font-medium text-white">ALL SALES ARE FINAL.</p>
                <p className="mt-2">Due to the nature of the information, intellectual property, and real-time consultation services provided, Silent Night Credit Solutions maintains a strict <strong>NO REFUND</strong> policy. Once services have been purchased, resources downloaded, or consultations performed, no refunds will be issued under any circumstances. By proceeding with payment, you acknowledge and agree that you are paying for the time, effort, and expertise of our team, regardless of the specific outcome of credit disputes.</p>
              </section>

              <section className="bg-red-900/20 border border-red-500/30 p-4 rounded-lg">
                <h3 className="text-xl font-bold text-[#FFD700] mb-3">4. No Chargeback Policy</h3>
                <p>By purchasing our services, you strictly agree <strong>NOT TO INITIATE ANY <Tooltip content="A forced reversal of a transaction initiated by the cardholder's bank.">CHARGEBACK</Tooltip></strong>, dispute, or claim with your credit card issuer or bank for any reason. You agree that any dissatisfaction with services must be addressed directly with Silent Night Credit Solutions management.</p>
                <p className="mt-2">Attempting a <Tooltip content="A demand by a credit-card provider for a retailer to make good the loss on a fraudulent or disputed transaction.">chargeback</Tooltip> for validly rendered services or access to digital products is considered fraud. Silent Night Credit Solutions reserves the right to report any fraudulent chargebacks to all three major credit bureaus as a <Tooltip content="Debt that is past due and has not been paid by the due date.">delinquent debt</Tooltip> and will pursue full legal recourse to recover the disputed amount, plus all associated legal fees and collections costs.</p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-white mb-3">5. Proprietary Rights & Resale</h3>
                <p className="font-bold text-[#FFD700]">This app is not to be resold by anyone other than Nye Clark.</p>
                <p className="mt-2">All content, materials, and software provided on this site are the property of Silent Night Credit Solutions. Unauthorized distribution, resale, or sub-licensing of this application is strictly prohibited.</p>
              </section>
            </div>
          )}

          {type === 'disclaimer' && (
            <div className="space-y-8">
               <section className="bg-green-900/40 p-6 rounded-xl border border-[#FFD700]/20">
                <h3 className="text-xl font-bold text-[#FFD700] mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Educational Purposes Only
                </h3>
                <p className="text-lg leading-relaxed mb-4">
                  The information provided on this website and application is for <strong>educational purposes only</strong> and does not constitute legal advice.
                </p>
                <p className="text-lg font-bold text-white mb-4">
                  I am not a lawyer.
                </p>
                <p className="leading-relaxed">
                  Silent Night Credit Solutions is not a law firm. Any information regarding credit repair, debt settlement, or consumer law is based on personal experience and interpretations of the <Tooltip content="Fair Credit Reporting Act: Federal law regulating the collection of consumers' credit information and access to their credit reports.">Fair Credit Reporting Act (FCRA)</Tooltip> and <Tooltip content="Fair Debt Collection Practices Act: Federal law limiting the behavior and actions of third-party debt collectors.">Fair Debt Collection Practices Act (FDCPA)</Tooltip>. You should consult with a qualified attorney for legal advice regarding your specific situation.
                </p>
              </section>

              <section className="bg-red-900/20 p-6 rounded-xl border border-red-500/30">
                <h3 className="text-xl font-bold text-[#FFD700] mb-4">Ownership & Resale Restrictions</h3>
                <p className="text-lg font-bold text-white mb-2">
                  This app is not to be resold by anyone other than Nye Clark.
                </p>
                <p className="leading-relaxed text-green-200">
                  This application, including all source code, design elements, and intellectual property, is the exclusive property of Nye Clark and Silent Night Credit Solutions. Any unauthorized copying, redistribution, resale, or white-labeling of this software is strictly prohibited and will be prosecuted to the fullest extent of the law.
                </p>
              </section>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-[#FFD700]/30 bg-green-900/50 rounded-b-2xl flex justify-end">
          <button 
            onClick={onClose}
            className="bg-[#008000] hover:bg-[#006400] text-white px-6 py-2 rounded-lg font-bold transition-colors border border-[#FFD700]/50"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalModal;