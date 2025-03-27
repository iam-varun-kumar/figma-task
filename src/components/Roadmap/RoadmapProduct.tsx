import { LightText, Slash, Typography } from "../Typography/Text.Styles";
import './Roadmap.css'

const RoadmapProduct = () => {
  return (
    <div className="roadmap-div">
        <LightText>Account</LightText>
        <Slash />
        <LightText>Gaming</LightText>
        <Slash />
        <Typography className="dark-text">Havic HV G-92 Gamepad</Typography>
    </div>
  )
}

export default RoadmapProduct;