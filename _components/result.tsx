import { calculateInvestmentResults } from "@/app/investment";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertTriangle } from "lucide-react";
import RowsResult from "./rows-result";
import { UserInputProp } from "./user-input";

const Result = ({ userInput }: { userInput: UserInputProp }) => {
  const resultData = calculateInvestmentResults(userInput);
  if (resultData.length === 0) {
    return (
      <div className='bg-blue-50/20 p-2 text-center text-blue-50 rounded-2xl'>
        <div className='flex items-center justify-center gap-x-2'>
          <AlertTriangle />
          <div> Invalid input data provided</div>
        </div>
      </div>
    );
  }
  const initialInvestment = resultData[0].valueEndOfYear - resultData[0].interest - resultData[0].annualInvestment;

  return (
    <div className='bg-white p-5 mb-20 rounded-2xl'>
      <Table>
        <TableHeader className='bg-slate-200 '>
          <TableRow>
            <TableHead className='text-black font-semibold text-center'>Year</TableHead>
            <TableHead className='text-black font-semibold text-center'>Investment Value</TableHead>
            <TableHead className='text-black font-semibold text-center'>Interest (Year)</TableHead>
            <TableHead className='text-black font-semibold text-center'>Total Interest</TableHead>
            <TableHead className='text-black font-semibold text-center'>Invested Capital</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {resultData.map((data) => (
            <RowsResult initialInvestment={initialInvestment} key={data.year} data={data} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
export default Result;
