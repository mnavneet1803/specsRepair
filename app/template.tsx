import PageTransition from "@/components/loading/PageTransition";

export default function Template({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}
