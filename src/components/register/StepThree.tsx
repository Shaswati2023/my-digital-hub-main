import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RegistrationData } from '@/pages/Register';
import { toast } from 'sonner';
import { Plus, X } from 'lucide-react';
import { useState } from 'react';

interface StepThreeProps {
  formData: RegistrationData;
  updateFormData: (data: Partial<RegistrationData>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const StepThree = ({ formData, updateFormData, nextStep, prevStep }: StepThreeProps) => {
  const [gstInput, setGstInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.billingAddress || !formData.idNumber) {
      toast.error('Please fill in all required fields');
      return;
    }

    nextStep();
  };

  const addGstNumber = () => {
    if (gstInput.trim()) {
      updateFormData({
        gstNumbers: [...(formData.gstNumbers || []), gstInput.trim()],
      });
      setGstInput('');
    }
  };

  const removeGstNumber = (index: number) => {
    updateFormData({
      gstNumbers: formData.gstNumbers?.filter((_, i) => i !== index),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-scale-in">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold mb-2">KYC Information</h3>
        <p className="text-sm text-muted-foreground">
          Verify your identity
        </p>
      </div>

      <div className="space-y-4">
        {formData.userType === 'individual' && (
          <div className="space-y-2">
            <Label htmlFor="dob">Date of Birth *</Label>
            <Input
              id="dob"
              type="date"
              value={formData.dob || ''}
              onChange={(e) => updateFormData({ dob: e.target.value })}
              required
            />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="billingAddress">Billing Address *</Label>
          <Input
            id="billingAddress"
            placeholder="Enter your billing address"
            value={formData.billingAddress}
            onChange={(e) => updateFormData({ billingAddress: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="idProofType">ID Proof Type *</Label>
          <Select
            value={formData.idProofType}
            onValueChange={(value) => updateFormData({ idProofType: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pan">PAN Card</SelectItem>
              <SelectItem value="aadhaar">Aadhaar Card</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="idNumber">ID Number *</Label>
          <Input
            id="idNumber"
            placeholder={`Enter your ${formData.idProofType.toUpperCase()} number`}
            value={formData.idNumber}
            onChange={(e) => updateFormData({ idNumber: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="idProofFile">Upload ID Proof *</Label>
          <Input
            id="idProofFile"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => updateFormData({ idProofFile: e.target.files?.[0] })}
            required
          />
          <p className="text-xs text-muted-foreground">
            Accepted formats: PDF, JPG, PNG (Max 5MB)
          </p>
        </div>

        {formData.userType === 'business' && (
          <div className="space-y-2">
            <Label>GST Numbers (Optional)</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Enter GST number"
                value={gstInput}
                onChange={(e) => setGstInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addGstNumber())}
              />
              <Button type="button" onClick={addGstNumber} size="icon" variant="outline">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {formData.gstNumbers && formData.gstNumbers.length > 0 && (
              <div className="space-y-2 mt-2">
                {formData.gstNumbers.map((gst, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-muted rounded-lg px-3 py-2"
                  >
                    <span className="text-sm">{gst}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeGstNumber(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={prevStep} className="flex-1">
          Back
        </Button>
        <Button type="submit" className="flex-1">
          Continue
        </Button>
      </div>
    </form>
  );
};

export default StepThree;
