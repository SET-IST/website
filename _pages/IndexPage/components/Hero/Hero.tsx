import { Title, Text, Container, Group, Button } from '@mantine/core'
import classNames from 'classnames'

export default function Example() {
  return (
    <div className="h-screen relative overflow-hidden bg-cover bg-no-repeat bg-[url('/img/feira.webp.atualizada.JPG')] flex flex-col items-center justify-center gap-5 sm:gap-10">
      <h1
        className={classNames(
          'text-[#00415a] font-poppins font-bold text-center -translate-y-12  text-5xl drop-shadow-md',
          'md:text-7xl md:leading-relaxed',
          'lg:text-[72px] lg:leading-[90px] lg:tracking-[0.035em]'
        )}
      >
        Jornadas Empresariais e <br />
        Tecnológicas
      </h1>

      <Text className="text-center font-poppins uppercase drop-shadow-md" fw={600} c="gray.8">
        <span className="sm:text-xl">
          De {process.env.NEXT_PUBLIC_EVENT_DATES} no Instituto Superior Técnico - Campus Oeiras
        </span>
      </Text>
    </div>
  )
}
                       