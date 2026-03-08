import { User } from "../users.entity"

export class UserResponseDTO {
  id: number
  email: string
  full_name: string
  phone?: string
  avatar_url?: string
  status: string
  created_at: Date

  constructor(user: User) {
    this.id = user.user_id
    this.email = user.email
    this.full_name = user.full_name
    this.phone = user.phone
    this.avatar_url = user.avatar_url
    this.status = user.status
    this.created_at = user.created_at
  }
}

