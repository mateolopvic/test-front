import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';


function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://127.0.0.1:8090/api/medical-history/medical-history')
      .then(response => response.json())
      .then(json => {
        setData(json);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h1> Historial Médico</h1>

        <button>Crear nuevo historial</button>
      <table border = "1" cellPadding = "8">
        <thead>
          <th>usuario</th>
          <th>fecha</th>
          <th>condiciones crónicas</th>
        </thead>
        <tbody>
          {data.map(item => (
            <tr key={item.id}>
              <td>{item.user?.first_name}</td>
              <td>{item.createdDate}</td>
              <td>{item.chronic_conditions}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App;
