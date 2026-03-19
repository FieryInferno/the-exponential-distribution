const badges = ['Reliability', 'Queues', 'User actions', 'Churn']

const businessCards = [
  { title: 'Queues', desc: 'Membantu memodelkan waiting line dan kapasitas layanan.' },
  { title: 'Reliability', desc: 'Estimasi time-to-failure untuk mesin atau sistem.' },
  { title: 'Customer behavior', desc: 'Model time until purchase, return, atau churn.' },
  { title: 'Ops planning', desc: 'Mendukung keputusan staffing, shift, dan scaling.' },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-10 h-72 w-72 rounded-full bg-violet-300/20 blur-3xl" />
          <div className="absolute top-10 right-10 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-5 pb-10 pt-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
            Probability - Data Science
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            The Exponential Distribution
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-700 sm:text-base">
            Exponential distribution digunakan untuk mengukur{' '}
            <span className="font-semibold text-slate-900">berapa lama kita menunggu</span>{' '}
            sampai sebuah event random terjadi. Distribusi ini cocok untuk proses yang random,
            independen, dan tidak mengingat berapa lama kita sudah menunggu (memoryless).
          </p>
        </div>
      </header>

      <main className="mx-auto mt-6 max-w-5xl space-y-6 px-1 pb-16">
        <section className="grid gap-5 sm:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Intuisi</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Bayangkan kamu menunggu taksi di jalan. Taksi lewat secara random: kadang cepat,
              kadang lama. Exponential distribution memodelkan{' '}
              <span className="font-semibold text-slate-900">waktu tunggu</span> sampai taksi
              berikutnya muncul.
            </p>

            <div className="mt-4 rounded-xl border border-cyan-100 bg-cyan-50 p-4">
              <div className="text-xs font-semibold text-cyan-900">Key question</div>
              <div className="mt-1 text-sm text-slate-800">
                "How long do we expect to wait before something important happens?"
              </div>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Contoh use case (Data Science)</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-500" />
                Time until a user leaves a website (churn)
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-500" />
                Time until a customer makes a purchase
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-500" />
                Time until a machine fails (reliability)
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-500" />
                Analisis queue atau waiting line (servers, apps, layanan)
              </li>
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              {badges.map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs text-slate-700"
                >
                  {label}
                </span>
              ))}
            </div>
          </article>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Why measure waiting time?</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            Banyak pertanyaan di dunia nyata fokus pada "kapan akan terjadi?" bukan hanya
            "akan terjadi atau tidak". Jika kita bisa memodelkan waktu tunggu, kita bisa
            melakukan planning yang lebih baik dan mengambil keputusan yang lebih tepat.
          </p>
        </section>

        <section className="grid gap-5 sm:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Parameter (lambda)</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Lambda adalah <span className="font-semibold text-slate-900">rate</span> atau
              seberapa sering event terjadi per unit waktu. Dalam praktik, lambda sering
              dihubungkan dengan rata-rata waktu tunggu.
            </p>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-semibold text-slate-600">Estimator sederhana</div>
              <div className="mt-2 font-mono text-base text-slate-900">lambda = 1 / average</div>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Rumus probabilitas utama</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Kita biasanya ingin menghitung peluang event terjadi sebelum waktu t, atau
              peluang menunggu lebih lama dari t.
            </p>

            <div className="mt-4 space-y-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold text-slate-600">CDF (arrive within t)</div>
                <div className="mt-2 font-mono text-base text-slate-900">F(t) = 1 - e^(-lambda*t)</div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold text-slate-600">
                  Survival (wait longer than t)
                </div>
                <div className="mt-2 font-mono text-base text-slate-900">P(T &gt; t) = e^(-lambda*t)</div>
              </div>
            </div>
          </article>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Business use</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {businessCards.map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="font-semibold text-slate-900">{item.title}</div>
                <div className="mt-1 text-sm text-slate-700">{item.desc}</div>
              </div>
            ))}
          </div>
        </section>

        <footer className="rounded-2xl border border-cyan-100 bg-gradient-to-br from-cyan-50 to-violet-50 p-5">
          <div className="text-sm font-extrabold text-slate-900">Final clean insight</div>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            Exponential distribution membantu memodelkan dan memprediksi{' '}
            <span className="font-semibold text-slate-900">waiting time</span> untuk event
            random, sehingga kita bisa membuat keputusan yang lebih baik di sistem dunia nyata.
          </p>
        </footer>
      </main>
    </div>
  )
}