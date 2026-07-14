interface StepProgressProps {
  currentStep: number
  totalSteps: number
  stepTitle: string
}

export function StepProgress({ currentStep, totalSteps, stepTitle }: StepProgressProps) {
  const progress = (currentStep / totalSteps) * 100

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-surface h-1 w-full overflow-hidden rounded-full">
        <div
          role="progressbar"
          aria-valuenow={currentStep}
          aria-valuemin={1}
          aria-valuemax={totalSteps}
          aria-label={`Passo ${currentStep} de ${totalSteps}`}
          className="bg-primary h-full rounded-full transition-all durationduration-300"
          style={{ width: `${progress}%` }}></div>
      </div>
      <div className="flex w-full justify-between gap-4">
        <h2 className="text-2xl font-black leading-9">{stepTitle}</h2>
        <span className="leading-9 text-foreground-secondary text-xs">{currentStep}/{totalSteps}</span>
      </div>
    </div>
  )
}