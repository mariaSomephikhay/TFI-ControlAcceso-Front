import { useQuery } from '@tanstack/react-query'
import { cars, people } from '../services'
import { fullName, latestFirst } from '../utils/records'

export const useCars = () =>
  useQuery({
    queryKey: ['cars'],
    queryFn: () => cars.findAll(),
    select: latestFirst,
  })

export const usePeople = () =>
  useQuery({
    queryKey: ['people'],
    queryFn: () => people.findAll(),
    select: (rows) => [...rows].sort((a, b) => fullName(a).localeCompare(fullName(b), 'es')),
  })

export const useCar = (id: number) =>
  useQuery({
    queryKey: ['cars', id],
    queryFn: () => cars.findById(id),
  })

export const usePerson = (id: number) =>
  useQuery({
    queryKey: ['people', id],
    queryFn: () => people.findById(id),
  })
