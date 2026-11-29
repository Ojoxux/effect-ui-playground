import { Schema } from "effect"

export const Source = Schema.Literals(["official"])
export type Source = typeof Source.Type

export const Item = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  author: Schema.String,
  source: Source,
  url: Schema.String,
  summary: Schema.String,
  topics: Schema.Array(Schema.String),
  emoji: Schema.NullOr(Schema.String),
  stage: Schema.NullOr(Schema.String)
})
export type Item = typeof Item.Type

export const Stage = Schema.Struct({
  id: Schema.String,
  number: Schema.Number,
  name: Schema.String,
  color: Schema.String
})
export type Stage = typeof Stage.Type
