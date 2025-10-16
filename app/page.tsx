"use client";

import Header from "@/_components/header";
import Result from "@/_components/result";
import UserInput, { UserInputProp } from "@/_components/user-input";
import { useState } from "react";

export default function Home() {
  const [userInput, setUserInput] = useState<UserInputProp>({
    initialInvestment: 1000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10
  });

  // const inputIsValid = userInput.duration >= 1;

  const handleChange = (inputIdentifier: string, newValue: number) => {
    setUserInput((prev) => ({ ...prev, [inputIdentifier]: newValue }));
  };

  return (
    <div className='bg-gradient-to-b from-blue-950 to-blue-500  bg-fixed min-h-screen'>
      <div className='max-w-[800px]  m-auto flex flex-col space-y-10'>
        <Header title='Investment Calculator' />
        <UserInput onChange={handleChange} userInput={userInput} />
        <Result userInput={userInput} />
      </div>
    </div>
  );
}
