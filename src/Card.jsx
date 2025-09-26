import profilePic from './assets/profile.jpg'

function Card(){
    return(
        <div className="card">
            <img className="card-img" src={profilePic} alt="Profile Picture" />
            <h2 className="card-title">Subash Raj Shrestha</h2>
            <p className='card-text'>I'm a student currently studying in RR Campus. I like payling video games.</p>
        </div>
    );
}

export default Card