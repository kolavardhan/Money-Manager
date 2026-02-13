import {Component} from 'react'
import './index.css'

class MoneyDetails extends Component {
  render() {
    const {income, expenses, balance} = this.props
    return (
      <div className="Money-Details">
        <div className="MD balance-box">
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
            alt="balance"
            className="md-img"
          />
          <div className="amount-box">
            <p className="ab-para">Your Balance</p>
            <h1 className="ab-heading">Rs {balance}</h1>
          </div>
        </div>
        <div className="MD income-box">
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
            alt="income"
            className="md-img"
          />
          <div className="amount-box">
            <p className="ab-para">Your Income</p>
            <h1 className="ab-heading">Rs {income}</h1>
          </div>
        </div>
        <div className="MD expenses-box">
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
            alt="expenses"
            className="md-img"
          />
          <div className="amount-box">
            <p className="ab-para">Your Expenses</p>
            <h1 className="ab-heading">Rs {expenses}</h1>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyDetails
