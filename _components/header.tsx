import Image from "next/image";

const Header = ({ title }: { title: string }) => {
  return (
    <header className='flex items-center justify-center text-white  gap-x-2 py-12'>
      <div className='bg-black p-2 w-7 h-7 rounded-full'>
        <Image src={"vercel.svg"} alt={"vercel image"} width={100} height={100} priority />
      </div>
      <h1 className='font-bold'>{title}</h1>
    </header>
  );
};
export default Header;
