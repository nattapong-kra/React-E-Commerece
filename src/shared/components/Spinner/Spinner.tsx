import { ClipLoader } from 'react-spinners'
import styles from './Spinner.module.scss'

type SpinnerProps = {
  loading?: boolean
  label?: string
}

function Spinner({ loading = true, label = 'Loading' }: SpinnerProps) {
  if (!loading) {
    return null
  }

  return (
    <div className={styles.root} role="status" aria-label={label}>
      <ClipLoader color="#0d6efd" size={40} aria-label={label} />
    </div>
  )
}

export default Spinner
