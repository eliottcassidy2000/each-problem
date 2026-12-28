# S109: higher-discriminant-valuation Pisano tournament bank

Chronological transfer 477. Extend [S109 simple ramification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session109_pisano_symmetry_20261030/tournaments/results.md) to all positive d=v_p(a²+4), including nonmaximal or split quadratic orders. No assertion about Wall–Sun–Sun primes or unrestricted A000568.

Let p be odd, d≥1, O=Z_p[mu], mu²−a mu−1=0, δ=2mu−a, D=a²+4, g=mu⁴. Then p≡1 mod4, p≥5. Define e=min(d,k). The number of g-invariant labelled Cayley tournaments on O/p^k is 2^{B_k}, where

B_k=[p^{k−1}(p+1+e(p−1))−p^{e−1}−1]/2.

At k≥2, the reduction of antipodal orbit pairs has exactly two possible child counts: p, or 2p−1. There are exactly (p^{min(k−1,d−1)}−1)/2 exceptional parents with 2p−1 children. The kernel still supplies p−1 new pairs, so

B_k=p B_{k−1}+(p−1)(1+p^{min(k−1,d−1)})/2, B₁=p−1.

Each fixed lower connection set has exactly 2^{p−1} coherent lifts, regardless of d, so the fully coherent tower has 2^{k(p−1)} choices.

## Proof

The basis 1,δ is integral since p is odd, with δ²=D. Unlike d=1, do not assume this ring is a DVR. It is a free rank-two local Z_p algebra: its reduction mod p is F_p[δ]/δ², with unique maximal ideal (p,δ). The identity g−1=a mu² δ holds, and a mu² is a unit.

For every positive integer j with v=v_p(j), g^j−1=p^v δ times a unit of O. For prime-to-p exponent j divide the binomial by g−1: modulo (p,δ) the quotient is j. For raising 1+w to p, with w=p^v δ times a unit, divide by p w. Intermediate binomial terms lie in (p,δ) because binom(p,i)/p is integral; the last term w^{p−1}/p is integral and divisible by p, since δ^{p−1}=D^{(p−1)/2}, d≥1 and p≥5. The resulting quotient is 1 modulo the maximal ideal. Induct on v.

For x=A+Bδ, write w=min(v_p(A),d+v_p(B)), setting v_p(0)=∞. Multiplication by δ gives B D+Aδ. Thus the orbit length mod p^k is p^{max(0,k−w)}, and g has order p^k (take x=1). The fixed count for v_p(j)=v<k is p^{v+min(k,v+d)}, including zero. Burnside gives the nonzero orbit count
2B_k=p^k−1+(p−1)/p Σ_{v=0}^{k−1} p^{min(k,v+d)}.
All orbit lengths odd; negation pairs nonzero orbits freely. Split the sum at k−d (or use e=min(d,k)) to obtain the closed formula.

For a nonzero parent with orbit length >1, its w<k−1 is retained by all lifts, and length multiplies by p; hence p child orbits. For fixed nonzero parent A=0 mod p^{k−1}, d+v_p(B)≥k−1. If d+v_p(B)=k−1, every lift has length p, hence p children. Otherwise, d+v_p(B)≥k and the p lifts with A=0 mod p^k are fixed; the remaining p²−p points form p−1 orbits of length p. Thus 2p−1 children. The exceptional B-values are precisely the p^{min(k−1,d−1)}−1 nonzero solutions to DB=0 mod p^k among residues mod p^{k−1}. Negation pairs the exceptional parents. On the reduction kernel the action is the original k=1 action, yielding p−1 pairs. The stated recurrence follows. Coherent lift choices on every parent are forced while the kernel bits remain arbitrary. This is also precisely the lexicographic product construction in the source.

## Exact finite replay

The following table was computed by direct cycle enumeration on every nonzero vector modulo p^k, in the original basis 1,mu: multiplication by g has coordinates g₀=a²+1, g₁=a(a²+2), and maps (x,y)→(g₀x+g₁y, g₁x+(g₀+a g₁)y) modulo p^k. Every row matches the closed formula.

[
  {
    "a": 1,
    "p": 5,
    "d": 1,
    "k": 1,
    "actual": 4,
    "pred": 4
  },
  {
    "a": 1,
    "p": 5,
    "d": 1,
    "k": 2,
    "actual": 24,
    "pred": 24
  },
  {
    "a": 1,
    "p": 5,
    "d": 1,
    "k": 3,
    "actual": 124,
    "pred": 124
  },
  {
    "a": 14,
    "p": 5,
    "d": 2,
    "k": 1,
    "actual": 4,
    "pred": 4
  },
  {
    "a": 14,
    "p": 5,
    "d": 2,
    "k": 2,
    "actual": 32,
    "pred": 32
  },
  {
    "a": 14,
    "p": 5,
    "d": 2,
    "k": 3,
    "actual": 172,
    "pred": 172
  },
  {
    "a": 11,
    "p": 5,
    "d": 3,
    "k": 1,
    "actual": 4,
    "pred": 4
  },
  {
    "a": 11,
    "p": 5,
    "d": 3,
    "k": 2,
    "actual": 32,
    "pred": 32
  },
  {
    "a": 11,
    "p": 5,
    "d": 3,
    "k": 3,
    "actual": 212,
    "pred": 212
  },
  {
    "a": 3,
    "p": 13,
    "d": 1,
    "k": 1,
    "actual": 12,
    "pred": 12
  },
  {
    "a": 3,
    "p": 13,
    "d": 1,
    "k": 2,
    "actual": 168,
    "pred": 168
  },
  {
    "a": 81,
    "p": 13,
    "d": 1,
    "k": 1,
    "actual": 12,
    "pred": 12
  },
  {
    "a": 81,
    "p": 13,
    "d": 1,
    "k": 2,
    "actual": 168,
    "pred": 168
  }
]

## Crosswalk
- [Source trace clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session109_pisano_symmetry_20261030/clocks/PROOFS.md): an observer loses a ramification coordinate; here the exceptional parent has extra fixed children.
- [Source affine Smith](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session109_pisano_symmetry_20261030/affine/README.md): δ has literal two-factor Smith structure, retained beyond a determinant.
- [Historical lift correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session109_pisano_symmetry_20261030/history/PISANO_LIFT_CORRECTION.md): the return-depth assumption is essential.
- [Peer’s weighted doublet Gram](https://github.com/eliottcassidy2000/each-problem/commit/37e1c77c3985bc558f5e4e641eb53481decfc9e2) likewise retains both actual primary Smith factors. This bank is labelled, not an isomorphism-class count or Hamilton realization theorem.
