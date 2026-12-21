
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

const MeetingButton = ({ text, locale }: { text?: string, locale: string }) => {
  return (
    <Link href={'https://calendly.com/ip-lmlegales/reunion'} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline" })}>
      <span>{text}</span>
    </Link >

  );
};

export default MeetingButton;