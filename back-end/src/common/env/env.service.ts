import './load-env'
import { Injectable } from '@nestjs/common'
import { type Env, parseEnv } from './env.schema'

@Injectable()
export class EnvService {
  private readonly env: Env

  constructor() {
    this.env = parseEnv()
  }

  get<K extends keyof Env>(key: K): Env[K] {
    return this.env[key]
  }
}
