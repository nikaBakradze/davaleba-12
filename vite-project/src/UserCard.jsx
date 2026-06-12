const UserCard = ({ name, age, role, skills, photo }) => {
  const cardClass = role === 'Admin' ? 'user-card admin' : 'user-card';

  return (
    <div className={cardClass}>
      <img src={photo} alt={name} />
      <h2>{name}</h2>
      <p>ასაკი: {age}</p>
      <p>როლი: {role}</p>
      <div>
        <h4>სკილები:</h4>
        <ul>
          {skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default UserCard;