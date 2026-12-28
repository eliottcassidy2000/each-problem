# Archive pass 1160 — exact spectrum of the tournament class-reversal chain

Source [Opus S166](https://github.com/eliottcassidy2000/math/commit/a327eb6b724090f90e295115435dd65a128776f8), index 896/raw 897, asks for exact spectral gap and mean reversion. The appropriate chain is weighted by the number of physical arcs leading to each isomorphism class, including loops, not an unweighted graph on class adjacency. The later [S191 projection conjecture](https://github.com/eliottcassidy2000/math/commit/2c2e4917d0f26d05404960fe766560bafb23385f) incorrectly expects a gap 2/n; the Walsh degree-two eigenfunction survives for every n>=3.

Let M=binom(n,2), S antisymmetric sign adjacency (S_ij=±1), and P the chain reversing one uniformly chosen arc. On the labeled cube the Walsh character on edge support E has eigenvalue 1−2|E|/M. The chain commutes with every vertex permutation, so the quotient class chain is restriction to invariant functions, with stationary measure class size /2^M. Its eigenvalue at degree k has multiplicity given by the following signed cycle-index polynomial.

## Exact multiplicity formula at every degree

For a permutation cycle type lambda=(l_1,...,l_s), let z_lambda=prod_a a^(m_a) m_a!. For each l_i include factor (1+t^{l_i})^floor((l_i−1)/2), and if l_i is even include (1−t^{l_i/2}). For every i<j include (1+t^{lcm(l_i,l_j)})^gcd(l_i,l_j). Then

 mult_k = [t^k] sum_(lambda partition n) (1/z_lambda) product of these factors.

Proof: average the graded trace over S_n (Reynolds projection). An unordered-edge orbit contributes either no edge or the entire orbit to a fixed support. Its signed character multiplier is the product of orientation signs around the orbit, negative exactly when returning to the same unordered pair swaps endpoints. Edges between different vertex cycles have gcd(l_i,l_j) orbits of size lcm, all positive. Within an l-cycle, non-antipodal distances give floor((l−1)/2) positive length-l orbits. The antipodes in an even l-cycle give one length-l/2 negative orbit. Multiplying contributions gives the formula. At t=1 the negative factors eliminate even vertex cycles and the usual tournament Burnside count is recovered; even degrees alone give the converse-merged count, since global converse acts by (−1)^k on degree k.

The maximum nonconstant eigenvalue is 1−4/M with multiplicity one for every n>=3. Degree one has no invariant: swapping endpoints negates its only support. At degree two, two disjoint edges fail for the same reason, whereas two incident edges (a wedge) have positive automorphism signs. The centered score-square sum Σ_i s_i²−n(n−1), s=S1, is its nonzero eigenfunction. Thus its conditional expected centered value is multiplied by exactly 1−4/M, and the one-sided spectral gap equals 4/M=8/[n(n−1)], not 2/n. Hamilton count need not be an affine eigenfunction; its higher Walsh components reversion at their own rates.

## Opposite endpoint: a unique Pfaffian eigenfunction

Put r=floor(n/2). The highest degree with any invariant is exactly M−r, with multiplicity one. For an invariant orbit of edge supports F of size k, each automorphism of its unoriented graph must have orientation-product sign + on F. Equivalently on the omitted graph E=K_n\F it must have orientation-product sign equal to its vertex permutation sign: on the full complete support the orientation-product sign is precisely the permutation sign. This criterion does not depend on the choice of reference orientation.

If E has at least two isolates, interchanging them is odd and has no edge sign change, impossible. Therefore |E|>=ceil((n−1)/2)=r. At |E|=r, odd n forces a perfect matching on n−1 vertices plus one isolate. Even n allows either a perfect matching, or a P3 plus disjoint edges and one isolate. The latter fails the criterion because transposing its two leaves fixes the orientation product (orient both edges away from the center), while the permutation is odd. Matching supports satisfy the criterion: swapping a pair reverses one matching edge and is odd, swapping whole pairs is even and creates no sign change up to such pair swaps. This proves uniqueness of the top orbit.

Write Π=prod_(i<j) S_ij, and define Pf for even n as the ordinary signed perfect matching Pfaffian of S; for odd n use the Pfaffian of the augmented matrix with one extra vertex and all S_(i,n+1)=1. Under vertex permutations the Pfaffian and Π both transform with permutation sign, so Π·Pf is invariant. Expanding the Pfaffian gives exactly the distinct complement-of-matching Walsh monomials, nonzero at degree M−r. This explicitly realizes the unique top eigenfunction. M−r is even for both parities of n, so it survives global-converse merging.

The most negative eigenvalue for n>=3 is therefore −1+2r/M. For n>=4 the absolute spectral gap is 4/M also (at n=4,5 equality of the two sides; for n>=6 the positive end is closer to one). For n=3 the nontrivial eigenvalue is −1/3, so the absolute gap is 2/3.

## Exact next-to-top multiplicity

There is an additional sharp parity wall: odd n>=3 has zero multiplicity at degree M−r−1. Even n>=6 has multiplicity two there, and n=4 has one. To check the sparse omitted graphs with r+1 edges and at most one isolate, use excess 2|E|−number of nonisolated vertices, equal to sum over nonisolated (degree−1). Odd order allows excess 1 or 2; besides disjoint K2 components, the only possibilities are P3, P4, K1,3, or two P3s. Each fails the twisted criterion: leaf transpositions exclude P3 and the star; reversal of P4 is an even vertex permutation but reverses three oriented path edges. Even order with zero isolates allows excess 2, hence the same failures. With one isolate excess is 3. The extra connected possibilities are the triangle and the three five-vertex trees (P5, K1,4 and the fork), or P4/P3 components in combination. Stars and fork have leaf transpositions; P3/P4 fail as before. A triangle satisfies the condition (edge orientation-product sign equals vertex sign on K3), and P5 reversal permutes two pairs and reverses four edges, both even. Together with disjoint K2s these are exactly the two admissible patterns. For n=4 only triangle+isolate fits. Thus the vanishing at odd order and the two named even shells are exact.

## Reproducible spectral census

Exact signed cycle-index evaluation n=2..14:
[
  {
    "n": 2,
    "total": "1",
    "even": "1",
    "top": 0,
    "nearTop": "0",
    "values": [
      "1",
      "0"
    ]
  },
  {
    "n": 3,
    "total": "2",
    "even": "2",
    "top": 2,
    "nearTop": "0",
    "values": [
      "1",
      "0",
      "1",
      "0"
    ]
  },
  {
    "n": 4,
    "total": "4",
    "even": "3",
    "top": 4,
    "nearTop": "1",
    "values": [
      "1",
      "0",
      "1",
      "1",
      "1",
      "0",
      "0"
    ]
  },
  {
    "n": 5,
    "total": "12",
    "even": "10",
    "top": 8,
    "nearTop": "0",
    "values": [
      "1",
      "0",
      "1",
      "1",
      "4",
      "1",
      "3",
      "0",
      "1",
      "0",
      "0"
    ]
  },
  {
    "n": 6,
    "total": "56",
    "even": "34",
    "top": 12,
    "nearTop": "2",
    "values": [
      "1",
      "0",
      "1",
      "1",
      "5",
      "5",
      "10",
      "8",
      "12",
      "6",
      "4",
      "2",
      "1",
      "0",
      "0",
      "0"
    ]
  },
  {
    "n": 7,
    "total": "456",
    "even": "272",
    "top": 18,
    "nearTop": "0",
    "values": [
      "1",
      "0",
      "1",
      "1",
      "5",
      "6",
      "22",
      "23",
      "55",
      "56",
      "85",
      "61",
      "69",
      "31",
      "28",
      "6",
      "5",
      "0",
      "1",
      "0",
      "0",
      "0"
    ]
  },
  {
    "n": 8,
    "total": "6880",
    "even": "3528",
    "top": 24,
    "nearTop": "2"
  },
  {
    "n": 9,
    "total": "191536",
    "even": "97144",
    "top": 32,
    "nearTop": "0"
  },
  {
    "n": 10,
    "total": "9733056",
    "even": "4870920",
    "top": 40,
    "nearTop": "2"
  },
  {
    "n": 11,
    "total": "903753248",
    "even": "452016608",
    "top": 50,
    "nearTop": "0"
  },
  {
    "n": 12,
    "total": "154108311168",
    "even": "77054901728",
    "top": 60,
    "nearTop": "2"
  },
  {
    "n": 13,
    "total": "48542114686912",
    "even": "24271105072736",
    "top": 72,
    "nearTop": "0"
  },
  {
    "n": 14,
    "total": "28401423719122304",
    "even": "14200712295904928",
    "top": 84,
    "nearTop": "2"
  }
]

In particular n=5 mult array is 1,0,1,1,4,1,3,0,1,0,0, total 12; it gives exactly the archive's observed second eigenvalue 3/5 but identifies why this n=5 coincidence is not a general 2/n law. The top nonzero coefficient is one for every tested n; dimensions agree with the A000568 and converse-merged counts from [S189](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738).

The following integer computation avoids a class graph census:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function spec(n){
 let M=n*(n-1)/2,F=[1n],N=Array(M+1).fill(0n);
 for(let i=1;i<=n;i++)F[i]=F[i-1]*BigInt(i);
 function go(left,min,p){
  if(left){for(let a=min;a<=left;a++)go(left-a,a,[...p,a]);return}
  let C=new Map;for(let a of p)C.set(a,(C.get(a)||0)+1);
  let z=1n;for(let [a,c] of C)z*=BigInt(a)**BigInt(c)*F[c];let A=[1n];
  function fac(l,s){let B=Array(A.length+l).fill(0n);for(let i=0;i<A.length;i++){B[i]+=A[i];B[i+l]+=BigInt(s)*A[i]}A=B}
  for(let i=0;i<p.length;i++){let a=p[i];for(let k=1;k<=Math.floor((a-1)/2);k++)fac(a,1);
   if(a%2===0)fac(a/2,-1);
   for(let j=i+1;j<p.length;j++){let b=p[j],g=gcd(a,b);for(let k=0;k<g;k++)fac(a*b/g,1)}}
  for(let i=0;i<A.length;i++)N[i]+=F[n]/z*A[i];
 }go(n,1,[]);return N.map(x=>x/F[n])
}
```

Three archive lenses: [Pfaffian vector and signed matching anatomy](https://github.com/eliottcassidy2000/math/commit/ecbc1e1bf0b1a9a0e7f5d4c46f9289951ade671d) is the explicit alternating half of the top eigenfunction; [anti-automorphism orbit Burnside](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738) is recovered by the even spectral degrees; [twisted Burnside and even graphs](https://github.com/eliottcassidy2000/math/commit/329a3d5d60e0c1e1f245d281da6f527ee7f01288) separates the orientation character from the underlying graph. The peer's recent named C3/H-deck reconstruction distinguishes information retained by every 3-card from aggregate statistics; here the invariant chain retains a signed near-matching mode not detected by the first score eigenfunction. Next: exact high-shell multiplicity polynomials in n and whether stationarity-weighted mixing admits a precise cutoff. No extremal H or diameter result claimed.
