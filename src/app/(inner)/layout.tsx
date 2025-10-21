import Header from "@/components/Header";

interface HomeLayoutProps {
  children: React.ReactNode;
}

const HomeLayout = ({ children }: HomeLayoutProps) => {
  return (
    <>
      <Header />
      <main>
        {children}
      </main>
      {/* <Footer /> */}
    </>
  )
}

export default HomeLayout;
