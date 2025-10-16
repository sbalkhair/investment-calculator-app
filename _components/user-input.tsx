import { Input } from "@/components/ui/input";
export interface UserInputProp {
  initialInvestment: number;
  annualInvestment: number;
  expectedReturn: number;
  duration: number;
}
const UserInput = ({ onChange, userInput }: { userInput: UserInputProp; onChange: (inputIdentifier: string, newValue: number) => void }) => {
  return (
    <section className='grid grid-cols-1 md:grid-cols-2 space-y-5 gap-4   bg-blue-900 p-8 rounded-xl '>
      <div>
        <p className='flex flex-col gap-x-2 space-y-2'>
          <label className='font-bold text-white'>Initial Investment</label>
          <Input className='bg-white' type='number' required value={userInput.initialInvestment} onChange={(event) => onChange("initialInvestment", Number(event.target.value))} />
        </p>
      </div>

      <div>
        <p className='flex flex-col gap-x-2 space-y-2'>
          <label className='font-bold text-white'>annual Investment</label>
          <Input className='bg-white' type='number' required value={userInput.annualInvestment} onChange={(event) => onChange("annualInvestment", Number(event.target.value))} />
        </p>
      </div>

      <div>
        <p className='flex flex-col gap-x-2 space-y-2'>
          <label className='font-bold text-white'>Expected Return</label>
          <Input className='bg-white' type='number' required value={userInput.expectedReturn} onChange={(event) => onChange("expectedReturn", Number(event.target.value))} />
        </p>
      </div>

      <div>
        <p className='flex flex-col gap-x-2 space-y-2'>
          <label className='font-bold text-white'>Duration</label>
          <Input className='bg-white' type='number' required value={userInput.duration} onChange={(event) => onChange("duration", Number(event.target.value))} />
        </p>
      </div>
    </section>
  );
};
export default UserInput;
