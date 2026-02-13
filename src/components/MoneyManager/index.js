import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'
import './index.css'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

class MoneyManager extends Component {
  state = {
    title: '',
    amount: '',
    type: transactionTypeOptions[0].optionId,
    transactionsList: [],
    balance: 0,
    income: 0,
    expenses: 0,
  }

  componentDidMount() {
    const storedTransactions =
      JSON.parse(localStorage.getItem('transactionList')) || []

    this.setState({transactionsList: storedTransactions}, () => {
      this.changeIncome()
      this.changeExpenses()
      this.changeBalance()
    })
  }

  componentDidUpdate(prevProps, prevState) {
    const {transactionsList} = this.state
    if (prevState.transactionsList !== transactionsList) {
      localStorage.setItem('transactionList', JSON.stringify(transactionsList))
    }
  }

  onChangeTitle = event => {
    this.setState({title: event.target.value})
  }

  onChangeAmount = event => {
    this.setState({amount: event.target.value})
  }

  onChangeType = event => {
    this.setState({type: event.target.value})
  }

  addTransaction = event => {
    event.preventDefault()
    const {title, amount, type} = this.state
    if (title !== '' && amount !== '') {
      const updatedAmount = parseInt(amount)
      const newTransaction = {
        id: uuidv4(),
        title,
        amount: updatedAmount,
        type,
      }
      this.setState(
        prevState => ({
          transactionsList: [...prevState.transactionsList, newTransaction],
          title: '',
          amount: '',
        }),
        () => {
          this.changeIncome()
          this.changeExpenses()
          this.changeBalance()
        },
      )
    }
  }

  deleteTransaction = id => {
    this.setState(
      prevState => ({
        transactionsList: prevState.transactionsList.filter(
          eachItem => eachItem.id !== id,
        ),
      }),
      () => {
        this.changeIncome()
        this.changeExpenses()
        this.changeBalance()
      },
    )
  }

  changeIncome = () => {
    let totalIncome = 0
    const {transactionsList} = this.state
    transactionsList.forEach(eachItem => {
      if (eachItem.type === transactionTypeOptions[0].optionId) {
        totalIncome += eachItem.amount
      }
    })
    this.setState({income: totalIncome})
  }

  changeExpenses = () => {
    let totalExpenses = 0
    const {transactionsList} = this.state
    transactionsList.forEach(eachItem => {
      if (eachItem.type === transactionTypeOptions[1].optionId) {
        totalExpenses += eachItem.amount
      }
    })
    this.setState({expenses: totalExpenses})
  }

  changeBalance = () => {
    let totalIncome = 0
    let totalExpenses = 0
    const {transactionsList} = this.state

    transactionsList.forEach(eachItem => {
      if (eachItem.type === transactionTypeOptions[0].optionId) {
        totalIncome += eachItem.amount
      } else if (eachItem.type === transactionTypeOptions[1].optionId) {
        totalExpenses += eachItem.amount
      }
    })

    const updatedBalance = totalIncome - totalExpenses
    this.setState({balance: updatedBalance})
  }

  render() {
    const {title, amount, type, transactionsList, income, expenses, balance} =
      this.state
    return (
      <div className="MoneyManager-bg">
        <div className="Greetings-banner">
          <h1 className="Gb-heading">Hi, Vardhan</h1>
          <p className="Gb-para">
            Welcome back to your{' '}
            <span className="Gb-para-style">Money Manager</span>
          </p>
        </div>

        <MoneyDetails income={income} expenses={expenses} balance={balance} />

        <div className="Transaction-History">
          <div className="Add-Transaction">
            <form
              className="add-transaction-form"
              onSubmit={this.addTransaction}
            >
              <h1 className="at-title">Add Transaction</h1>

              <div className="input-box">
                <label className="label-text" htmlFor="title">
                  TITLE
                </label>
                <input
                  type="text"
                  className="ib-input"
                  placeholder="TITLE"
                  id="title"
                  onChange={this.onChangeTitle}
                  value={title}
                />
              </div>

              <div className="input-box">
                <label className="label-text" htmlFor="amount">
                  AMOUNT
                </label>
                <input
                  type="text"
                  className="ib-input"
                  placeholder="AMOUNT"
                  id="amount"
                  value={amount}
                  onChange={this.onChangeAmount}
                />
              </div>

              <div className="input-box">
                <label className="label-text" htmlFor="type">
                  TYPE
                </label>
                <select
                  className="ib-input"
                  id="type"
                  value={type}
                  onChange={this.onChangeType}
                >
                  {transactionTypeOptions.map(eachOption => (
                    <option
                      key={eachOption.optionId}
                      value={eachOption.optionId}
                    >
                      {eachOption.displayText}
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="add-btn">
                Add
              </button>
            </form>
          </div>

          <div className="History">
            <div className="history-box">
              <h1 className="at-title">History</h1>
              <ul className="history-container">
                <li className="history-header">
                  <p className="history-title">Title</p>
                  <p className="history-amount">Amount</p>
                  <p className="history-type">Type</p>
                </li>

                {transactionsList.map(eachItem => (
                  <TransactionItem
                    key={eachItem.id}
                    deleteTransaction={this.deleteTransaction}
                    transactionDetails={eachItem}
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyManager
