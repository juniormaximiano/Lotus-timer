import { zodResolver } from '@hookform/resolvers/zod'
import * as zod from 'zod'
import { FormProvider, useForm } from 'react-hook-form'
import { HandEye, PlayCircle } from 'phosphor-react'
import {
  HomeContainer,
  StartCountDownButton,
  StopCountDownButton,
} from './styles'
import { useContext } from 'react'
import { NewCycleForm } from './components/NewCycleForm'
import { Countdown } from './components/Countdown'
import { CyclesContext } from '../../contexts/CyclesContext'

const newCycleFormSchema = zod.object({
  task: zod.string().min(1, 'No minímo 5 min, no maximo 60 min.'),
  totalMinutes: zod.number().min(5).max(60),
})

type newCycleFormData = zod.infer<typeof newCycleFormSchema>

export function Home() {
  const { activeCycle, createNewCycle, breakCycle } = useContext(CyclesContext)

  const newCycleForm = useForm<newCycleFormData>({
    resolver: zodResolver(newCycleFormSchema),

    defaultValues: {
      task: '',
      totalMinutes: 0,
    },
  })

  const { handleSubmit, watch, reset } = newCycleForm

  function handleCreateNewCycle(data: newCycleFormData) {
    createNewCycle(data)
    reset()
  }

  const task = watch('task')
  const isSubmitDisable = !task

  return (
    <HomeContainer>
      <form onSubmit={handleSubmit(handleCreateNewCycle)} action="">
        <FormProvider {...newCycleForm}>
          <NewCycleForm />
        </FormProvider>
        <Countdown />

        {activeCycle ? (
          <StopCountDownButton onClick={breakCycle} type="button">
            <HandEye size={24} />
          </StopCountDownButton>
        ) : (
          <StartCountDownButton disabled={isSubmitDisable} type="submit">
            <PlayCircle size={24} />
          </StartCountDownButton>
        )}
      </form>
    </HomeContainer>
  )
}
