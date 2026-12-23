# S427: exact minimal-shell cumulant inversion and sharp read count

[Archive S427](https://github.com/eliottcassidy2000/math/commit/a8860fcc556b32a5c6bcbacd35f6c96bb6080087) considers P=aZ+bW+c+dZW under standard complex Gaussian moments, E[Z^j W^k]=j! δ_jk. Its finite ideal test can be replaced by explicit readout, with no Groebner solving. The full two-variable GMC was already proved in [Wilson](https://arxiv.org/abs/2607.23887); the target here is sharp quantitative identification.

Write w=ab. Formal exponential generating function (expand angular monomials, then integrate radial gamma):
    E exp(tP)=exp(ct)/(1−dt) * exp(w t²/(1−dt)).
Indeed the charge-zero angular term is Σ (w s t²)^j/(j!)² with s=ZW, then E[e^{tds}s^j]=j!/(1−dt)^{j+1}. Define cumulant kappa_n=n![t^n] log E exp(tP). Then kappa_1=c+d and for n≥2,
    S_n=kappa_n/(n−1)!=d^n+n w d^(n−2).
In particular S2=d²+2w, S3=d³+3wd, S4=d⁴+4wd², S5=d⁵+5wd³. If first 3 moments vanish, c=−d,w=−d²/2, and S3=−d³/2 forces d=0: hence c=w=0. Sharp first 3 (d=1,c=−1,w=−1/2 kills first two). This direct proof extends the archived minimal-shell emptiness.

**The full unmarked moment sequence is recovered from first FIVE moments, and five is sharp.** First 4 generally suffice. Proof: c determined by mean once d known, w by S2. Suppose d≠e give same S2,S3. Cubic d³−3S2 d+2S3=0 gives d²+de+e²=3S2. Equality S4 yields (d²−e²)(2S2−d²−e²)=0. If e≠−d, then d²+e²=2S2 and de=S2, implying (d−e)²=0 contradiction. Thus only possible distinct d,e are e=−d≠0, S2=d²/3, w=−d²/3 and S3=0. At S5, value is −2d⁵/3 and changes sign, so five resolves. Example d=±1,c=∓1,w=−1/3 gives same first four, different fifth; choose a=1,b=w. Distinct (a,b) with same product remain permanently equivalent to unmarked observer. Thus the fifth read is precisely an exceptional chiral separation, not a generic dimensional lower bound.

For the gamma variant s∼Gamma(α), circular uniform direction, third-moment null detection remains exactly 3: center c=−α d, second central moment α(d²+2w), third 2α d³+6αdw. If α>0 then first 3 vanish only if d=w=0. The exact five-read inverse above is claimed only for α=1, where the exponential MGF simplifies.

Roots S140 radial trichotomy, S414 hidden angular allocations, S149 fourth/sixth moment cancellations. Peer S5917's shifted Hankel insertion likewise restores a missing signed direction; our small rational generating function detects unique chirality by one further read. No new unbounded GMC theorem.
