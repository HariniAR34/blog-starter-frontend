import { useEffect, useState } from 'react'

const useApiQuery = (request, fallbackValue) => {
  const [data, setData] = useState(fallbackValue)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true

    const load = async () => {
      try {
        setLoading(true)
        setError('')
        const response = await request()
        if (mounted) {
          setData(response)
        }
      } catch (requestError) {
        if (mounted) {
          setError(requestError?.response?.data?.message || requestError.message)
          setData(fallbackValue)
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      mounted = false
    }
  }, [request, fallbackValue])

  return { data, loading, error, setData }
}

export default useApiQuery