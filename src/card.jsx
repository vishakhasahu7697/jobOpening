import {Bookmark} from 'lucide-react'
const Card = (props) => {

  

  return (
  <div className="parent">

    <div className="card">
<div>
        <div className="top">
        <img src={props.brandLogo} alt="" />
        <button>Save <Bookmark size={12} /></button>
      </div>
     <div className="center">
       <h3>{props.company}<span>{props.datePosted}</span></h3>
       <h2>{props.post}</h2>
       <div className='center2'>
        <h4>{props.tag}</h4>
        <h4>{props.tag2}</h4>
       </div>
     </div>
</div>
     <div className="bottom">
       <div>
        <h3>{props.pay}</h3>
        <p>{props.location}</p>
       </div>
       <button>Apply now</button>
     </div>
    </div>
  </div>
  )
}

export default Card