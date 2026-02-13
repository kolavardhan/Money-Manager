import {Component} from 'react'
import './index.css'

class TransactionItem extends Component {
  render() {
    const {transactionDetails, deleteTransaction} = this.props
    const {title, amount, type, id} = transactionDetails

    const onClickDeleteItem = () => {
      deleteTransaction(id)
    }

    return (
      <li className="history-item">
        <p className="history-title">{title}</p>
        <p className="history-amount">Rs {amount}</p>
        <div className="type-delete-box">
          <p className="history-item-type">{type}</p>
          <button
            type="button"
            className="delete-btn"
            onClick={onClickDeleteItem}
            data-testid="delete"
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png"
              alt="delete"
              className="delete-img"
            />
          </button>
        </div>
      </li>
    )
  }
}

export default TransactionItem
