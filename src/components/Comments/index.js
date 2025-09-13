import './index.css'

import {Component} from 'react'

import {v4} from 'uuid'

import {formatDistanceToNow} from 'date-fns'

import CommentItem from '../CommentItem'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

class Comments extends Component {
  state = {count: 0, nameValue: '', commentValue: '', newList: []}

  onChangeName = event => {
    // console.log(event.target.value)
    this.setState({nameValue: event.target.value})
  }

  onChangeComment = event => {
    this.setState({commentValue: event.target.value})
  }

  onDeleteImg = id => {
    // delete img
    console.log(id)
    const {newList, count} = this.state
    this.setState({
      newList: newList.filter(eachItem => eachItem.id !== id),
      count: count - 1,
    })
  }

  onToggle = id => {
    this.setState(prevState => ({
      newList: prevState.newList.map(eachItem => {
        if (eachItem.id === id) {
          return {...eachItem, isLiked: !eachItem.isLiked}
        }
        return eachItem
      }),
    }))
  }

  onSubmit = event => {
    event.preventDefault()
    const containerBackgroundClassName =
      initialContainerBackgroundClassNames[
        Math.ceil(
          Math.random() * initialContainerBackgroundClassNames.length - 1,
        )
      ]

    const {nameValue, commentValue, count} = this.state
    const newComment = {
      id: v4(),
      nameValue,
      date: formatDistanceToNow(new Date()),
      commentValue,
      isLiked: false,
      classBackground: containerBackgroundClassName,
    }

    this.setState(prevState => ({
      newList: [...prevState.newList, newComment],
      count: count + 1,
      nameValue: '',
      commentValue: '',
    }))
  }

  render() {
    const {count, nameValue, commentValue, newList} = this.state
    return (
      <div className="mainContainer">
        <div className="Container">
          <div>
            <h1>Comments</h1>
            <p>Say something about 4.0 Technologies</p>
            <form className="cardItem" onSubmit={this.onSubmit}>
              <input
                placeholder="Your Name"
                onChange={this.onChangeName}
                value={nameValue}
              />
              <textarea
                placeholder="Your Comment"
                rows="8"
                cols="10"
                onChange={this.onChangeComment}
                value={commentValue}
              />
              <button type="submit" className="addComment">
                Add Comment
              </button>
            </form>{' '}
          </div>{' '}
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
            alt="comments"
          />
        </div>{' '}
        <div>
          <div className="containerCount">
            <p className="countParagraph">{count}</p>
            <p className="commentsCount">Comments</p>
          </div>{' '}
          <ul>
            {newList.map(eachItem => (
              <CommentItem
                formatDistanceToNow={formatDistanceToNow}
                eachItem={eachItem}
                onToggle={this.onToggle}
                onDeleteImg={this.onDeleteImg}
                key={eachItem.id}
                classValue={initialContainerBackgroundClassNames[count]}
              />
            ))}
          </ul>
        </div>{' '}
      </div>
    )
  }
}

export default Comments
