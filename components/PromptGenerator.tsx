import React, { useState, useRef, useEffect } from 'react';
import { Copy, Check, ScrollText, Wand2 } from 'lucide-react';

type DisputeType = 'audit' | 'budget' | 'personal' | 'late' | 'collection' | 'inquiry' | 'chargeoff' | 'bankruptcy' | 'repo' | 'foreclosure' | 'eviction' | 'lien';

interface DisputeOption {
  id: DisputeType;
  label: string;
  icon: string;
}

const disputeOptions: DisputeOption[] = [
  { id: 'audit', label: 'Full Report Audit (Start Here)', icon: '📑' },
  { id: 'budget', label: 'Budget & Pay It Down Quick', icon: '💰' },
  { id: 'personal', label: 'Personal Info Cleanup', icon: '📝' },
  { id: 'late', label: 'Late Payments', icon: '⏰' },
  { id: 'collection', label: 'Collections', icon: '📉' },
  { id: 'inquiry', label: 'Hard Inquiries', icon: '🔍' },
  { id: 'chargeoff', label: 'Charge-Offs', icon: '❌' },
  { id: 'bankruptcy', label: 'Bankruptcy', icon: '🏛️' },
  { id: 'repo', label: 'Repossessions', icon: '🚗' },
  { id: 'foreclosure', label: 'Foreclosures', icon: '🏠' },
  { id: 'eviction', label: 'Evictions', icon: '🚪' },
  { id: 'lien', label: 'Liens (Tax/Child Support)', icon: '⚖️' },
];

const PromptGenerator: React.FC = () => {
  const [selectedType, setSelectedType] = useState<DisputeType>('audit');
  const [copied, setCopied] = useState(false);
  const promptContainerRef = useRef<HTMLDivElement>(null);
  const promptTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      // Check for patterns like #tools-audit, #tools-budget
      if (hash.includes('tools-')) {
        const type = hash.split('tools-')[1] as DisputeType;
        const validOption = disputeOptions.find(o => o.id === type);
        
        if (validOption) {
          setSelectedType(type);
          // Scroll to tools section for external navigation
          const toolsSection = document.getElementById('tools');
          if (toolsSection) {
            toolsSection.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };

    // Handle initial load
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleCategoryClick = (id: DisputeType) => {
    setSelectedType(id);
    
    // Update URL without triggering hashchange (to avoid scrolling to top of section)
    window.history.pushState(null, '', `#tools-${id}`);

    // Reset internal scroll of the text box
    if (promptTextRef.current) {
      promptTextRef.current.scrollTop = 0;
    }

    // On mobile: scroll to the prompt content
    if (window.innerWidth < 1024 && promptContainerRef.current) {
      const yOffset = -100; // Offset for sticky navbar
      const element = promptContainerRef.current;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Template generators based on Consumer Law
  const getPrompt = (type: DisputeType) => {
    const basePreamble = "Act as an expert Consumer Law Consultant and specialist in the FCRA (Fair Credit Reporting Act) and FDCPA (Fair Debt Collection Practices Act).";
    
    switch (type) {
      case 'audit':
        return `${basePreamble} I am going to upload or paste my credit report. I need you to perform a comprehensive "Metro 2" compliance audit on all negative information found.

Please analyze the report for the following violations:
1. **Date Inconsistencies**: specific checks on "Date of Last Activity" and "Date of First Delinquency" across bureaus.
2. **Balance Errors**: Ensure charged-off accounts show a $0 balance if sold, and no "past due" amounts on discharged accounts.
3. **FDCPA Violations**: For collections, check if they are reporting as "Open" accounts (factoring company) instead of "Collection" accounts.
4. **Personal Info**: Flag any name variations or addresses attached to negative items.

After I provide the report, please generate a "Dispute Strategy Table" listing:
- Account Name
- The specific violation found
- The Consumer Law citation (e.g., 15 U.S.C. § 1681e(b))
- The recommended dispute reason.`;

      case 'budget':
        return `Act as an expert Financial Coach and Budgeting Specialist. I want to aggressively pay down my debt and optimize my budget.
        
I am going to provide you with:
1. My monthly take-home income.
2. My current monthly expenses.
3. A list of my debts (Credit Cards, Loans) with their Balances, Interest Rates (APR), and Minimum Payments.

Please analyze this data and generate:
1. A **Zero-Based Budget** to identify "found money" that can be applied to debt.
2. A **Debt Payoff Schedule** comparing the "Snowball Method" (lowest balance first for momentum) vs. the "Avalanche Method" (highest interest first for savings).
3. A customized plan to pay off my "Good Debt" (like a mortgage or student loan) faster without sacrificing my emergency fund.

Tell me when you are ready for my numbers.`;

      case 'personal':
        return `${basePreamble} I need you to write a dispute letter to the credit bureaus (Equifax, Experian, TransUnion) to clean up my personal information section. 
        
According to 15 U.S.C. § 1681eb(b), credit bureaus must ensure maximum possible accuracy. 
Please draft a letter requesting the removal of:
1. All old addresses that are no longer valid.
2. Any variations of my name (misspellings) other than my legal name.
3. Incorrect employer information.
4. Old phone numbers.

State that these inaccuracies are causing a risk of identity theft. Demand they delete any information that does not match my current government-issued ID and utility bill exactly.`;

      case 'late':
        return `${basePreamble} I need a factual dispute letter to challenge a Late Payment on my credit report.
        
Reference 15 U.S.C. § 1681i(a)(5) of the FCRA.
Draft a letter to the credit bureau demanding they provide the "method of verification" for the late payment reported by [CREDITOR NAME]. 
Assert that if they relied on an automated system (e-OSCAR) and did not verify with the original creditor's physical records, they are in violation.
Demand they update the payment history to "Paid as Agreed" or delete the account if they cannot provide physical proof (like the original payment ledger) within 30 days.`;

      case 'collection':
        return `${basePreamble} I need a Debt Validation letter to send to a Collection Agency pursuant to the FDCPA (15 U.S.C. § 1692g).
        
The letter should:
1. Demand proof that they own the debt (Chain of Title).
2. Demand a copy of the original contract with my signature.
3. Demand their license to collect debts in my state.
4. Cite that reporting this debt to credit bureaus before validation is a violation of the FDCPA.
5. State clearly: "I dispute this debt in its entirety."

Tone should be firm and legally sound.`;

      case 'inquiry':
        return `${basePreamble} Write a dispute letter to the credit bureaus regarding Unauthorized Hard Inquiries.
        
Cite 15 U.S.C. § 1681b of the FCRA, which states that a consumer report may only be provided with a permissible purpose and written instruction.
I did not provide written instruction for the following inquiries: [LIST INQUIRIES].
Demand that these inquiries be deleted immediately as they are a result of identity confusion or lack of permissible purpose.`;

      case 'chargeoff':
        return `${basePreamble} Write a dispute letter regarding a Charge-Off account.
        
Focus on the factual inaccuracies often found in charge-offs. Reference 15 U.S.C. § 1681i.
Challenge the "Date of Last Activity," the "Balance" (which should be zero if it was charged off and sold), and the "Account Status."
State that reporting a balance on a charged-off account that has been sold is a violation of accounting standards and the FCRA. Demand deletion of the tradeline if these specific fields cannot be verified with 100% accuracy.`;

      case 'bankruptcy':
        return `${basePreamble} Write a procedural dispute letter to challenge a Bankruptcy public record on my credit report.
        
Focus on 15 U.S.C. § 1681i(a)(1).
Argue that the credit bureau did not verify the bankruptcy with the original source (the Bankruptcy Court), as courts do not furnish data to third-party bureaus. They likely used a third-party data scraper (like LexisNexis).
Demand they provide the name, address, and phone number of the person at the court who verified this record. If they cannot (which they can't), demand the deletion of the public record for failure to verify with the primary source.`;

      case 'repo':
        return `${basePreamble} Write a dispute letter for a Repossession.
        
Cite the UCC (Uniform Commercial Code) regarding the "Right to Redeem" and "Notification of Sale."
Ask the creditor to provide proof that they sent the legally required "Notice of Sale" and "Notice of Deficiency" after the vehicle was sold. 
If they cannot prove they followed proper state UCC laws regarding the auction and notification, the deficiency balance is invalid. 
Demand deletion of the repossession tradeline under FCRA 15 U.S.C. § 1681s-2(b) for furnishing inaccurate/incomplete information.`;

      case 'foreclosure':
        return `${basePreamble} Write a dispute letter regarding a Foreclosure.
        
Challenge the accuracy of the reporting dates (Date of First Delinquency vs Date of Foreclosure). 
Reference 15 U.S.C. § 1681i.
Ask for verification of the promissory note and the deed of trust.
If the lender has been paid via mortgage insurance (PMI), they cannot report a balance owed. Demand an audit of the accounting to ensure no "double dipping" occurred. If they cannot verify the accounting ledger, demand deletion.`;

      case 'eviction':
        return `${basePreamble} Write a dispute letter to the credit bureaus regarding a Civil Judgment/Eviction record.
        
Similar to bankruptcy, cite 15 U.S.C. § 1681i.
The bureau likely scraped this from public records and did not verify with the court.
Demand they verify the judgment with the Clerk of the Court. Since the court does not have a contract to report to Experian/TransUnion/Equifax, this verification is impossible.
Demand removal of the public record immediately.`;

      case 'lien':
        return `${basePreamble} Write a dispute letter regarding a Tax Lien or Child Support Lien.
        
For Tax Liens: Mention that the NCAP (National Consumer Assistance Plan) removed most tax liens from reports. Demand they remove it if it does not meet the strict name/address/SSN matching criteria.
For Child Support: Challenge the "Date of Last Payment" and "Arrears Balance." These figures change monthly and are notoriously inaccurate on credit reports. Demand strict verification of the exact balance under 15 U.S.C. § 1681i or deletion.`;
        
      default:
        return "";
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getPrompt(selectedType));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="tools" className="py-20 bg-green-900 border-t border-[#FFD700]/20 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-[#008000]/20 rounded-full mb-4 border border-[#FFD700]/30">
            <Wand2 className="w-8 h-8 text-[#FFD700]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif">
            The Elf's <span className="text-[#FFD700]">Free Audit</span> & Dispute Wizard
          </h2>
          <p className="text-green-200 max-w-2xl mx-auto">
            Upload your report to ChatGPT with our "Full Audit" prompt, or select a specific issue to generate a tailored dispute letter.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar: Categories */}
          <div className="lg:col-span-1 space-y-2 max-h-[500px] overflow-y-auto scrollbar-hide">
            {disputeOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => handleCategoryClick(option.id)}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-all duration-200 border ${
                  selectedType === option.id
                    ? 'bg-[#008000] text-white border-[#FFD700] shadow-[0_0_10px_rgba(255,215,0,0.2)]'
                    : 'bg-green-950 text-green-200 border-transparent hover:bg-green-800 hover:text-white'
                }`}
              >
                <span className="text-xl">{option.icon}</span>
                <span className="font-medium">{option.label}</span>
              </button>
            ))}
          </div>

          {/* Main Content: Prompt Display */}
          <div className="lg:col-span-2" ref={promptContainerRef}>
            <div className="bg-green-950 rounded-xl border border-[#FFD700]/30 p-6 h-full flex flex-col shadow-2xl relative overflow-hidden">
              {/* Header */}
              <div className="flex justify-between items-center mb-4 border-b border-[#FFD700]/10 pb-4">
                <div className="flex items-center gap-2">
                  <ScrollText className="w-5 h-5 text-[#FFD700]" />
                  <h3 className="text-lg font-bold text-white">
                    ChatGPT Prompt: {disputeOptions.find(o => o.id === selectedType)?.label}
                  </h3>
                </div>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-4 py-2 bg-[#FFD700] hover:bg-amber-400 text-green-900 rounded-lg font-bold text-sm transition-colors"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy Prompt'}
                </button>
              </div>

              {/* Prompt Text */}
              <div 
                ref={promptTextRef}
                className="flex-1 bg-green-900/50 rounded-lg p-4 border border-green-800 overflow-y-auto max-h-[400px]"
              >
                {/* Wrapped in a keyed div to force full re-render and trigger animation */}
                <div key={selectedType} className="animate-fade-in-up">
                    <p className="text-green-100 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                    {getPrompt(selectedType)}
                    </p>
                </div>
              </div>

              {/* Footer instruction */}
              <div className="mt-4 text-xs text-green-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FFD700] animate-pulse"></span>
                Instructions: Copy this text, paste it into ChatGPT (or similar AI), and upload your credit report PDF if selected.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromptGenerator;