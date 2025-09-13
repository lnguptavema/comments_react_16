import './index.css'

const CommentItem = props => {
  const {eachItem, onToggle, onDeleteImg, key} = props
  const {id, nameValue, date, commentValue, isLiked, classBackground} = eachItem

  const onClicked = () => {
    onToggle(id)
  }
  const onClickedImg = () => {
    onDeleteImg(id)
  }

  const link = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'
  return (
    <li key={key}>
      <div className="card1">
        {' '}
        <p className={`nameValue ${classBackground}`}>{nameValue} </p>
        <p className="date">{date}</p>
      </div>{' '}
      <div className="card2">
        <p className="commentValue">{commentValue} </p>
        <div className="card3">
          {' '}
          <div className="card31">
            {' '}
            <button
              type="button"
              onClick={onClicked}
              className="likeButtonContainer"
            >
              {' '}
              <img alt="likeButton" className="likeButton" src={link} />
            </button>
            <p className="likeText">Like</p>
          </div>
          <button data-testid="delete" type="button" className="buttonBin">
            <img
              className="deleteButton"
              src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png "
              alt="delete"
              onClick={onClickedImg}
            />
          </button>
        </div>{' '}
      </div>
    </li>
  )
}

export default CommentItem
