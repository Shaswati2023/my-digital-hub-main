import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RegistrationData } from '@/pages/Register';
import { toast } from 'sonner';
import { Mail, Phone, CheckCircle } from 'lucide-react';

interface StepFourProps {
  formData: RegistrationData;
  prevStep: () => void;
}

const StepFour = ({ formData, prevStep }: StepFourProps) => {
  const navigate = useNavigate();
  const [emailOtp, setEmailOtp] = useState('');
  const [phoneOtp, setPhoneOtp] = useState('');
  const [verified, setVerified] = useState(false);

  const handleVerify = () => {
    if (!emailOtp || !phoneOtp) {
      toast.error('Please enter both OTP codes');
      return;
    }

    // Mock verification
    setVerified(true);
    toast.success('OTP verified successfully!');
    
    setTimeout(() => {
      toast.success('Registration submitted for admin approval');
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    }, 1000);
  };

  if (verified) {
    return (
      <div className="text-center space-y-6 py-8 animate-scale-in">
        <div className="flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle className="h-12 w-12" />
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-semibold mb-2">Verification Complete!</h3>
          <p className="text-muted-foreground">
            Your registration has been submitted for admin approval.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            You will receive an email and SMS notification once your account is activated.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-scale-in">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold mb-2">Verify Your Identity</h3>
        <p className="text-sm text-muted-foreground">
          Enter the OTP codes sent to your email and phone
        </p>
      </div>

      <div className="space-y-4">
        <div className="card-elegant p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Mail className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Email Verification</p>
              <p className="text-sm text-muted-foreground">{formData.email}</p>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="emailOtp">Email OTP</Label>
            <Input
              id="emailOtp"
              placeholder="Enter 6-digit code"
              maxLength={6}
              value={emailOtp}
              onChange={(e) => setEmailOtp(e.target.value)}
            />
          </div>
        </div>

        <div className="card-elegant p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary">
              <Phone className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Phone Verification</p>
              <p className="text-sm text-muted-foreground">{formData.phone}</p>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="phoneOtp">Phone OTP</Label>
            <Input
              id="phoneOtp"
              placeholder="Enter 6-digit code"
              maxLength={6}
              value={phoneOtp}
              onChange={(e) => setPhoneOtp(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-2 text-sm text-muted-foreground">
          <p>Didn't receive the code?</p>
          <button className="text-primary hover:underline font-medium">
            Resend OTP
          </button>
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={prevStep} className="flex-1">
          Back
        </Button>
        <Button onClick={handleVerify} className="flex-1">
          Verify & Submit
        </Button>
      </div>
    </div>
  );
};

export default StepFour;
