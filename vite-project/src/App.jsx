import UserCard from './UserCard';
import './App.css';

function App() {
  const users = [
    {
      id: 1,
      name: "ალექსანდრე",
      age: 28,
      role: "Admin",
      skills: ["React", "Node.js", "Python"],
      photo: "https://picsum.photos/id/1025/158/150"
    },
    {
      id: 2,
      name: "გიორგი",
      age: 23,
      role: "User",
      skills: ["HTML", "CSS", "JavaScript"],
      photo: "https://picsum.photos/id/99/185/580"
    },
    {
      id: 3,
      name: "ნინო",
      age: 31,
      role: "Admin",
      skills: ["UI/UX", "Figma", "Tailwind"],
      photo: "https://picsum.photos/id/123/456/789"
    },
    {
      id: 4,
      name: "ლუკა",
      age: 21,
      role: "User",
      skills: ["SQL", "Windows", "Linux"],
      photo: "https://picsum.photos/id/231/876/385"
    }
  ];

  return (
    <div className="app-container">
      <h1>მომხმარებლების სია</h1>
      <div className="user-list">
        {users.map((user) => (
          <UserCard 
            key={user.id}
            name={user.name}
            age={user.age}
            role={user.role}
            skills={user.skills}
            photo={user.photo}
          />
        ))}
      </div>
    </div>
  );
}

export default App;