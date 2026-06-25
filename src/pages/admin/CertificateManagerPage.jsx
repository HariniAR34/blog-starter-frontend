import AdminEntityManager from '../../components/AdminEntityManager.jsx'
import { createCertificate, deleteCertificate, fetchCertificates, updateCertificate } from '../../services/api.js'

const initialValues = {
  title: '',
  issuer: '',
  image: '',
  issueDate: '',
}

const fields = [
  { name: 'title', label: 'Title' },
  { name: 'issuer', label: 'Issuer' },
  { name: 'issueDate', label: 'Issue Date', type: 'date' },
  { name: 'image', label: 'Certificate Image', type: 'file' },
]

const CertificateManagerPage = () => (
  <AdminEntityManager
    title="Certificates"
    description="Add certification cards to show course completion, achievements, and issuing organization details."
    fields={fields}
    initialValues={initialValues}
    loadItems={fetchCertificates}
    onCreate={createCertificate}
    onUpdate={updateCertificate}
    onDelete={deleteCertificate}
    renderPreview={(item) => <div className="rounded-2xl bg-white/5 p-3 text-xs text-slate-300">{item.issuer}</div>}
  />
)

export default CertificateManagerPage