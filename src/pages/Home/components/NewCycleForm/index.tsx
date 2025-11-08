import { useFormContext } from 'react-hook-form'
import { FormContainer, TaskInput, MinutesAmountInput } from './styles'
import { useContext } from 'react'
import { CyclesContext } from '../../../../contexts/CyclesContext'

export function NewCycleForm() {
  const { activeCycle } = useContext(CyclesContext)
  const { register } = useFormContext()

  return (
    <FormContainer>
      <label htmlFor="task">vou me focar em</label>
      <TaskInput
        id="task"
        list="task-suggestions"
        placeholder="Qual o nome do projeto?"
        disabled={!!activeCycle}
        {...register('task')}
      />
      <datalist id="task-suggestions">
        <option value="Projeto Pessoal" />
        <option value="Projeto Pessoal" />
        <option value="Projeto Pessoal" />
      </datalist>
      <label htmlFor="minutosTotais">Durante</label>
      <MinutesAmountInput
        type="number"
        id="totalMinutes"
        placeholder="00"
        step={5}
        min={5}
        max={60}
        disabled={!!activeCycle}
        {...register('totalMinutes', { valueAsNumber: true })}
      />
      <span>Minutos.</span>
    </FormContainer>
  )
}
