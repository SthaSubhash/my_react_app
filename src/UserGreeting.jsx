import PropTypes from 'prop-types'

function UserGreeting({isLoggedIn = true, username = "Guest"}) {
    const welcomeMsg = <h2 className="welcome-msg">Welcome {username}!</h2>;
    const loginPrompt = <h2 className="login-prompt">Please login to continue!</h2>;
    return(
        isLoggedIn ?  welcomeMsg:loginPrompt                           
    );
}

UserGreeting.proptypes = {
    isLoggedIn: PropTypes.bool,
    username: PropTypes.string,
}
export default UserGreeting