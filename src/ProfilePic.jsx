 
function ProfilePic(){
    const imgURL = './src/assets/profile.jpg';
    const handleClick = (e) => e.target.style.display = "none";
    return(
        <img src={imgURL} alt="Profile Picture" onClick={(e) => handleClick(e)}/>
    );
}

export default ProfilePic