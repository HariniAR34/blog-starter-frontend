import { GlassCard, SectionHeading } from '../components/UI.jsx'
import useApiQuery from '../hooks/useApiQuery.js'
import { fetchCertificates, resolveMediaUrl } from '../services/api.js'
import { starterCertificates } from '../data/portfolio.js'

const CertificatesPage = () => {
  const { data = starterCertificates, loading } = useApiQuery(fetchCertificates, starterCertificates)
  const certificates = Array.isArray(data) && data.length ? data : starterCertificates

  return (
    <div className="section-shell space-y-8">
      <SectionHeading
        eyebrow="Certificates"
        title="Proof of learning and growth"
      />

      <div className="card-grid">
        {(loading ? starterCertificates : certificates).map((certificate) => (
          <GlassCard key={certificate._id} className="overflow-hidden p-0">
            <img src={resolveMediaUrl(certificate.image)} alt={certificate.title} className="h-48 w-full object-cover" />
            <div className="space-y-2 p-6">
              <h3 className="text-xl font-semibold text-white">{certificate.title}</h3>
              <p className="text-sm text-slate-300">Issued by {certificate.issuer}</p>
              <p className="text-sm text-slate-400">{certificate.issueDate ? new Date(certificate.issueDate).toLocaleDateString() : 'Starter credential'}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}

export default CertificatesPage