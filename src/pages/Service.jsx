import React, { useEffect, useState } from 'react'
import './Css/Service.css'

// const users = [
//   {
//     id: 1,
//     username: "john",
//     lastName: "Doe",
//     email: "john.doe@example.com",
//     age: 28,
//     birthDate: "1997-03-15",
//     phone: "+1 555-1234",
//     company: {
//       name: "TechCorp",
//       city: "New York"
//     }
//   },
//   {
//     id: 2,
//     username: "emma",
//     lastName: "Stone",
//     email: "emma.stone@example.com",
//     age: 32,
//     birthDate: "1993-08-04",
//     phone: "+1 555-5678",
//     company: {
//       name: "WebWorks",
//       city: "San Francisco"
//     }
//   },
//   {
//     id: 3,
//     username: "michael",
//     lastName: "Smith",
//     email: "michael.smith@example.com",
//     age: 25,
//     birthDate: "2000-01-20",
//     phone: "+1 555-2468",
//     company: {
//       name: "SoftSolutions",
//       city: "Los Angeles"
//     }
//   },
//   {
//     id: 4,
//     username: "sophia",
//     lastName: "Brown",
//     email: "sophia.brown@example.com",
//     age: 30,
//     birthDate: "1995-11-05",
//     phone: "+1 555-9876",
//     company: {
//       name: "CloudBase",
//       city: "Chicago"
//     }
//   },
//   {
//     id: 5,
//     username: "liam",
//     lastName: "Wilson",
//     email: "liam.wilson@example.com",
//     age: 27,
//     birthDate: "1998-02-10",
//     phone: "+1 555-1111",
//     company: {
//       name: "NextGenTech",
//       city: "Austin"
//     }
//   },
//   {
//     id: 6,
//     username: "olivia",
//     lastName: "Taylor",
//     email: "olivia.taylor@example.com",
//     age: 29,
//     birthDate: "1996-07-21",
//     phone: "+1 555-2222",
//     company: {
//       name: "DataWave",
//       city: "Seattle"
//     }
//   },
//   {
//     id: 7,
//     username: "noah",
//     lastName: "Johnson",
//     email: "noah.johnson@example.com",
//     age: 31,
//     birthDate: "1994-05-12",
//     phone: "+1 555-3333",
//     company: {
//       name: "CyberTech",
//       city: "Denver"
//     }
//   },
//   {
//     id: 8,
//     username: "ava",
//     lastName: "Martinez",
//     email: "ava.martinez@example.com",
//     age: 26,
//     birthDate: "1999-09-09",
//     phone: "+1 555-4444",
//     company: {
//       name: "InnoSoft",
//       city: "Miami"
//     }
//   },
//   {
//     id: 9,
//     username: "ethan",
//     lastName: "Anderson",
//     email: "ethan.anderson@example.com",
//     age: 33,
//     birthDate: "1992-12-02",
//     phone: "+1 555-5555",
//     company: {
//       name: "AIWorks",
//       city: "Boston"
//     }
//   }
// ];

const Service = () => {

  useEffect(() => {
    api();
  },[])

  const api = async () => {
    let response = await fetch("https://dummyjson.com/users");
    response = await response.json();
    // console.log(response);
    setData(response.users);
  }
  const [data, setData] = useState([]);

  return (
    <div>
      Service
      <div><h1>Fetched Data through API</h1>
        {/* {console.log(data)} */}
        <table className='table' style={{border:"1"}}>
          <thead >
            <tr className='table'>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Birth Day Date</th>
              <th>Phone No.</th>
              <th>Working in Company</th>
            </tr>
          </thead>
          <tbody>
          {data.map(item => (
            <tr key={item.id}>
              <td>{`${item.username} ${item.lastName}`}</td>
              <td>{item.email}</td>
              <td>{item.age}</td>
              <td>{item.birthDate}</td>
              <td>{item.phone}</td>
              <td>{item.company.name}</td>
            </tr>
          ))}
        </tbody>

        </table>
      </div>
    </div>
  )
}

export default Service