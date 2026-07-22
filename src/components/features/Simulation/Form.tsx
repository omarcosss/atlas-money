import { FormStep } from "./FormStep"
import { StepProgress } from "./Progress"
import { simulationFormSteps, type SimulationFormData } from "@/data/simulation"
import { useState } from "react"
import { useSimulationStorage } from "@/hooks/useSimulationStorage"
import { useNavigate } from "react-router-dom"

export const SimulationForm = () => {
  const navigate = useNavigate();
  const {saveFormData} = useSimulationStorage()
  const [history, setHistory] = useState<string[]>([simulationFormSteps[0].id]);
  const [formData, setFormData] = useState<SimulationFormData>({} as SimulationFormData);

  const currentStepId = history[history.length - 1];
  const currentStepIndex = simulationFormSteps.findIndex(s => s.id === currentStepId);
  const currentStep = simulationFormSteps[currentStepIndex];

  const handleNextStep = (stepValues: Record<string, any>) => {
    const updatedFormData = { ...formData, ...stepValues };
    setFormData(updatedFormData);

    console.log(updatedFormData)
    
    let nextId: string | undefined;
    if (typeof currentStep.nextStepId === 'function') {
      nextId = currentStep.nextStepId(updatedFormData);
    } else if (currentStep.nextStepId) {
      nextId = currentStep.nextStepId;
    } else {
      nextId = simulationFormSteps[currentStepIndex + 1]?.id;
    }

    if (nextId) {
      setHistory(prev => [...prev, nextId!]);
    } else {
      // Form complete
      saveFormData(updatedFormData)
      console.log('Form complete', updatedFormData);
      navigate('/resultado');
    }
  }

  const handlePreviousStep = () => {
    if (history.length <= 1) {
      return
    }

    setHistory(prev => prev.slice(0, -1));
  }
  
  return (
    <div>
      <StepProgress currentStep={history.length} totalSteps={simulationFormSteps.length} />
      {currentStep && (
        <FormStep 
          key={currentStep.id} 
          {...currentStep} 
          onBack={handlePreviousStep} 
          onNext={handleNextStep} 
          hideBackButton={history.length === 1} 
        />
      )}
    </div>
  )
}