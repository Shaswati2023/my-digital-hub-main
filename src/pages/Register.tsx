import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Building2, User } from 'lucide-react';
import StepOne from '@/components/register/StepOne';
import StepTwo from '@/components/register/StepTwo';
import StepThree from '@/components/register/StepThree';
import StepFour from '@/components/register/StepFour';
import { UserType } from '@/contexts/AuthContext';

export interface RegistrationData {
  userType: UserType;
  name: string;
  email: string;
  phone: string;
  password: string;
  dob?: string;
  billingAddress: string;
  idProofType: string;
  idNumber: string;
  idProofFile?: File;
  gstNumbers?: string[];
}

const Register = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<RegistrationData>({
    userType: null,
    name: '',
    email: '',
    phone: '',
    password: '',
    billingAddress: '',
    idProofType: 'pan',
    idNumber: '',
    gstNumbers: [],
  });

  const updateFormData = (data: Partial<RegistrationData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const steps = [
    { number: 1, title: 'Account Type' },
    { number: 2, title: 'User Details' },
    { number: 3, title: 'KYC Information' },
    { number: 4, title: 'Verification' },
  ];

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl animate-fade-in">
        <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>

        <Card className="card-elegant">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl gradient-text">Create Account</CardTitle>
            <CardDescription>Complete the registration process</CardDescription>

            {/* Progress Steps */}
            <div className="flex justify-between mt-8 relative">
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-border" />
              <div
                className="absolute top-5 left-0 h-0.5 bg-primary transition-all duration-300"
                style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
              />
              {steps.map((step) => (
                <div key={step.number} className="relative flex flex-col items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 bg-card z-10 transition-all ${
                      currentStep >= step.number
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border text-muted-foreground'
                    }`}
                  >
                    {step.number}
                  </div>
                  <span className="mt-2 text-xs text-center max-w-[80px] text-muted-foreground">
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </CardHeader>

          <CardContent>
            {currentStep === 1 && (
              <StepOne formData={formData} updateFormData={updateFormData} nextStep={nextStep} />
            )}
            {currentStep === 2 && (
              <StepTwo
                formData={formData}
                updateFormData={updateFormData}
                nextStep={nextStep}
                prevStep={prevStep}
              />
            )}
            {currentStep === 3 && (
              <StepThree
                formData={formData}
                updateFormData={updateFormData}
                nextStep={nextStep}
                prevStep={prevStep}
              />
            )}
            {currentStep === 4 && <StepFour formData={formData} prevStep={prevStep} />}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Register;
