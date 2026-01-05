import { Hero } from "../hero"

export class HeroTeam {
  id!: number
  name!: string
  leaderId!: number
  leader!: Hero
  members!: Hero[]
}