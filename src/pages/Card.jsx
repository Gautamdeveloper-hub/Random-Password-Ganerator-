import style from "./Card.module.css"
const Card = ({head, para, number}) => {


  return (
    <>
      <div className={style.div}>
        <span className={style.span}> {number} </span>
        <h2 className={style.CardHead}> {head} </h2>
        <p className={style.cardPara}>{para}</p>
      </div>
    </>
  );
}

export default Card
