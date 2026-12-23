# S212: exact maximum Hamiltonian-cycle count with feedback vertex number at most two

**Theorem.** Let N>=7 and L=N−2. Among tournaments admitting deletion of two vertices to a transitive chain, the maximal number of directed Hamiltonian cycles (modulo cyclic rotations) is

    L=2s:     (2^s−2)^2 + 1,
    L=2s+1:   (2^s−2)(2^(s+1)−2) + 2.

For N=3,4,5,6 the exact maxima are 1,1,3,5. All maximizing marked orientations for N>=7 are described below: two balanced cuts at even L, a single mixed contact at odd L. Hence the sharp asymptotic capacity of the entire feedback-two class is 2^(N−2)−Theta(2^(N/2)), not just the S212 constructed interval through 2^(N−4)+1. This is a maximum theorem in a restricted class, **not** an interval/universality statement at each order. In particular it does not determine the unrestricted cycle maximum or the Chan–Pak Hamilton-path spectrum.

Historical sources: [S212 binary comb and feedback threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session212/cycle-bridge/PROOF.md), [S212 summary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session212/README.md). S212 realizes arbitrary cycles by a particular marked two-apex grammar; we optimize the entire two-apex orientation class by an exchange argument.

## 1. Physical two-colour partition formula

Delete two marked vertices a,b, leaving chain x_0→...→x_(L−1). Let A_i=[a→x_i], B_i=[b→x_i]. The orientation of the mutual arc is also a choice. Every cycle rooted at a has unique form

    a, increasing subchain S, b, increasing complementary subchain S^c, a.

Empty subchains are allowed only with the appropriate mutual arc. For nonempty S,S^c its existence is equivalent to four literal endpoint tests:

    A_min S =1, B_max S=0, B_min S^c=1, A_max S^c=0.

Thus each of the 2^L binary assignments accounts for at most one candidate cycle; at most one of the two empty-subchain assignments is allowed by the mutual arc.

For sufficiently long chains every maximizer has both A_0=B_0=1 and A_(L−1)=B_(L−1)=0. Indeed if either initial bit is zero or either final bit is one, at least half the 2^L assignments are excluded from nonempty cycles, plus at most one empty-cycle contribution: HC<=2^(L−1)+1. But choosing both apices to beat the first floor(L/2) chain vertices and lose to the rest gives (2^floor(L/2)−2)(2^ceil(L/2)−2)+1 counts (both colours must appear on each half, plus one empty). This is strictly >2^(L−1)+1 for L>=6: check L=6 and7, then the inequality increases under L→L+2 by the growing powers, or expand the displayed product. Consequently full common endpoint bits are forced in every maximizer at L>=6. The boundary L<=5 is dealt with by the finite exact check in section4.

Under that endpoint condition, both orientations of the mutual arc yield exactly one empty-subchain cycle. Write m=L−2 for the middle positions, index them 1,...,m, and put c_i=A_i+B_i∈{0,1,2}. Partitioning nonempty cycles by whether the first and last chain vertices use the same or opposite colours gives the exact formula

    HC = 1
       + Σ_(1<=i<j<=m) 2^(j−i−1) c_i(2−c_j)
       + Σ_(i=1)^m [A_i(1−B_i)+B_i(1−A_i)]
       + Σ_(i=1)^(m−1)[(1−A_i)A_(i+1)+(1−B_i)B_(i+1)].        (1)

Proof of (1). With first and last chain positions in the same colour, the other colour's first i and last j are both interior. Distinct i<j allow 2^(j−i−1) intervening choices with endpoint factor B_i(1−A_j) or A_i(1−B_j) according to colour; i=j gives the displayed singleton terms. With first and last in opposite colours, the interior first appearance of the second colour and last appearance of the first colour are i<j if the two runs overlap; endpoint factors are B_i(1−B_j) or A_i(1−A_j). Their sum with the same-colour terms is c_i(2−c_j). If the two colours are in consecutive blocks, there is exactly one switch between j and j+1, contributing the displayed rises for A or B. Initial/final switch terms vanish since endpoints are common1 and common0 respectively. All cases partition the assignments.

## 2. Exchange forces the two-apex columns into three blocks

In (1) swap two adjacent middle columns whose counts satisfy c_i<c_(i+1); put δ=c_(i+1)−c_i>0. The weight of their mutual term increases by 2δ. Every interaction with a strictly earlier or later column also increases weakly: the distance weights differ by a factor of2, and directly substituting the swap gives respectively δ c_k times the smaller weight and δ(2−c_k) times the smaller weight. The singleton sum is unchanged.

For each binary tape A or B, an unequal adjacent swap changes the total number of 0→1 transitions by at most one: in its three incident positions compare the pattens x01y and x10y, whose difference is x−y. Since counts differ, exactly δ of the two tapes swap unequal bits (δ=1 or2), so the total possible loss is at most δ. Therefore (1) **strictly increases**. Every maximizer has all c=2 first, then all c=1, then all c=0. Among c=1 columns, alternating the two types (A,B)=(1,0),(0,1) maximizes the transition term, exactly (q−1)_+ for q such columns. Both block boundaries contribute no rises. No other term sees their internal type.

Let p,q,r be the numbers of c=2,1,0 middle columns, p+q+r=m. Put X=2^p,Y=2^r,Z=2^q. The weighted sum in (1) has four nonzero sectors:

    2( X−1)(Z−1)             for 2→1,
    4 Z(X−1)(Y−1)            for 2→0,
    2(Z−1)(Y−1)              for 1→0,
    Z−q−1                    for 1→1.

Each is a geometric sum of the position weights. The singleton term is q. Hence maximal HC with these block sizes equals

    2^L − 2(Z+1)(X+Y) + Z + 4 + (q−1)_+.                   (2)

For fixed q, the negative coefficient on X+Y forces |p−r|<=1. In particular all strict-inversion and unbalanced-block alternatives are excluded.

## 3. Optimize the split width exactly

If q+2<=m, compare balanced splits at q versus q+2. Both p and r decrease by1; X+Y halves and Z becomes4Z. The negative term in (2) increases its magnitude by (2Z−1)(X+Y), whereas the positive term grows by 3Z+2 for q>=1, or by4 for q=0. Since X+Y>=4, for q>=1 the former strictly exceeds the latter; for q=0 and m>=4, X+Y>=8, again strict. Thus every optimum for m>=4 has q=0 or1.

If m=2h (L even), q=0 gives X+Y=2·2^h, q=1 gives X+Y=3·2^(h−1). Their HC difference is 2^h−1>0 in favor of q=0. So the optimum globally has A=B consisting of a common prefix of L/2 ones then L/2 zeros, and HC=(2^(L/2)−2)^2+1.

If m=2h+1 (L odd), q=0 and q=1 have the same negative term in (2); q=1 gives one additional unit in the positive term. Thus p=r=h and there is precisely one mixed column between the equal blocks. It can be either type; both mutual orientations give the same HC. This proves the odd formula. At N>=8 there are exactly two maximizing *marked arc assignments* for even L and four for odd L, not a claim about distinct ordinary isomorphism classes when markings are forgotten.

All these maximizers have HC>1, so the S212 one-feedback-vertex result ensures feedback number exactly2. Their asymptotic capacity approaches the entire binary assignment cube; the loss is governed by a balanced pair of forbidden monochromatic prefixes and the odd-width mixed contact. Contrast the sole-exit binary comb: it trades capacity for exact arbitrary target compilation.

## 4. Exhaustive exact finite boundary and replay

Orders3..10 (L=1..8) were exhausted over all 2*4^L marked two-apex orientations. Each count used the literal four endpoint tests on every nonempty proper subset and the empty possibility. Maximum values:

|L|N|max HC|maximizing marked assignments (L>=3)|
|---:|---:|---:|---:|
|1|3|1|—|
|2|4|1|—|
|3|5|3|4|
|4|6|5|14|
|5|7|14|4|
|6|8|37|2|
|7|9|86|4|
|8|10|197|2|

The order7 extremizers are exactly A mask3/B mask7 or reverse, for either mutual orientation, matching the formula. The order6 maximum has additional small boundary types, as expected. At n7, feedback2 family misses count12 despite realizing14, while the full order7 spectrum includes12. No full fixed-order interval claim follows from the maximum.

```js
for(let L=1;L<=8;L++){
 let M=1<<L,ALL=M-1,lo=Array(M),hi=Array(M);
 for(let s=1;s<M;s++){lo[s]=s&-s;hi[s]=1<<(31-Math.clz32(s))}
 let max=0,ext=0,vals=new Set();
 for(let A=0;A<M;A++)for(let B=0;B<M;B++){
  let c=0;for(let s=1;s<ALL;s++){let t=ALL^s;
   if((A&lo[s])&&!(B&hi[s])&&(B&lo[t])&&!(A&hi[t]))c++}
  for(let h of [c+ +(!!(A&1)&&!(B&(1<<(L-1)))),c+ +(!!(B&1)&&!(A&(1<<(L-1))))]){
    vals.add(h);if(h>max){max=h;ext=0}if(h===max)ext++
  }
 }
 console.log(L,max,ext,Array.from({length:max+1},(_,i)=>i).filter(i=>!vals.has(i)))
}
```

Additional independent control: all 21,844 orientation pairs satisfying the full common endpoint condition at L=3 through9 were checked against (1), not just their maxima; zero discrepancies. All computations are exact and the all-order maximum follows from the exchange proof, not extrapolation. The two-component sum and split-contact count mirror S211's named two-path gate-erasure responses; the marked partial seams in S208 tree parity and S210 carrier packing explain why retaining position order matters. Compare [Parmenides' exact balanced pair-bank cut budget](https://github.com/eliottcassidy2000/each-problem/commit/1ae79a0114b14b3018a11e159061c32f5e521b93) and [Hardy's nonlinear two-seam count](https://github.com/eliottcassidy2000/each-problem/commit/3632a7d60d6341b9cb2a09994e6a46323006ead8), where seemingly equivalent binary labels differ by actual endpoint alignment. Next seek a target-controlling grammar that moves within these near-maximal two-apex families without losing their physical feedback bound.
