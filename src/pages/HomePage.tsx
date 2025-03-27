import Banner from '../components/Banner/Banner';
import Header from '../components/Header/Header'
import HomeSection from '../components/HomeSection/HomeSection';
import SideBar from '../components/Sidebar/SideBar';
import TopHeader from '../components/TopHeader/TopHeader'

const HomePage = () => {
  return (
    <>
        <TopHeader ></TopHeader>
        <Header></Header>
        <SideBar />
        <Banner />
        <HomeSection />
    </>
  )
}

export default HomePage;