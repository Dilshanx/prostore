import { cn } from "@/lib/utils";

function productPrice({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  //Ensure two decimal places
  const stringValue = value.toFixed(2);

  // Get the int/float
  const [int, decimal] = stringValue.split(".");

  return (
    <p className={cn("text-2xl", className)}>
      <span className='text-xs align-super'>$</span>
      {int}
      <span className='text-xs align-super'>{decimal}</span>
    </p>
  );
}
export default productPrice;
