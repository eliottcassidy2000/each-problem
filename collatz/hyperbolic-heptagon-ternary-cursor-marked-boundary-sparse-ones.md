# A hyperbolic heptagon cursor tree has a strictly subcritical marked boundary

2026-12-30. Start with the peer's exact cursor construction for odd positive units x (3 does not divide x): the three children of (x,j) are the delay (x,j+1) and two physical predecessors (P_(k_i+6j)(x),0), where P_k(x)=(2^k x-1)/3 and k_i are the two legal unit exponents in 1,...,6. Each child has a unique parent. The seven-sheet voltage closes the trivial 1 cycle to a heptagon; its attached rooted ternary trees are genuine abstract graphs, not proof of positivity or convergence. We use a *weighted metric* on this cursor graph rather than unmarked adjacency.

## The new discounted boundary theorem

For every unit x>=1 and finite inverse word w of m physical accelerated steps with all intermediate predecessors positive odd units, let K=sum k and N1=count of k=1. Write G_w=3^m/2^K. Then
    sum_(legal w of m steps) G_w^(63/64) 3^(-N1) <= (97/100)^m.
This holds pointwise at every physical root, including hypothetical escaping components. It is independent of any external D2/A7 count and has an elementary six-row exact rational certificate.

Indeed legal exponents from x mod9 are the two progressions k_i+6j. They depend only on the unit class y mod9:
  y=1: {2,4}; y=2:{1,3}; y=4:{2,6};
  y=5:{3,5}; y=7:{4,6}; y=8:{1,5}.
The six-step residue clock means one defer represents a geometric factor 2^(-6s), where s=63/64. For each physical child, the weight is 3^s 2^(-ks) times 1/3 if k=1, otherwise 1. Sum the two geometric progressions and subtract 2/3 of the k=1 term if present. Each root row is <97/100 by the following rational bounds; sums of positive products remain bounded by the power of the row maximum at every later depth. No random distribution over the six rows is assumed.

Certificate: 3^(63/64)<2949/1000 and 2^(-63/64)<506/1000 by raising to the 64th power. Use these upper bounds for every positive summand, including the reduced k=1 term. The rational expression for a row with exponents k_i is
    A/C * [sum (B/D)^k_i/(1-(B/D)^6) - 1[1 in k_i]*(2/3)*(B/D)]
for (A,C,B,D)=(2949,1000,506,1000). It is equivalent to the positive sum, so upper bounding both bases is legitimate.
```js
const A=2949n,C=1000n,B=506n,D=1000n;
if(!(A**64n>3n**63n*C**64n&&B**64n*2n**63n>D**64n))throw Error("bounds");
const base=D**6n-B**6n, den=3n*C*base*D;
for(const ks of [[2,4],[1,3],[2,6],[3,5],[4,6],[1,5]]){
 let num=3n*A*D*ks.reduce((v,k)=>v+B**BigInt(k)*D**BigInt(6-k),0n);
 if(ks[0]===1)num-=2n*A*B*base;
 if(!(100n*num<97n*den))throw Error("row");
}
if(!((97n*512n)**40n*3n<(100n*511n)**40n))throw Error("count");
```

## Physical height and boundary implication

Fix v>=512. On an inverse path whose every vertex stays >=512, one step u=P_k(x) has
    x/u = (3/2^k)/(1-1/(2^k x)) <= (512/511) * 3/2^k.
Multiplying and using s<1 gives (v/u_m)^s <= (512/511)^m G_w^s. Restrict the paths to N1<=m/40. Then their total actual marked weight satisfies
    sum_w (v/u_m)^s <= [(97/100)(512/511)3^(1/40)]^m,
whose bracket is <1 by the last exact comparison. Summing over all physical depths gives a finite uniform bound at exponent 63/64 strictly less than reciprocal height. Hence the hypothetical escaping component's high physical inverse paths that have sparse unit-exponent moves (at most one per forty steps) pay a genuinely summable tariff. The same argument applies to formal paths with all k>=2, with a simpler row bound. No assertion about paths dipping below 512.

Geometric reading: edge length log(2^k/3) is the signed translation length of the inverse affine similarity on H²; a delay contributes 6 log 2 and a k=1 physical edge moves with the opposite sign. The boundary exponent 63/64 is a marked loss exponent: in the tree metric where weights are products along paths, the indicated sector has exponentially vanishing cylinder cover mass. The deficit is not simply degree-three branching entropy or area of a regular heptagon. The complementary paths can contain a positive density of k=1, so the theorem does not imply that all components are the heptagon component and does not contradict first-power divergence of the unrestricted inverse forest.

Three archive lenses (pinned):
- [S120 Coxeter hyperbolic classification](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/coxeter_hyperbolic_s120.py): spherical (2,3,5), flat (2,3,6), hyperbolic (2,3,7) distinction. The (2,3,7) triangle group itself is infinite; 168 is the finite Klein quotient, not the group order.
- [Ternary midpoint integral seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-ternary-midpoint-tree-integral-seam.md): the three child coordinates share a named integer residue; our row bound retains the two legal residue progressions and delay rather than treating three abstract branches uniformly.
- [Square-sum Chan–Pak Berggren tree](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/chanpak_graceful_ternary_20261115/SQUARE_TREE.md): a branch-preserving embedding need not cover the host. The positivity and coverage frontiers here must be proved separately.
The next proof target is to control the dense k=1 sector using a physical semantic rail charge or a pressure estimate that keeps paired cancellation. A direct isomorphism of unmarked trees cannot do it.
