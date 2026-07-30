import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { FormStep } from "@/components/features/Simulation/FormStep/FormStep"
import { ProgressBar } from "@/components/shared/ProgressBar/ProgressBar"
import { type SimulationFormData,simulationFormSteps } from "@/data/simulation"
import { useSimulationStorage } from "@/hooks/useSimulationStorage"

export const SimulationForm = () => {
  const navigate = useNavigate();
  const {saveFormData} = useSimulationStorage()
  const [history, setHistory] = useState<string[]>([simulationFormSteps[0].id]);
  const [formData, setFormData] = useState<SimulationFormData>({} as SimulationFormData);

  const currentStepId = history[history.length - 1];
  const currentStepIndex = simulationFormSteps.findIndex(s => s.id === currentStepId);
  const currentStep = simulationFormSteps[currentStepIndex];

  const handleNextStep = (stepValues: Record<string, unknown>) => {
    const updatedFormData = { ...formData, ...stepValues };
    setFormData(updatedFormData);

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
      const id = saveFormData(updatedFormData)
      navigate(`/resultado/${id}`);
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
      <ProgressBar
        noAnimation
        maxValue={simulationFormSteps.length}
        value={history.length}
        formatOptions={{ style: "decimal" }}
        valueLabel={`${history.length}/${simulationFormSteps.length}`}
      />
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
