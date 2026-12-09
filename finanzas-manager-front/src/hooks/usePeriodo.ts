import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

//prueba 
//prueba 2
//prueba 3
export function usePeriodo() {
  const [searchParams, setSearchParams] = useSearchParams()
  const now = new Date()

  const periodoSeleccionado = searchParams.has('mes') || searchParams.has('anio')
  const mes = Number(searchParams.get('mes')) || now.getMonth() + 1
  const anio = Number(searchParams.get('anio')) || now.getFullYear()

  const setPeriodo = (newMes: number, newAnio: number) => {
    setSearchParams({ mes: String(newMes), anio: String(newAnio) }, { replace: true })
  }

  const anterior = useMemo(
    () => (mes === 1 ? { mes: 12, anio: anio - 1 } : { mes: mes - 1, anio }),
    [mes, anio]
  )

  const siguiente = useMemo(
    () => (mes === 12 ? { mes: 1, anio: anio + 1 } : { mes: mes + 1, anio }),
    [mes, anio]
  )

  return { mes, anio, periodoSeleccionado, setPeriodo, anterior, siguiente }
}
