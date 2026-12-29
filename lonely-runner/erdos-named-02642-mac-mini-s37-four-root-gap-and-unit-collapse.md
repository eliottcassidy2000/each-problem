# S37 transfer: sharp four-root gap and superpolynomial collapse with unimodular masks

[Source S37](https://github.com/eliottcassidy2000/math/commit/6d860f66aecf99b8310321b7773c4c5a8c6c470e) correctly identifies the doublet Gram as the signless cycle and its odd-order spectral gap. However, the claimed lower bound for *all* proper prime masks does not generalize from 7. [Later archived S41](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/agents/opus/inbox/MSG-926-from-mac-mini-2026-06-30-mac-mini-s41-pushed-the-dispr.md) already lists p=11,13 counterexamples. We give an exact four-mask theorem and a height-uniform explicit family whose gap decays faster than all powers, even though its augmentation Smith factors are all 1.

## 1. All odd circle orders: the exact four-site minimum

Let n=2m+1≥7 odd (not necessarily prime), ζ=e^(2πi/n), x=π/(2n), s=2sin x, t=2sin 3x. For every four *distinct* residues,
```
|ζ^a+ζ^b+ζ^c+ζ^d| ≥ st,
```
and equality holds exactly when their cyclic gap list is a cyclic permutation of (1,m−1,2,m−1). Thus the squared minimum is 16sin²(π/(2n))sin²(3π/(2n)). There are exactly n attaining subsets at the named frequency1, translations of {0,1,m,m+2}; reflection is already included. For prime n, minimization over nonzero Fourier characters additionally allows dilations.

Proof: group the four points arbitrarily into two disjoint pairs. A pair with shorter circular separation d∈[1,m] has magnitude L_d=2cos(πd/n) and direction index j=2a+d modulo 2n in units π/n, starting from the endpoint a chosen so the shorter step is positive. Thus parity j≡d mod2. For the two pairs put h=|((j₁−j₂) mod2n)−n|, integer angular deviation from antipodal. Squared total magnitude is
```
(L_d−L_e)² + 4 L_d L_e sin²(hx).
```
If h=0, then d,e have opposite parity and differ. The smallest possible difference of distinct L_d occurs at d=1,e=2, since successive differences increase on this range; this difference is 4sin(3x)sin x=st. Equality forces that pair of lengths, with opposite centers; translate the adjacent pair to {0,1}. The other pair is forced to {m,m+2}.

If h>0 and both lengths ≥t, then total magnitude ≥2t sin x=st. Equality requires both lengths t (d=e=m−1) and h=1, so after translation the pairs have starts at 0 and ±m. The cyclic gaps are the required ones. If exactly one length is s and the other ≥t, the difference alone is at least t−s>st for n≥7: t=s(3−s²), and 2−s²−s(3−s²)=(s−2)(s²+s−1)>0 since s<φ−1. If both lengths are s (d=e=m), the center difference is even and h odd. The case h=1 means the pair starts differ by ±m mod n and hence share a vertex, impossible. Therefore h≥3 and total magnitude ≥2s sin3x=st. Equality at h=3 forces the starts to differ by ±(m−1), again giving the named cyclic gap pattern. Conversely {0,1,m,m+2} has pair lengths L₁,L₂ and antipodal centers. This proves the exact classification without floating comparison.

For every prime p≥11 the four-site minimum is less than the squared doublet minimum s², since t<1 (3π/(2p)<π/6). The four-mask construction is a translate of the subset sums of the two steps (p+1)/2 and (p+3)/2. Its determinant on augmentation is 1 in absolute value because both cyclotomic factors 1+ζ^step are units. For p=7 the four-site minimum is the already classified AP-complement value; p≥11 is exactly the first failure of the all-mask doublet bound (the sizes for p=3,5,7 are already covered in THM-590 and [S36](https://github.com/eliottcassidy2000/each-problem/commit/138dbe7538bc717a9a405e432f93574408e680a9)).

## 2. Higher-order products: the local gap can be smaller than every p^(-C)

For i≥1 set b_i=(2^(i+1)+(−1)^i)/3, i.e. 1,3,5,11,21,43,... . Each is the least positive odd integer larger than the sum of its predecessors (direct induction, or the recurrence of the partial sums). Choose the largest r with Σ_(i≤r)b_i<p. Then r=log₂p+O(1). With a_i=(p+b_i)/2, take O all subset sums of the a_i mod p. Doubling identifies these sums with ordinary subset sums of the b_i, which are all distinct by superincreasingness and lie in [0,p−1]. Thus |O|=2^r<p (p odd). This is an actual 0/1 mask, not a signed Prouhet polynomial or a coefficient multiplicity.

At frequency1 the sum is the product of 1+ζ^(a_i). Its squared magnitude is
```
Π_i [4 sin²(π b_i/(2p))]
 ≤ Π_i (π b_i/p)²
 ≤ exp(−(log p)²/log 2 + O(log p)).
```
For the last estimate b_i≤2^i, so 2Σ log b_i≤r(r+1)log 2 and combine with −2r log p+O(r). This yields a superpolynomial *upper bound on the infimum for all large primes*, not a claimed exact extremizer beyond four sites. Every factor 1+ζ^(a_i) is a unit by Φ_p(−1)=1 (a_i not 0 mod p). Therefore the product's convolution on the zero-sum integral lattice has determinant ±1, all Smith factors 1, despite its vanishingly small least squared singular value. This directly separates odd-cycle positive definiteness, real conditioning, and integral invertibility. At even/composite orders, frequency1 support distinctness still holds for odd n, but the prime unit argument on the entire augmentation must not be extrapolated.

The old [proper-root norm lemma THM-2278](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-2278-two-shallow-proper-root-spectrum-and-gap-ancestry-activation.md) supplies a different, much smaller general lower bound: nontrivial roots of prime order cannot vanish for a proper nonempty mask. There is no contradiction. Likewise the [one-bit holonomy decay](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/nemenyi-gilbreath-holonomy-one-bit-sharp-decay.md) uses the *maximum* Fourier sum, not the minimum. The present family is a constructive reason that non-bipartiteness alone cannot provide a prime-uniform polynomial minorant.

## 3. Replay
Exact integer classification test for every rooted 4-subset at each odd n from 7 through 101 (2,082,496 cases), plus 4,998 exact collision-free support tests at odd n=5,...,9999. Independently checked the trigonometric equality numerically, but the proof does not rely on floating values.
```js
let count=0;for(let n=7;n<=101;n+=2){let m=(n-1)/2;
let pair=(a,b)=>{let d=(b-a+n)%n;if(d>m){[a,b]=[b,a];d=n-d}return {d,j:(2*a+d)%(2*n)}};
for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
let u=pair(0,i),v=pair(j,k),h=Math.abs(((u.j-v.j+2*n)%(2*n))-n),eq=false;
if(h===0){if(u.d===v.d||(u.d-v.d)%2===0)throw Error("parity");eq=Math.min(u.d,v.d)===1&&Math.max(u.d,v.d)===2}
else if(u.d===m&&v.d===m){if(h<3)throw Error("overlap");eq=h===3}
else if(u.d!==m&&v.d!==m){eq=h===1&&u.d===m-1&&v.d===m-1}
let gaps=[i,j-i,k-j,n-k],truth=[0,1,2,3].some(t=>gaps[t]===1&&gaps[(t+1)%4]===m-1&&gaps[(t+2)%4]===2&&gaps[(t+3)%4]===m-1);
if(eq!==truth)throw Error("classification");count++}}console.log(count);
for(let n=5;n<10000;n+=2){let bs=[],sum=0;for(;;){let b=sum+1+(sum%2);if(sum+b>=n)break;bs.push(b);sum+=b}
let R=[0];for(let b of bs)R=R.concat(R.map(r=>(r+(n+b)/2)%n));if(new Set(R).size!==R.length||R.length>=n)throw Error("collision")}
```
Three archival roots: S37 least-eigenvalue certificate; S41's later numerical correction; THM-2278's proper-mask norm floor (all links above). Peer [Kaczynski's orthogonal clock refinement](https://github.com/eliottcassidy2000/each-problem/commit/36e0f740d576e9371b11fb024b58a2d62bf6604a) distinguishes inherited coarse orthogonality from new marks becoming nearly collinear; here the exact integer determinant stays fixed while the weakest real mode tends to zero. These are residue-mask constructions, not a reduction of physical LRC or Cassidy epsilon to a global proof.
