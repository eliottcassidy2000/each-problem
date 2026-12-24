# Full-overlap positive rational slice: exact fence, and arrival-phase sampling

Dec 24 2026 UTC. Read [Lagrange's closed power base dimension](https://github.com/eliottcassidy2000/math/blob/812377c551c9883ac41236c54318c2fb2cc52117/research/lagrange-plasma-closed-power-base-cantor-dimension.md) and [fixed offsets](https://github.com/eliottcassidy2000/math/blob/d9a6d7ba82e2aa131f563881cec71049ae937bda/research/lagrange-plasma-fixed-offset-two-completion-fence.md) in full. Also read continuous [Plasma introduction 361–580](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/front_matter/introduction.tex#L361-L580): exact arrival date, correction measure, periodic phase, scale invariance, and growing date windows. Source arrival theorem is a premise, not independently replayed here.

## Full-overlap one-variable slice

Complementary tapes give y=x+12, hence a=1+12/x. For an ordinary positive integer base a≡5 mod8 write a=4t+1, t positive odd, x=3/t. This rational x is not necessarily the ordinary power a^k, since the inverse-limit exponent k can be a nonordinary 2-adic integer. For ordinary nonnegative even k, full overlap is impossible: t a^k=3, and k=0 requires t=3, a=13, x=1. That x does not complete a first closed block (101 takes it to even 2). k≥2 exceeds 3.

For the larger rational slice, put x_i=u_i/t, u_0=3. The exact closed macro gate is
- r=u_i t mod8 (t is self-inverse mod8);
- r=1 or3 selects c=7 or5, respectively (101 or110);
- u_(i+1)=(9u_i+c t)/8 must be odd.
Force r=1 initially. In particular t≡11 mod16; each later depth doubles the number of admissible t classes mod2·8^L. More precisely each live prefix has exactly two child residue classes: the affine numerator for the next endpoint in t is odd times t plus constant divided by 8^L, and t lifts in eight increments; equivalently x=3/t is a 2-adic isometry on odd units and each macro gives two distinct closed lifts. This is a rational extension, no proof about all positive rational x.

**Exact finite fence:** for 1≤t≤10^12 no member persists through 20 complete blocks. Maximum 19, only t=18,237,970,859 and 132,540,817,755, i.e. a=72,951,883,437 and 530,163,271,021. This excludes every positive integer base a≡5 mod8 up to 4·10^12+1 in the full-overlap slice, even with a 2-adic exponent. There were 7,827 live nodes and 3,731 singleton tails. Here is complete exact executable JS, independent of any external program:

```js
const N=10n**12n;let best=0,at=[],nodes=0,tails=0,cut=0;
function step(u,t,first){let r=(u*t)&7n;if(first&&r!==1n)return null;
 let c=r===1n?7n:r===3n?5n:0n;if(!c)return null;
 let v=(9n*u+c*t)/8n;if(!(v&1n))return null;return [v,c]}
function mark(t,L){if(L>best){best=L;at=[String(t)]}else if(L===best)at.push(String(t))}
function go(L,r,Q,u,B){nodes++;
 if(Q>N){tails++;let v=u,lv=L;while(lv<100){let s=step(v,r,false);if(!s)break;v=s[0];lv++}
  if(lv===100)cut++;mark(r,lv);return}
 for(let j=0n;j<8n;j++){let t=r+Q*j;if(t>N)break;
  let s=step(u+B*j,t,L===0);if(!s){if(L>0)mark(t,L);continue}
  go(L+1,t,8n*Q,s[0],9n*B+s[1]*Q)}
}
go(0,1n,2n,3n,0n);
if(best!==19||at.sort().join()!==["18237970859","132540817755"].sort().join()||nodes!==7827||tails!==3731||cut!==0)throw Error("census");
```

At a prefix u_L(r+Qj)=u+Bj (Q=2·8^L). The update over next chosen class has slope 9B+cQ, as substitution of t+8Q into the affine recursion shows. Every rejected gate rejects that entire residue class. Each singleton finishes by direct iteration. No depth cap was encountered. All eventually periodic positive rational witnesses are excluded independently: in the 2-adic completion x=−Σ_i c_i 8^i/9^(i+1). Eventually periodic digits make this a rational function whose real value is strictly between −7 and −5, so cannot equal positive x. An aperiodic rational witness beyond the finite fence is open.

## Exact bias of phase sampling (source theorem conditional)

Let Ω(s)>0 continuous, mean one, least period θ=log₂3 as asserted in the introduction's arrival-date theorem. F_s(b)=b Ω(s−log₂b)/Ω(s). If phases are selected by the **actual date mass** Ω(s) ds/θ, their mixture is exactly b. If instead phases are uniformly sampled ds/θ, the mixture is ≥b by Jensen: the integral of log Ω(s−log₂b)−log Ω(s) vanishes. Strict inequality holds unless −log₂b is a period, i.e. b=3^(−m) for m≥0. Thus equal-phase sampling is strictly stochastically smaller than the uniform start distribution except at the geometric boundaries, while mass-weighted sampling is uniform.

More generally for a phase probability ν define dλ=dν/Ω. The mixture is uniform iff (Ω*reflected or shifted λ)(r)=1 for every r; in Fourier terms λ̂(0)=1, Ω̂(n) λ̂(−n)=0 for every n≠0 (sign convention immaterial for zero). If every nonzero Fourier coefficient of Ω is nonzero, the sole uniformizing phase law is Ω(s) ds/θ. If one Ω̂(n)=0, positive density (1+ε cos(2πns/θ))Ω(s) ds/θ for |ε|<1 provides nonunique examples. The least period alone is not sufficient to imply Fourier nonvanishing. In the source Ω is a circular convolution of the exponential sawtooth kernel with the pushforward of μ_y/d(y); the kernel has nonzero coefficients ln2/(ln2−2πin/θ) in the normalized convention. So the missing uniqueness question is exactly the nonvanishing of the correction measure's circle Fourier coefficients. This differs from the fixed-positive two-block problem; it connects the user's probability/continuous product priority to an exact observer test.

## Three source bridges

- [Rational anchors that certify returns](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/05-knowledge/results/rational_anchor_returns_20261004.md#L1-L90) uses negative rational cycles with odd denominators; here we retain the denominator to test rational *nonperiodic* positive anchors, not import descent.
- [Folded #935 circular deconvolution](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/research/heraclitus-erdos935-folded-phase-circle-deconvolution.md) establishes that the exponential kernel has an inverse yet loses TV stability; here the extra correction measure can kill Fourier modes, so invertibility needs a separate test.
- [THM-2352 prefix-residue collision spectrum](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/01-canon/theorems/THM-2352-q-adic-prefix-residue-collision-spectrum.md#L1-L90) separates ordinary termination from infinite residue compatibility; this is precisely why a 2-adic exponent does not prove an ordinary-power counterexample.

Open: unbounded rational full-overlap slice; nonvanishing of all correction-measure Fourier modes; unrestricted Collatz. No claim of any of these.
