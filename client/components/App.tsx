import { useState } from 'react'

type DogSize = 'Small' | 'Medium' | 'Large'
const App = () => {
  const [ ownerName, setOwnerName ] = useState('')
  const [dogName,setDogName]=useState('')
  const [dogSize, setDogSize] = useState<DogSize>('Small')
  
  const handleFindMeetup = () => {
    if (ownerName.trim() === '') {
    console.log('Owner name is required')
    return
    }

    if (dogName.trim() === '') {
    console.log('Dog name is required')
    return
    }

    const registration = {
      ownerName: ownerName.trim(),
      dogName: dogName.trim(),
      dogSize,
    }

    const propertyToRead = 'dogSize'
    console.log(registration[propertyToRead])
    
    console.log(registration.dogName)

    console.log(registration)
  }

  return (
    <>
      <h1 className="text-3xl font-bold">Paw Pals 🐾</h1>
      <p>Every dog deserves a pal!</p>

      <label htmlFor="ownerName">Owner Name</label>
       <input
        id="ownerName"
        type="text"
        value={ownerName}
        onChange={(event) => setOwnerName(event.target.value)}
        placeholder="Enter your name"
       />

       <label htmlFor="dogName">Dog Name</label>
        <input
         id="dogName"
         type="text"
         value={dogName}
         onChange={(event) => setDogName(event.target.value)}
         placeholder="Enter your dog's name"
       />

       <label htmlFor="dogSize">Dog Size</label>

       <select
         id="dogSize"
         value={dogSize}
         onChange={(event) => setDogSize(event.target.value as DogSize)}
       >
         <option value="Small">Small</option>
         <option value="Medium">Medium</option>
         <option value="Large">Large</option>
       </select>

       <button onClick={handleFindMeetup}>Find My Meetup</button>
    </>
  )
}

export default App
