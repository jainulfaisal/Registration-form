import {Component} from 'react'
import './index.css'

class RegistrationForm extends Component {
  state = {
    firstName: '',
    lastName: '',
    firstNameError: false,
    lastNameError: false,
    isSubmitted: false,
  }

  onFirstnameChange = event => {
    this.setState({firstName: event.target.value})
  }

  onlastNameChange = event => {
    this.setState({lastName: event.target.value})
  }

  onBlurFirstName = () => {
    const {firstName} = this.state
    if (firstName === '') {
      this.setState({firstNameError: true})
    } else {
      this.setState({firstNameError: false})
    }
  }

  onBlurLastName = () => {
    const {lastName} = this.state
    if (lastName === '') {
      this.setState({lastNameError: true})
    } else {
      this.setState({lastNameError: false})
    }
  }

  onSubmitForm = event => {
    event.preventDefault()

    const {firstName, lastName} = this.state

    if (firstName === '') {
      this.setState({firstNameError: true})
    } else {
      this.setState({firstNameError: false})
    }

    if (lastName === '') {
      this.setState({lastNameError: true})
    } else {
      this.setState({lastNameError: false})
    }

    if (firstName !== '' && lastName !== '') {
      this.setState({isSubmitted: true})
    }
  }

  anotherResponse = () => {
    this.setState({
      firstName: '',
      lastName: '',
      firstNameError: false,
      lastNameError: false,
      isSubmitted: false,
    })
  }

  renderSuccess() {
    return (
      <div className="success-bg">
        <img
          src="https://assets.ccbp.in/frontend/react-js/success-icon-img.png"
          className="success-logo"
          alt="success"
        />
        <p className="success-para">Submitted Successfully</p>
        <button
          type="button"
          className="another-response-btn"
          onClick={this.anotherResponse}
        >
          Submit Another Response
        </button>
      </div>
    )
  }

  render() {
    const {firstName, lastName, firstNameError, lastNameError, isSubmitted} =
      this.state

    return (
      <div className="registrationForm-bg">
        <h1 className="heading">Registration</h1>
        {isSubmitted ? (
          this.renderSuccess()
        ) : (
          <form className="form-container" onSubmit={this.onSubmitForm}>
            <div className="input-container">
              <label htmlFor="firstName">FIRST NAME</label>
              <input
                type="text"
                id="firstName"
                placeholder="First name"
                value={firstName}
                onChange={this.onFirstnameChange}
                onBlur={this.onBlurFirstName}
              />
              {firstNameError && <p className="error-msg">Required</p>}
            </div>
            <div className="input-container">
              <label htmlFor="lastName">LAST NAME</label>
              <input
                type="text"
                id="lastName"
                placeholder="Last name"
                value={lastName}
                onChange={this.onlastNameChange}
                onBlur={this.onBlurLastName}
              />
              {lastNameError && <p className="error-msg">Required</p>}
            </div>
            <div className="btn-container">
              <button type="submit" className="form-btn">
                Submit
              </button>
            </div>
          </form>
        )}
      </div>
    )
  }
}
export default RegistrationForm
