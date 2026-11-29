import './pages.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import people from '../configs/dummy_name.json';
// @ts-ignore - UserCard is implemented in JavaScript and has no declaration file
import UserCard from '../components/UserCard.jsx';
// @ts-ignore - SearchInput is implemented in JavaScript and has no declaration file
import SearchInput from '../components/SearchInput.jsx';
// @ts-ignore - Button is implemented in JavaScript and has no declaration file
import Button from '../components/Button.jsx'

export default function HomePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const filteredPeople = people.filter((person) =>
    person.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <main className="page home-page">
      <h1>Who needs to practice today?</h1>
      <section className="page-rows">
        <SearchInput value={search} onChange={setSearch} />
        <Button>Add Profile</Button>
      </section>
      <section className="page-rows">
        {filteredPeople.map((person) => (
          <UserCard
            key={person.id}
            name={person.name}
            age={person.age}
            img={person.imageUrl}
            onSeeProfile={() => console.log('Profile:', person.name)}
            onPractice={() => navigate(`/skills/${person.id}`)}
          />
        ))}
        {filteredPeople.length === 0 && <p>No profiles found.</p>}
      </section>
    </main>
  );
}
