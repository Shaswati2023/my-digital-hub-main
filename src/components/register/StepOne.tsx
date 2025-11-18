import { Button } from '@/components/ui/button';
import { Building2, User } from 'lucide-react';
import { RegistrationData } from '@/pages/Register';
import { UserType } from '@/contexts/AuthContext';

interface StepOneProps {
  formData: RegistrationData;
  updateFormData: (data: Partial<RegistrationData>) => void;
  nextStep: () => void;
}

const StepOne = ({ formData, updateFormData, nextStep }: StepOneProps) => {
  const handleSelect = (type: UserType) => {
    updateFormData({ userType: type });
    setTimeout(nextStep, 300);
  };

  return (
    <div className="space-y-6 animate-scale-in">
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold mb-2">Choose Your Account Type</h3>
        <p className="text-sm text-muted-foreground">
          Select the type that best describes you
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <button
          onClick={() => handleSelect('individual')}
          className={`card-elegant p-8 hover-scale transition-all cursor-pointer group ${
            formData.userType === 'individual' ? 'ring-2 ring-primary' : ''
          }`}
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              <User className="h-10 w-10" />
            </div>
            <h4 className="text-lg font-semibold mb-2">Individual</h4>
            <p className="text-sm text-muted-foreground">
              For personal use and individual professionals
            </p>
          </div>
        </button>

        <button
          onClick={() => handleSelect('business')}
          className={`card-elegant p-8 hover-scale transition-all cursor-pointer group ${
            formData.userType === 'business' ? 'ring-2 ring-secondary' : ''
          }`}
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground transition-all">
              <Building2 className="h-10 w-10" />
            </div>
            <h4 className="text-lg font-semibold mb-2">Business</h4>
            <p className="text-sm text-muted-foreground">
              For companies and organizations
            </p>
          </div>
        </button>
      </div>
    </div>
  );
};

export default StepOne;
