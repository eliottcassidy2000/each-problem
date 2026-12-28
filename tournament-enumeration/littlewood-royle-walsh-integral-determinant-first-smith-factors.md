# Integral Royle–Walsh class transform: determinant and first Smith factors

The corpus connects Royle's orientation-even graph correspondence to signed Walsh orbit sums on tournaments. This strengthens the rational change of basis to its integral index and isolates the first nonconstant dyadic layer uniformly.

On n labels put m=binom(n,2), t the number of ordinary tournament isomorphism classes, T_i representatives. Let G_j range over orientation-even graph classes (every automorphism induces sign +1 on the orientation monomial). Write w_i=n!/|Aut(T_i)|, o_j=n!/|Aut(G_j)|. By the invariant Walsh basis correspondence both lists have length t. Take F_j the signed orbit sum (each labeled graph in its support occurs once with coefficient ±1). Let M_ij=F_j(T_i), an integer square matrix.

## Exact integral index

The full signed Walsh transform has H H^T=2^m I and intertwines relabeling on tournament-function coordinates with the signed permutation action on graph coordinates. On integral invariant lattices, class indicators form a Z-basis of the first and signed orbit sums of orientation-even graphs a Z-basis of the second: on a signed orbit coefficients are one free integer or forced zero by an odd stabilizer. Thus H and its inverse after inverting 2 restrict to mutually inverse maps over Z[1/2]. Every Smith factor of M is a power of two.

Weighted Walsh orthogonality gives M^T diag(w_i) M = 2^m diag(o_j). Taking determinants, using the odd order of every tournament automorphism group, yields

    |det M| = 2^[(mt − Σ_j v₂(|Aut(G_j)|))/2].

Odd parts must cancel since the index is pure dyadic. This gives the exact product identity

    ∏_i |Aut(T_i)| = ∏_j oddpart(|Aut(G_j)|).

It identifies the full odd arithmetic of the stabilizer products, not only equinumerosity.

## Uniform first elementary divisors for n≥3: 1,4, then ≥8

Write a reference bit x_e∈F₂ so s_e=1−2x_e. Every signed orbit sum is an integer multilinear polynomial whose degree-k terms are divisible by 2^k. Modulo four it is constant plus linear terms divisible by two. Relabeling invariance forces the linear coefficients divided by two to agree modulo two (the linear parts of relabelings transitively permute edge variables); an adjacent vertex transposition complements precisely its own edge bit. Invariance under that transposition forces the common coefficient zero. Hence every F_j is constant mod4. Subtract the first row of M from all others, then subtract integer multiples of the empty-graph (constant one) column to clear the remaining first-row entries. The resulting matrix is 1 plus a block divisible by four.

Divide that block by four and reduce mod2. Its column functions relative to the reference board are invariant quadratic polynomials over F₂: all coefficients of positive-degree terms were divisible by four (Boolean Möbius inversion of a constant-mod4 evaluation function), and original terms of degree≥3 were multiples of eight. We classify the nonconstant invariant quadratic functions.

The coefficients of degree-two terms must be constant on the two orbits of unordered pairs of edges, adjacent A and disjoint B. Under an adjacent vertex transposition τ, the common edge e is complemented and the other variables permute. Any disjoint edge is fixed by τ, and receives additional linear coefficient B, so B=0 (for n=3 no such term exists). Let c_f be the linear coefficient of edge f. Invariance of the constant term forces c_e=0 for every consecutive edge e. For each f sharing just one endpoint with e, invariance gives c_f+c_(τ f)=A. Moving an endpoint through adjacent positions yields c_ij=(j−i−1)A modulo two. Thus the nonconstant invariant quadratic function space has dimension at most one.

The orientation-even wedge graph has signed orbit sum equal up to an overall sign to Σ_i Σ_(j<k,j,k≠i) S_ij S_ik, where S is the skew sign adjacency. In a transitive board flipping a span-two edge changes that sum by ±4: squared centered score mass changes by −8 (the wedge sum is half its nonconstant part). Hence the divided block has rank exactly one mod2. There is exactly one Smith factor 1, exactly one factor 4, no factor 2, and every remaining factor is at least 8. This is an integral information hierarchy not supplied by the Walsh degree labels alone.

## Inverse transform and an audited open top-bit question

Define N_ji=Σ_(T in class i) χ_(G_j)(T) using consistent signs. Orbit double-counting gives N=diag(o_j)^(-1) M^T diag(w_i)=2^m M^(-1), an integral matrix. All N entries are even for n≥2 because tournament orbit sizes are even. Thus the largest Smith exponent of M is ≤m−1. The empty graph row of N is w_i, of valuation v₂(n!) in every column, giving the lower bound m−v₂(n!) for the largest exponent.

The small-order checks suggest equality at that endpoint: every M_ij is divisible by the 2-part of o_j. It holds in all explicit banks through n7, including 200,640 even-orbit-column evaluations at n7, but no all-order proof is claimed. If true the inverse matrix entries are divisible by the full 2-part of n!, and the empty row proves sharpness.

## Exact small-order replay

Enumerate relabelings of each graph mask with signs, discard orbits with an opposite-sign duplicate, and evaluate each signed support sum on all tournament representatives. Smith exponents are computed over Z/2^(m+1) by eliminating odd pivots, dividing all entries of the remaining even block by two and repeating. Exact determinant identity certifies the sum of exponent counts.

```json
[
  {
    "n": 2,
    "m": 1,
    "t": 1,
    "smithExponents": {
      "0": 1
    },
    "detExponent": 0,
    "graphAut2Total": 1
  },
  {
    "n": 3,
    "m": 3,
    "t": 2,
    "smithExponents": {
      "0": 1,
      "2": 1
    },
    "detExponent": 2,
    "graphAut2Total": 2
  },
  {
    "n": 4,
    "m": 6,
    "t": 4,
    "smithExponents": {
      "0": 1,
      "2": 1,
      "3": 2
    },
    "detExponent": 8,
    "graphAut2Total": 8
  },
  {
    "n": 5,
    "m": 10,
    "t": 12,
    "smithExponents": {
      "0": 1,
      "2": 1,
      "3": 2,
      "4": 3,
      "5": 2,
      "6": 2,
      "7": 1
    },
    "detExponent": 49,
    "graphAut2Total": 22
  },
  {
    "n": 6,
    "m": 15,
    "t": 56,
    "smithExponents": {
      "0": 1,
      "2": 1,
      "3": 2,
      "4": 4,
      "5": 7,
      "6": 9,
      "7": 10,
      "8": 10,
      "9": 7,
      "10": 3,
      "11": 2
    },
    "detExponent": 378,
    "graphAut2Total": 84
  }
]
```

The n7 top-bit divisibility check:
```json
{"even":456,"checks":200640,"fail":null}
```

Three roots: [tournaments and even graphs](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/tournaments-and-even-graphs.md), [signed cycle index](https://github.com/eliottcassidy2000/math/commit/3b2b78491d5dc847bfe54edf8c688168da717c1b), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The peer's [dyadic Walsh denominator-depth detection](https://github.com/eliottcassidy2000/each-problem/commit/acbfefff66fb0321cc821cd46cde1608b87a2b0b) also keeps named prime-specific precision. This is an integral invariant-basis theorem, not a local Royle bijection or an exact A000568 digit recurrence.
