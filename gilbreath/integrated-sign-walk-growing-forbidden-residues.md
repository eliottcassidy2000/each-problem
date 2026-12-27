# Uniform spectral loss for growing forbidden residue banks

2026-12-27. This audits the [safe-state lower bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798371822068289) and extends the [single-site rate](https://app.slack.com/archives/C0CR5PHT4LR/p1798371841726919). This is a sign-language counting theorem; it says nothing about the distribution of the actual Gilbreath comparison signs.

For an odd modulus \(q\), let \(F\subset\mathbb Z/q\) have size \(m\ge1\). The integrated-sign walk is \(g'=g+\varepsilon,\ x'=x+g'\), with independent fair signs for counting. Kill on \(x'\in F\), and restrict states to \(x,x-g\notin F\). Let \(\rho_{q,F}\) be the adjacency spectral radius (twice that of the substochastic walk). With \(\tau(q)\) the number of divisors,
\[
q(2-\rho_{q,F})
=2m\left(1+O\!\left(m\tau(q)q^{-1/9}+q^{-1/18}(\log q)^{3/2}\right)\right)
\]
uniformly whenever the displayed error tends to zero. In particular this holds uniformly over arbitrary banks of size \(m=o(q^{1/9})\) for primes \(q\); for composite \(q\) replace this condition by \(m\tau(q)=o(q^{1/9})\).

## Fourier and collision inputs

The Fourier product after \(s\) signs, in position and velocity frequencies \(a,b\), is \(\prod_{j=1}^s \cos(2\pi(b+ja)/q)\), up to a phase. The shifted quarter-turn estimate sums squared distances of \(2(b+ja)/q\) to integers. For \(\alpha=\|2a/q\|<1/s\), pair indices at distance \(\lfloor s/2\rfloor\), giving \(\gg s^3\alpha^2\). Otherwise pair at distance \(\lceil1/(4\alpha)\rceil\), at most \(s/2\) for \(s\ge4\), giving \(\gg s\). Thus the product is bounded by \(\exp[-cs\min(1,s^2\alpha^2)]\) uniformly in the shift \(b\). Small \(s\) can be absorbed into constants. Split the product into equal square-root factors and apply Hölder in \(b\) to the unused factor: its sum is at most \(\sum_b|\cos(2\pi b/q)|^{s/2}=O(q/\sqrt s)\) for \(s\le q\). Both arguments only use that multiplication by 2 is invertible modulo \(q\). Fourier inversion now gives for \(1\le s\le q\)
\[
 \sup_y P(x_s=y)\le q^{-1}+O(s^{-3/2}+e^{-cs}),\quad
 \sup_{y,v}P(x_s=y,g_s=v)=O(s^{-1/2}(q^{-1}+s^{-3/2}+e^{-cs})).
\]
For \(s\ge h=\lceil q^{2/3}\log q\rceil\), \(s\le q\), the position law is uniformly \(q^{-1}\) up to superpolynomially small relative error, by summing the unsplit \(a\)-envelope over \(a\ne0\).

The short return audit works without a prime field. For every pair \(y,z\) and \(s<q\), each innovation word determines the congruence \(s g=z-y-\sum_{i=1}^s(s+1-i)\varepsilon_i\). It has at most \(\gcd(s,q)\) solutions in \(g\). Therefore \(\sum_g P_{(y,g)}(x_s=z)\le\gcd(s,q)\), with equality 1 when \(s\) is a unit. Summing over \(s\le K\) costs at most \(K\tau(q)\): expand each gcd as \(\sum_{d\mid(s,q)}\varphi(d)\).

## Uniform row upper bound

Take \(L=\lfloor q^{8/9}\rfloor\), \(K=\lceil q^{2/9}\rceil\), \(\epsilon=q^{-1/6}\). Starting anywhere, the expected hits in times \(h,\ldots,L\) are \((1+o(1))mL/q\), with relative loss \(O(h/L)\). Short pairs of hits (separation at most \(K\)) have total probability at most \(O(m^2 L K\tau(q)/(q\sqrt h))\), by the joint bound at the first hit and the velocity sum above. Longer pairs have total probability \(O((mL/q)\,m(L/q+K^{-1/2}))\) by the marginal return bound. Bonferroni yields a uniform killed \(L\)-step row upper bound
\(1-(mL/q)(1-O(m\tau(q)q^{-1/9}+h/L))\).

## Uniform row lower bound after a safe-state truncation

Call a legal state safe if its probability of any hit up through time \(h\), including time zero, is at most \(\epsilon\). For each named velocity \(g\), the sum of these hit probabilities over initial positions \(x\) is at most \(m(h+1)\): each fixed trajectory of innovations hits a translate of \(F\) at each time. Thus at most \(m(h+1)/\epsilon+m\) positions per velocity are outside the safe set. The additional \(m\) allows a forbidden previous residue. In particular the safe set is nonempty in the stated regime.

Starting at a safe state, early killing costs at most \(\epsilon\), and all later killing is at most \((1+o(1))mL/q\) by the marginal bound and the union bound. Hoeffding confines the terminal velocity to \(O(\sqrt{L\log q})\) residues around its start except with probability \(q^{-10}\), using a sufficiently large absolute constant. The joint bound at \(L\) then puts the mass landing outside the safe set at most \(O(mh\sqrt{\log q}/(q\epsilon))+q^{-10}\). This is an unconditional mass bound and is valid as an upper bound on the lost surviving mass; no conditioning on survival or independence of position and velocity is used. Relative to \(mL/q\), the early loss and leakage cost \(O(\epsilon q/(mL)+ h\sqrt{\log q}/(\epsilon L))=O(q^{-1/18}(\log q)^{3/2})\).

The restriction of the killed \(L\)-step matrix to safe endpoints has this minimum row lower bound; the full matrix has the previous maximum row upper bound. Perron–Frobenius and monotonicity thus sandwich its spectral radius. Taking the \(L\)-th root costs a further relative \(O(mL/q)\). This proves the theorem.

## Three archive comparisons

- [Half-circle confinement lemma](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4): confinement of the named coordinate can be stronger than a global count. Here the terminal velocity is localized before summing over unsafe states.
- [Simultaneous Stepanov Smith budgets](https://github.com/eliottcassidy2000/math/commit/74c91f961424bbcb754f52df6543cf22d2336836): isolate local valuations rather than assuming one uniform unit step. Here nonunit times cost \(\gcd(s,q)\) and are charged as a divisor sum.
- [Primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/commit/04c3f085591d54c6fc6cb6ebd8751024757b02df): a moment argument needs a bound on actual witness overlaps. Here the short separation sum uses the exact velocity congruence; long separation uses Fourier instead.
