import { ChevronLeft, ChevronRight, RefreshCw, Search, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import type { UseQueryResult } from '@tanstack/react-query'
import { searchText } from '../utils/records'
import { Empty, Failure, Loading } from './States'

type DirectoryProps<T> = {
  query: UseQueryResult<T[]>
  label: string
  hint: string
  searchable: (row: T) => string
  children: (rows: T[]) => ReactNode
}

const pageSize = 10

export function Directory<T>({ query, label, hint, searchable, children }: DirectoryProps<T>) {
  const [search, setSearch] = useState('')
  const [index, setIndex] = useState(0)
  const term = searchText(search)
  const results = (query.data ?? []).filter((row) => searchText(searchable(row)).includes(term))
  const page = Math.min(index, Math.max(Math.ceil(results.length / pageSize) - 1, 0))
  const start = page * pageSize
  const rows = results.slice(start, start + pageSize)

  return (
    <section className="panel">
      <div className="section-head directory">
        <h2>{label}</h2>
        <div className="actions">
          <div className="search">
            <Search size={17} />
            <input
              value={search}
              placeholder={hint}
              aria-label={hint}
              onChange={(event) => {
                setSearch(event.target.value)
                setIndex(0)
              }}
            />
            {search && (
              <button
                aria-label="Limpiar búsqueda"
                onClick={() => {
                  setSearch('')
                  setIndex(0)
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>
          <button
            className="icon-btn"
            aria-label="Actualizar"
            onClick={() => query.refetch()}
            disabled={query.isFetching}
          >
            <RefreshCw className={query.isFetching ? 'spin' : ''} size={17} />
          </button>
        </div>
      </div>
      {query.isPending ? (
        <Loading />
      ) : query.isError ? (
        <Failure error={query.error} retry={query.refetch} />
      ) : rows.length ? (
        <>
          {children(rows)}
          <div className="pagination">
            <span>
              {start + 1}–{start + rows.length} de {results.length}
            </span>
            <button
              className="icon-btn"
              aria-label="Anterior"
              disabled={!page}
              onClick={() => setIndex(page - 1)}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              className="icon-btn"
              aria-label="Siguiente"
              disabled={start + pageSize >= results.length}
              onClick={() => setIndex(page + 1)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </>
      ) : (
        <Empty>{term ? 'No hay coincidencias para esa búsqueda.' : 'Todavía no hay registros.'}</Empty>
      )}
    </section>
  )
}
