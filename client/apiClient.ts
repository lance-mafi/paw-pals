import request from 'superagent'

const rootURL = new URL(`/api/v1`, document.baseURI)

export async function getGreeting() {
  const res = await request.get(`${rootURL}/greeting`)
  return res.body.greeting as string
}

type DogSize = 'Small' | 'Medium' | 'Large'

type Registration = {
  ownerName: string,
  dogName: string,
  dogSize: DogSize,
}

export async function addRegistration(registration: Registration) {
  const res = await request
    .post(`${rootURL}/registrations`)
    .send(registration)
  
  return res.body
}
