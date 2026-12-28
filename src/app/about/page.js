export const metadata = {
  title: 'About',
  description: 'Dongwoo Lee studies mathematics, scientific computing, and their applications in healthcare.',
  alternates: { canonical: '/about/' },
}

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12 sm:py-20">
      <h1 className="mb-8 text-4xl font-semibold tracking-tight sm:text-5xl">About</h1>
      <div className="space-y-6 text-base leading-8 text-zinc-700 sm:text-lg sm:leading-8">
        <p>
          I’m Dongwoo Lee, an undergraduate researcher studying mathematics and scientific computing.
          After three years studying computer science, machine learning, and digital healthcare,
          I returned to mathematics to better understand the models I used in medical AI.
        </p>
        <p>
          I use Lean 4 to formalize proofs and Julia to explore numerical solutions to differential
          equations. I’m particularly interested in how mathematical models can explain patterns in
          physiological signals. I also study the linear algebra behind quantum circuits and algorithms.
        </p>
        <p>
          I’m a member of <span lang="ko">수학의 즐거움</span> (Enjoying Math).
          On this blog, I share study notes, proofs, and questions that come up in my research.
        </p>
      </div>
    </main>
  )
}
