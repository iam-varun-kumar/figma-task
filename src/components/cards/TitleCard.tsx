import './TitleCard.css'

const TitleCard = ({title}: {title: string}) => {
  return (
    <div className="title-card-div">
        <div className='black-box' />
        <p className='title-text'>{title}</p>
    </div>
  )
}

export default TitleCard;