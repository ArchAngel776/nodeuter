import type QueryBuilder from "@/api/database/QueryBuilder"
import type { ASC, DESC } from "@/data/database/query/SortingFields"

export type SortingFieldsReadQueryBuilder =
{
  [field: string]: typeof ASC | typeof DESC
}

export type ConditionBlockReadQueryBuilder<Value = unknown> =
{
  field: string
  operator: symbol
  value: Value
}

export interface ConditionsReadQueryBuilder
{
  where<Value = unknown>(condition: ConditionBlockReadQueryBuilder<Value>): this
  orWhere<Value = unknown>(...conditions: ConditionBlockReadQueryBuilder<Value>[]): this
  orWhere(callback: (conditionsReadQueryBuilder: ConditionsReadQueryBuilder) => ConditionsReadQueryBuilder): this
  andWhere<Value = unknown>(...conditions: ConditionBlockReadQueryBuilder<Value>[]): this
  andWhere(callback: (conditionsReadQueryBuilder: ConditionsReadQueryBuilder) => ConditionsReadQueryBuilder): this
}

export default interface ReadQueryBuilder<Query> extends QueryBuilder<Query>
{
  source(source: string): this
  fields(...fields: string[]): this
  sort(fields: SortingFieldsReadQueryBuilder): this
  conditions(callback: (conditionsReadQueryBuilder: ConditionsReadQueryBuilder) => ConditionsReadQueryBuilder): this
  offset(offset: number): this
  length(length: number): this
  distinct(distinct: boolean): this
}
