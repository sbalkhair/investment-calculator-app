import { formatter } from "@/app/investment";
import { TableCell, TableRow } from "@/components/ui/table";
type resultData = {
  year: number;
  interest: number;
  valueEndOfYear: number;
  annualInvestment: number;
};
const RowsResult = ({ data, initialInvestment }: { data: resultData; initialInvestment: number }) => {
  const totalInterest = data.valueEndOfYear - data.annualInvestment * data.year - initialInvestment;
  const totalAmountInvested = data.valueEndOfYear - totalInterest;
  return (
    <TableRow>
      <TableCell className='text-center'>{data.year}</TableCell>
      <TableCell className='text-center'>{formatter.format(data.valueEndOfYear)}</TableCell>
      <TableCell className='text-center'>{formatter.format(data.interest)}</TableCell>
      <TableCell className='text-center'>{formatter.format(totalInterest)}</TableCell>
      <TableCell className='text-center'>{formatter.format(totalAmountInvested)}</TableCell>
    </TableRow>
  );
};
export default RowsResult;
