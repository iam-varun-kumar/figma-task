import { LightText, Slash, Typography } from "../Typography/Text.Styles";
import './Roadmap.css'

const RoadmapCheckout = () => {
  return (
    <div className="roadmap-div">
        <LightText>Account</LightText>
        <Slash />
        <LightText>My Account</LightText>
        <Slash />
        <LightText>Product</LightText>
        <Slash />
        <LightText>View Cart</LightText>
        <Slash />
        <Typography className="dark-text">CheckOut</Typography>
    </div>
  )
}

export default RoadmapCheckout;