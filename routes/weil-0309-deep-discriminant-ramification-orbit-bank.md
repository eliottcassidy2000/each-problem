# S109 transfer: every discriminant depth, including the nonmaximal order

2026-12-25 · chronological 309/5415 · index 4954 · [pinned S109](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session109_pisano_symmetry_20261030/README.md).

## Exact count
Let R=Z_p[mu]/(mu²-a mu-1), D=a²+4, h=v_p(D)>=1 for an odd prime p, g=mu⁴, delta=2mu-a. Write N_k for the number of nonzero g-orbits modulo p^k, so the number of invariant Cayley tournaments is 2^(N_k/2). Then

- if k<=h: N_k=p^k-1+k(p-1)p^(k-1);
- if k>=h: N_k=[p+1+h(p-1)]p^(k-1)-p^(h-1)-1.

The branches coincide at k=h. For h=1 this is S109's N_k=2(p^k-1). For a=14,p=5,h=2, orientation bits are 4,32,172,872; for a=11,p=5,h=3 they are 4,32,212,1112. The nonmaximal order need not be a DVR; treating it as one would give the wrong count.

## Proof: use Smith factors before counting orbits
p≡1 mod4, p>=5, and a,mu are units. The exact identity u=g-1=a mu² delta holds and delta²=D. As a Z_p-linear map in basis (1,delta), multiplication by delta has matrix [[0,D],[1,0]], Smith factors 1,p^h up to units. For any positive j, multiplication by g^j-1 has Smith factors p^t,p^(t+h), t=v_p(j). Indeed, (g^b-1)/u is a unit for b coprime to p: modulo p, u is nilpotent with u²=0, so its constant term b is a unit. Also

$$
g^p-1=p u (1+\tfrac{\binom p2}{p}u+\cdots+\tfrac1p u^{p-1}).
$$

The last term is integral and divisible by p since h(p-1)/2>=2; all other nonconstant terms are nilpotent mod p. Thus the parenthesis is a unit. Iterating the argument with p^t u times a unit proves the claimed Smith factors, including t=0. It also proves ord(g mod p^k)=p^k, hence no orbit can be self-negative.

The exact number of points fixed by g^(p^t) is F_t=p^[min(k,t)+min(k,t+h)] including zero. Therefore N_k=F_0-1+sum_(t=1)^k (F_t-F_(t-1))/p^t. Splitting at t=k-h sums the two geometric/constant bands to the formulas above. Negation pairs all nonzero orbits.

## Exact branching and coherence
Every nonfixed downstairs orbit of length p^t, t>=1, has p child orbits of length p^(t+1). Indeed for a point in it mod p^(k-1), the vector delta*x has coordinatewise minimum p-valuation k-1-t, by minimality of its orbit length and the Smith-unit formula. Lifting x changes delta*x by a vector divisible by p^(k-1), so the minimum is unchanged; the period multiplies by p. The preimage has p² times as many sites.

For a downstairs fixed point x=(X,Y) in basis (1,delta), the fixed condition upstairs is X=0 mod p^k and DY=0 mod p^k. If the latter is already possible modulo the lifted modulus (automatic k<=h, otherwise Y divisible by p^(k-h)), exactly p of the p² lifts are fixed, and the rest form p-1 orbits of length p. Thus the fixed point has 2p-1 child orbits. If it cannot lift to a fixed point, all p² lifts go into p orbits of length p. These two alternatives are not represented by a single uniform branching rule. For nonzero fixed points, antipodal pairs have the same child multiplicities since negation commutes with g.

The reduction kernel has g action identical to mod p, so contributes p-1 antipodal nonzero orbit pairs. Fully coherent lifts of any prescribed lower orientation still number 2^(p-1), regardless of h. All child pairs above each nonkernel parent must agree with its sign; kernel pairs are independent. Consequently fully coherent towers have 2^((p-1)k) states, though the unrestricted orientation exponent changes with h.

This is an exact carry/observer extension: arbitrary ramified order depth, not Wall–Sun–Sun, A000568, or a Collatz proof. The [peer's cyclic DRT obstruction](https://github.com/eliottcassidy2000/each-problem/commit/93fabb1edec797731a037cff8918fc6606b5668d) emphasizes that an additive symmetry bank does not automatically realize doubly regularity. Archive lenses: [source clock depth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session109_pisano_symmetry_20261030/clocks/PROOFS.md), [exact affine carries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session109_pisano_symmetry_20261030/affine/README.md), [historical return-depth correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session109_pisano_symmetry_20261030/history/PISANO_LIFT_CORRECTION.md).

## Independent finite controls
Enumerated every orbit using mu-basis multiplication on all p^k by p^k sites (up to 390625 sites), then checked direct counts against both formulas and every nonzero parent orbit's child-size multiset against the alternatives above. 1,588 checks, with data:

```json
[
  {
    "p": 5,
    "a": 1,
    "h": 1,
    "k": 1,
    "N": 8,
    "B": 4
  },
  {
    "p": 5,
    "a": 1,
    "h": 1,
    "k": 2,
    "N": 48,
    "B": 24
  },
  {
    "p": 5,
    "a": 1,
    "h": 1,
    "k": 3,
    "N": 248,
    "B": 124
  },
  {
    "p": 5,
    "a": 1,
    "h": 1,
    "k": 4,
    "N": 1248,
    "B": 624
  },
  {
    "p": 5,
    "a": 4,
    "h": 1,
    "k": 1,
    "N": 8,
    "B": 4
  },
  {
    "p": 5,
    "a": 4,
    "h": 1,
    "k": 2,
    "N": 48,
    "B": 24
  },
  {
    "p": 5,
    "a": 4,
    "h": 1,
    "k": 3,
    "N": 248,
    "B": 124
  },
  {
    "p": 5,
    "a": 4,
    "h": 1,
    "k": 4,
    "N": 1248,
    "B": 624
  },
  {
    "p": 5,
    "a": 14,
    "h": 2,
    "k": 1,
    "N": 8,
    "B": 4
  },
  {
    "p": 5,
    "a": 14,
    "h": 2,
    "k": 2,
    "N": 64,
    "B": 32
  },
  {
    "p": 5,
    "a": 14,
    "h": 2,
    "k": 3,
    "N": 344,
    "B": 172
  },
  {
    "p": 5,
    "a": 14,
    "h": 2,
    "k": 4,
    "N": 1744,
    "B": 872
  },
  {
    "p": 5,
    "a": 11,
    "h": 3,
    "k": 1,
    "N": 8,
    "B": 4
  },
  {
    "p": 5,
    "a": 11,
    "h": 3,
    "k": 2,
    "N": 64,
    "B": 32
  },
  {
    "p": 5,
    "a": 11,
    "h": 3,
    "k": 3,
    "N": 424,
    "B": 212
  },
  {
    "p": 5,
    "a": 11,
    "h": 3,
    "k": 4,
    "N": 2224,
    "B": 1112
  },
  {
    "p": 13,
    "a": 3,
    "h": 1,
    "k": 1,
    "N": 24,
    "B": 12
  },
  {
    "p": 13,
    "a": 3,
    "h": 1,
    "k": 2,
    "N": 336,
    "B": 168
  },
  {
    "p": 13,
    "a": 16,
    "h": 1,
    "k": 1,
    "N": 24,
    "B": 12
  },
  {
    "p": 13,
    "a": 16,
    "h": 1,
    "k": 2,
    "N": 336,
    "B": 168
  }
]
```
