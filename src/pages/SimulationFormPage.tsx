import { SimulationForm } from "@/components/features/Simulation/Form/Form";


export function SimulationFormPage() {
  return (
    <div className="flex h-full w-full flex-col lg:min-h-[100vh] lg:flex-row">
      {/* Decorative brand panel — desktop only */}
      <div className="relative hidden decorative-bg overflow-hidden bg-blue-50/40 lg:flex lg:w-1/2 lg:items-center lg:justify-center">
        
      </div>

      {/* Form */}
      <div className="flex w-full flex-col pb-32 lg:w-1/2 lg:pt-32 lg:px-12 lg:pb-0">
        <div className="mx-auto w-full max-w-xl px-4 lg:max-w-md lg:px-0">
          <SimulationForm />
        </div>
      </div>
    </div>
  );
}
