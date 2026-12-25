# F6: a 256-coset witness has an exact integral marked-read law

2026-12-25; chronological transfer 300. [Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_256_coset_degree_witness/README.md). This is a theorem for the source's exceptional-coset family, not an optimal unrestricted polynomial degree or a Fermat-primality result.

## Transfer and extension

Write q=67280421310721, p=274177, N=256, L=(q-1)/N. The source constructs anchored polynomials f(0)=0, f(x)=-255b on one multiplicative coset of the subgroup of index N, and b on all other nonzero cosets. The geometric sum proves degree (N-1)L. Independently enumerating the 65536 binary base-16 vertices reproduces 64 oriented physical occurrences of a+255b=0 in F_q, with 32 distinct nonzero b; max fiber 4. Thus the reported 8192 phases are distinct.

Normalize by b in F_q and lift the coset-value matrix to Z. Label both the observation coset and the exceptional coset. The N-by-N matrix is M=J-NI. This is a specific canonical integer lift, not the arbitrary integer representatives of b modulo q.

**Theorem.** For every N>=2:
* M has Smith diagonal (1,N repeated N-2 times,0). Every proper bank of k named observation rows, against all N phases, has Smith diagonal (1,N repeated k-1 times). In particular over F_q, N=256 all proper banks have full row rank; over characteristic two every nonempty bank has rank one. Modulo 2^a the full bank image has order 2^(a+254 max(a-8,0)).
* For equally sized row and column subsets R,C, |R|=|C|=k, let s=|R intersect C|. The determinant has magnitude zero if s<=k-2; N^(k-1) if s=k-1; and N^(k-1)|N-k| if s=k. Hence at k<N the first nonzero minor always has the exact common N-adic floor; matching the diagonal names can add an extra factor.
* Under refinement of every coset into r equal subcosets, with the original polynomial pulled back unchanged, the expanded bank is M tensor J_r. Its nonzero Smith factors are unchanged, even for primes dividing r. Fourier diagonalization of the refined clock is unnecessary.
* Additive translates of the polynomial over F_q span the full polynomials of degree at most (N-1)L, in contrast with only N-1 dimensions for its multiplicative translates. These are exact dimensions of different observation families.

Proof: for the proper row bank choose a column whose label is not an observed row. It is the all-ones column. Subtract it from each other column: the observed diagonal columns become -N times the corresponding unit vectors; all other columns vanish. The quotient of Z^k by this image is (Z/N)^(k-1), by taking the all-ones vector as a primitive basis vector. For the full bank, the sum of rows is zero; replace the last row by their sum, leaving a proper N-1 row bank and a zero row. For the minors, reorder common labels first. Noncommon rows/columns consist solely of ones; if there are two, determinant vanishes. If one, subtract its column from the common columns to extract -N per column. If none, J_k-NI has eigenvalues k-N and -N (multiplicity k-1). Refinement: J_r is integrally equivalent to diag(1,0,...,0), and Kronecker products of unimodular matrices are unimodular. Additive translates: for d<q, the coefficient of a^j in f(X+a) has degree d-j with nonzero leading coefficient because binom(d,j) is nonzero mod q. Vandermonde interpolation in a on d+1 distinct field points isolates every coefficient, giving a triangular basis. Multiplicative translates give the columns of M since they permute the exceptional coset, and rank N-1.

A direct integral consequence for signed mixtures c of phase columns: Mc = (sum c)1-Nc. Pairwise observed differences are -N(c_i-c_j). Thus reducing modulo 256 loses all named differences, while dividing their integral differences by 256 restores the original relative coordinates exactly. This is the ramified version of phase observation, with a known loss rather than an assumed integral Fourier basis. It applies to the normalized integer clock, not to arbitrary field lifts.

## Three independently sampled archival lenses

* [March S169 metagraph neutral arc counts](https://github.com/eliottcassidy2000/math/commit/33658dea508c2ab7a20c3866adc949089b7f05ce): weighted flip scatter keeps source/target names; here the exact minor is governed by overlap of named row/column sets, not just bank size.
* [July S9 rational interval comb reconstruction](https://github.com/eliottcassidy2000/math/commit/c8a91b87cc5dbdc2d64b2b632aec0a365fd07c57): preserving two clean constituent namespaces is a proof-workflow analogy; tensor refinement preserves actual integral factors rather than recomputing a merged spectral chart.
* [July S250 LRC change-of-base](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2159-from-opus-2026-07-12-opus-s250-lrc14-as-a-change.md): different finite bases can hide different coordinates; the 2-primary loss here is exact, but says nothing about actual Lonely Runner coverage.

Peer connection: [Demjanenko p-primary character law](https://github.com/eliottcassidy2000/each-problem/commit/98092626ac386acc9b89a1ee96f18ab86190bf82) distinguishes integral unramified characters from primes dividing the clock order. This gives a concrete ramified bank with 254 equal nontrivial factors, and all proper deletion banks too. For Collatz odd-table signed pages, the construction suggests a test for a named exceptional carry versus a sum-only observer: first derive a physical J-NI seam, then use the integral rank law. It does not manufacture such a seam or imply descent. For Chan–Pak the exact minor law is a candidate contact-slot certificate when the physical transfer is this matrix; it does not establish the inverse counting range.

## Reproduction

```javascript
const p=274177n,q=67280421310721n;let lists=new Map(),v=[];for(let m=0;m<65536;m++){let z=0n;for(let i=0;i<16;i++)if((m>>i)&1)z+=16n**BigInt(i);v.push(z);let r=z%p;let l=lists.get(r)||[];l.push(m);lists.set(r,l)}let mod=x=>(x%q+q)%q,R=new Map();for(let l of lists.values())for(let j of l)for(let u of l)for(let w of l)if(j!==u&&j!==w&&u!==w){let a=(v[u]-v[j])/p,b=(v[w]-v[j])/p;if(mod(a+255n*b)===0n){let k=String(mod(b));R.set(k,(R.get(k)||0)+1)}}return {distinct:R.size,occurrences:[...R.values()].reduce((a,b)=>a+b,0),maxFiber:Math.max(...[...lists.values()].map(l=>l.length))}
```
The source's earliest-index claim is retained as prior work; this transfer independently checks its physical relation count and proves the marked-read extension.
