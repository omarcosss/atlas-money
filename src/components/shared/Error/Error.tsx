import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react"

import { Button } from "@/components/shared/Button/Button"

interface ErrorProps {
  simulationId: string
  message: string
  onRetry: () => void
}

export function Error({ simulationId, message, onRetry }: ErrorProps) {
  if (!simulationId || !message) {
    return null
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-6">
      <p className="text-sm textext-red-500">{message}</p>
      <Button variant="primary" className="px-6" onPress={onRetry}>
        <div className="flex items-center gap-2">
          <ArrowCounterClockwiseIcon size={16} />
          <span>Tentar novamente</span>
        </div>
      </Button>
    </div>
  )
}
