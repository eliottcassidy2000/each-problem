# S317 extension: the exact minimum mixed-power digit alphabet

Source [mixed power radix and capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/RADIX_AND_CAPACITY.md) proves coverage when D>=(q+1)(h−1). We sharpen the cutoff and prove it optimal, using the exact finite-level support instead of an inner interval.

**Theorem.** Let q>h>=2 be coprime. Put S_n(D)={sum_(i=0)^n d_i q^i h^(n−i): integers 0<=d_i<=D}. Then the union over n>=0 equals all nonnegative integers **if and only if D>=q(h−1)**.

## Exact support at each level: two semigroup tests suffice

Write w_i=q^i h^(n−i), M_n=<w_0,...,w_n> (unbounded nonnegative coefficients), T_n=D sum w_i. For every D>=q−1,
```
S_n(D) = {N: N in M_n and T_n−N in M_n}.
```

Proof. The relation h w_i=q w_(i−1) normalizes any integer N uniquely to N=r_0 h^n+sum_(i=1)^n r_i w_i, with 0<=r_i<h for i>=1 and r_0 any integer. Starting at i=n, determine r_i by residue modulo h (q^i is a unit), subtract and divide by h, then repeat. Membership in M_n is equivalent to r_0>=0, because the normalization of a nonnegative expression only carries nonnegative units downward. Conversely its canonical expression realizes it if r_0>=0.

For a bounded digit representation, the carry equations have form
```
d_i=r_i+h c_i−q c_(i+1)   (i>=1),   c_(n+1)=0,
d_0=r_0−q c_1,
```
with integer nonnegative carries c_i. Fix the canonical r_i for i>=1. Induct downwards: possible c_(i+1) form [0,C]. For fixed c_(i+1)=t, allowed c_i satisfy
```
max(0,ceil((qt−r_i)/h)) <= c_i <= floor((D+qt−r_i)/h).
```
These intervals are nonempty since D>=q−1>=h. Consecutive intervals touch or overlap since D>=q−1. Their union starts at zero and is an integer interval. Finally r_0 is allowed iff it lies in the union of [q c_1,q c_1+D], also a single integer interval beginning at zero. Thus within each residue mod h^n, the bounded-box support has no gaps in r_0. Its maximum is exactly the complement of the minimum nonnegative semigroup representative of T_n−N in its own residue class: that representative has d_0=0, all other digits <h<=D+1, so its complement is attainable. Both semigroup conditions are necessary, and this interval argument makes them sufficient.

## Sufficiency at the sharp cutoff

Let D=q(h−1). Define A_n=(h−1)sum_(i=1)^n w_i. This is the largest canonical representative with r_0=0. Thus every integer >A_n−h^n lies in M_n. Also M_(n+1) is a subsemigroup of M_n since its generators are h*w_i or q*w_n.

Crucially **T_n=A_(n+1)** exactly at this D. Choose the least n with N<=T_n. If n=0 the claim is immediate. Otherwise N>T_(n−1)=A_n, hence N is in M_n. If T_n−N is also in M_n, the exact support lemma gives N in S_n.

If T_n−N is NOT in M_n, then it is not in M_(n+1) either. Normalize N at level n+1. Because A_(n+1) consists of every high digit h−1, subtracting the canonical representation from A_(n+1) complements each high digit and negates r_0. Thus T_n−N not in M_(n+1) implies r_0>0 for N, i.e. N in M_(n+1). And T_(n+1)−N >= T_(n+1)−A_(n+1) >= A_(n+1), since q>=3 and T_(n+1)>=q A_(n+1). The second semigroup test is also satisfied. Therefore N in S_(n+1). Larger D only increases every support.

This gives a constructive two-depth decoder: find the first enclosing maximum T_n, test the two canonical semigroup representatives, and use the carry intervals to backtrack either level n or n+1. Unlike a mere residue decoder, it fills every integer, with two-depth overlap enforced exactly by the complementary Apéry representatives.

## Necessity: a single explicit gap at every smaller alphabet

Set D_0=q(h−1)−1, F=hq−h−q, and
```
N=(h−1)q²+hF.
```
F is outside <h,q>: reducing modulo h forces its q-coefficient to be h−1 or larger, whose contribution already exceeds F. We show N never occurs at D_0, hence never at any smaller D.

Depth 0: N>D_0. Depth 1: the deficit from maximum is T_1−N=h(h−1)−q. If negative it is impossible; otherwise mod h it is −q, so its q-coefficient must be at least h−1. But the deficit is <(h−1)q. By complement it cannot occur.

Depth 2: N mod h is −q², so the top digit d_2 is h−1 mod h. If d_2>=2h−1 then N<d_2 q², since F<q². At d_2=h−1, subtract and divide by h; the remaining required value is F, not in <h,q>. So depth 2 is impossible.

Depth >=4: N is nonzero mod h and N<2q³<q⁴. The residue forces a nonzero top digit, already too large. Depth 3: if d_3>=2, again N<2q³. If d_3=1 then q³≡−q² mod h implies q≡−1 mod h, hence q>=2h−1. In that case (h−1)<= (q−1)/2 and hF<hq(h−1), giving N<q³ by substitution. So d_3=1 is also impossible. All depths ruled out.

At h=2,q=3 this gives D_min=3, gap N=11 at D=2. The finite first-hole census which led to the theorem, through N=20,000:
[
  {
    "h": 2,
    "q": 3,
    "minimum": [
      3,
      -1
    ],
    "previous": [
      2,
      11
    ]
  },
  {
    "h": 2,
    "q": 5,
    "minimum": [
      5,
      -1
    ],
    "previous": [
      4,
      27
    ]
  },
  {
    "h": 2,
    "q": 7,
    "minimum": [
      7,
      -1
    ],
    "previous": [
      6,
      51
    ]
  },
  {
    "h": 3,
    "q": 4,
    "minimum": [
      8,
      -1
    ],
    "previous": [
      7,
      47
    ]
  },
  {
    "h": 3,
    "q": 5,
    "minimum": [
      10,
      -1
    ],
    "previous": [
      9,
      71
    ]
  },
  {
    "h": 3,
    "q": 7,
    "minimum": [
      14,
      -1
    ],
    "previous": [
      13,
      122
    ]
  },
  {
    "h": 3,
    "q": 8,
    "minimum": [
      16,
      -1
    ],
    "previous": [
      15,
      158
    ]
  },
  {
    "h": 4,
    "q": 5,
    "minimum": [
      15,
      -1
    ],
    "previous": [
      14,
      119
    ]
  },
  {
    "h": 4,
    "q": 7,
    "minimum": [
      21,
      -1
    ],
    "previous": [
      20,
      215
    ]
  },
  {
    "h": 4,
    "q": 9,
    "minimum": [
      27,
      -1
    ],
    "previous": [
      26,
      319
    ]
  },
  {
    "h": 5,
    "q": 6,
    "minimum": [
      24,
      -1
    ],
    "previous": [
      23,
      239
    ]
  },
  {
    "h": 5,
    "q": 7,
    "minimum": [
      28,
      -1
    ],
    "previous": [
      27,
      311
    ]
  },
  {
    "h": 5,
    "q": 8,
    "minimum": [
      32,
      -1
    ],
    "previous": [
      31,
      391
    ]
  },
  {
    "h": 5,
    "q": 9,
    "minimum": [
      36,
      -1
    ],
    "previous": [
      35,
      479
    ]
  },
  {
    "h": 6,
    "q": 7,
    "minimum": [
      35,
      -1
    ],
    "previous": [
      34,
      419
    ]
  },
  {
    "h": 6,
    "q": 11,
    "minimum": [
      55,
      -1
    ],
    "previous": [
      54,
      899
    ]
  }
]
The general proof does not depend on that census.

## Arithmetic versus physical tournament support

This solves exactly the arithmetic interval-gluing digit question of S317. The physical one-sided tournament capacity obstruction in that source remains valid; the ternary physical bank of [S313](https://github.com/eliottcassidy2000/each-problem/commit/a0f2022f0340ebf068a3645bb8a933b4f18bc4eb) occupies one full normalized residue alphabet but does not attain this absolute digit coverage with actual H output. Next step is to realize the exact bounded carries and complementary semigroup support through physical changing anchors or interactions.

Fresh roots: [S90eb split/ramified/inert lens](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1), [S7 genuine-wide floor obstruction](https://github.com/eliottcassidy2000/math/commit/350ff7176f2540a3e32a96ab0b017f36296c16cf), [S30 periodic fragmentation](https://github.com/eliottcassidy2000/math/commit/ae395c61729b3ca0a7f343af734a82ecf8c588d0). The constructive fragmentation seam is now a carry interval with exact complement bounds rather than a scalar estimate. Euler's [six-step scalar return but moving homological degree](https://github.com/eliottcassidy2000/each-problem/commit/1f53528f0eafdb065cad3f721e3fd0839b9abfcb) likewise separates residue and full state; the canonical low coefficient here must be carried with the residue.
