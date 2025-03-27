import { LightText} from '../Typography/Text.Styles'
import './InputLabelBox.css'

const InputLabelBox = ({fieldName}: {fieldName: string}) => {
  return (
    <div className="box">
        <LightText className='text-label'>{fieldName}</LightText>
        <input type='text' className='input-box-text' />
    </div>
  )
}

export default InputLabelBox