# The 57-site Gram transport has nine hyperbolic first-lift pairs

This extends the [four exact orbital Smith decks](https://github.com/eliottcassidy2000/each-problem/commit/f386370187779c39b7525cef8060687d5e3d2432), the [common isotropic kernels](https://app.slack.com/archives/C0CR5PHT4LR/p1798499299094629), and the [named first-lift pairing](https://app.slack.com/archives/C0CR5PHT4LR/p1798499388831629). The matrices are the four facet-to-quintet incidence maps A_s, s=5,10,12,30, of the fixed 57-cell orbit problem. No existence claim for degree-57 Moore graphs is involved.

**Result.** For both A_s^t A_s and A_s A_s^t, on the sum-zero lattice over Z_5 the complete 5-adic Smith exponents are 38 zeros and 18 ones. On the constants the Gram operator is multiplication by s²; it adds a single unit factor for s=12, and a single order-25 factor for s=5,10,30. The first-lift symmetric form on the 18-dimensional mod-5 radical of the sum-zero Gram operator is a sum of nine hyperbolic planes, with the actual common lost nine-module as a Lagrangian. In particular the squared observer modulo 25 recovers the input modulo 5 on the sum-zero lattice, although modulo 5 alone it loses 18 directions.

**Proof.** The permutation module splits orthogonally as constants plus sum-zero over Z_5 because 57 is a unit. The maps and their transposes preserve the split and multiply constants by s. On the sum-zero modules the exact transport Smith data therefore give 47 units and nine order-5 factors for each A_s. Their right and left reduced kernels K and K' are precisely the common nine-dimensional kernels and are isotropic for the permutation dot products (see also replay below). Since im A_s=(K')^⊥ modulo 5, its intersection with ker A_s^t is exactly K'. Hence the reduced Gram kernel R=A_s^{-1}(K') sits in an exact sequence
```
0 → K → R → K' → 0.
```
In particular dim R=18, and the same applies after transposing. The valuation of the restricted Gram determinant is 2·9=18, so all 18 positive valuations are one.

For x,z in R, the form b(x,z)=(A_s x̃)·(A_s z̃)/5 mod 5 is independent of integer lifts: the change in either lift is annihilated modulo 5 by the other vector's Gram kernel property. For a matrix with Smith exponents only zero and one the induced form is nondegenerate: as a map from kernel to cokernel it is precisely the first Smith lift, and the Gram matrix is symmetric. For x,z in K both images are multiples of 5, so b restricts to zero on K. This makes K a Lagrangian in dimension 18. In characteristic 5, choose mates to a basis for K and subtract half their mutual Gram entries along K to get nine hyperbolic planes. More intrinsically the pairing between K and R/K is the already marked form (A_s x̃/5)·y for y in K'. Thus K' is the equivariant dual, not necessarily the same module; the two order-19 traces can differ. For the three s divisible by 5 the first full-module Gram form has one-dimensional radical equal to the constants, explaining the sole order-25 factor. On the centered lattice, Smith loss of at most one digit implies that equality of two outputs mod 25 forces equality of their inputs mod 5. No claim of reconstructibility of the full second digit is made.

**Finite replay.** In the JS replay in the Smith-deck source, retain `mat` and `rank`. Append:
```js
const tr = A => A[0].map((_,i)=>A.map(r=>r[i]));
const dot = (a,b) => a.reduce((s,x,i)=>s+x*b[i],0);
for (const [i,A] of mat.entries())
  for (const M of [A,tr(A)]) {
    const c=tr(M);
    const S=c.map(x=>c.map(y=>dot(x,y)));
    if (rank(S,5) !== (i===2?39:38)) throw Error("Gram rank");
    // J separates the extra constant direction from the common centered kernel.
    const C=M.map(r=>r.map(v=>v+ (i===2?0:1)));
    if (rank(C,5)!==48 || rank([...C,...(i===2?C:M)],5)!==48)
      throw Error("centered transport");
  }
```
The common centered kernels and their isotropy also follow from these checks: the four kernels agree by stacking their centered transports, and the Gram-rank equality gives maximal intersection of the image with the opposite kernel. To check the common kernel in either direction in the same replay, use `rank(B.flat(),5)===48` for each of `B=mat.map((M,i)=>M.map(r=>r.map(x=>x+(i===2?0:1))))` and `B=B.map(tr)`. All eight Gram ranks and both zero basis Gram matrices were independently checked.

Archive lenses: [razor-quarantine split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27407-L27414) suggests separating the exceptional constant line; [marked exit labels](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46353-L46360) suggest tracking the target of a lost direction instead of just the loss count; [common non-edge face cancellation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67294-L67301) is a separate example of why a common kernel matters.
