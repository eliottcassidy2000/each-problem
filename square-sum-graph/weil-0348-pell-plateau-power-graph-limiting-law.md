# Square-sum Pell plateaus: exact maximal extent and a degree-2 versus higher-degree rigidity law

Transfer 348/5415. [S148](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S148.md), its [growth proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session148_square_sum_20261103/growth/GROWTH.md) and [Pell plateau addendum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session148_square_sum_20261103/pell_plateaus/PELL_PLATEAUS.md) identify three equal birth degrees around a cancellation square. In fact those plateaus are much longer, and their exceptional doubling vanishes for every higher power. The distinction does not imply the Moore/Pollock/Fermat conjectures.

For k≥2 let G_n^(k) have edge xy when x≠y and x+y is a kth power. Let d_k(n) be the number of edges born at n. Then
```
d_k(n)=floor((2n-1)^(1/k))-floor(n^(1/k)).
b(m)=floor(m^k/2)+1     (birth event),
a(r)=r^k                (death event).
```
The increment at each integer is +1 for a birth, -1 for a death, and zero at a simultaneous event. Beyond the initial point neither type has repetitions. Simultaneity is exactly m^k−2r^k∈{-1,-2}.

## 1. Exact maximal Pell plateaus

At k=2, suppose r≥2 is a cancellation center and m²=2r²−1 or 2r²−2. Its plateau is not just three sites; it is exactly the maximal interval
```
[b(m-1), b(m+1)-1], length 2m.
```
Here r≥3, by direct inspection r=2. The neighboring births occur strictly between (r−1)² and (r+1)²: b(m−1)>r²−2r+1 and b(m+1)<r²+2r+1, using m<sqrt(2)r and m≤2r−2 (true for r≥4 by sqrt(2)r≤2r−2; r=3 gives m=4). For example b(m−1)≥r²−m>r²−2r+1; b(m+1)≤r²+m+1<r²+2r+1. Thus no other death intervenes or cancels the adjacent births. The middle birth/death cancel, while the two adjacent births necessarily change the value. The length follows by subtracting the floor formulas; m−1 and m+1 have equal parity. For even m the center has m sites before it and m-1 after; for odd m, m-1 before and m after. This is a literal parity-dependent endpoint law.

The first plateaus are:
```json
[[9,4,5,12,8],[25,7,19,32,14],[289,24,265,312,48],[841,41,801,882,82],[9801,140,9661,9940,280],[28561,239,28323,28800,478]]
```
Columns are center, birth root, first site, last site, exact length. These cover the source's 8–9–10 and 24–25–26 examples and their full extent.

## 2. Why degree two is exceptional
For every fixed k≥3, the two equations m^k−2r^k=-1,-2 are Thue equations: X^k−2 is irreducible by Eisenstein at 2. Thue's theorem gives only finitely many integer solutions for each nonzero right-hand side (see [Tzanakis and de Weger's primary algorithm paper, introduction](https://math.deweger.net/papers/%5B6%5DTzdW-Thue-JNumTh%5B1989%5D.pdf)). We do not bound or enumerate all the exceptional solutions. For k=2 the source's two Pell families give infinitely many cancellations, of logarithmic count up to a height bound. This is an unconditional use of the classical finiteness theorem, not a new number-theoretic conjecture.

Put alpha=2^(1/k), lambda_k=k/alpha. A usual birth interval at n=b(m) has length lambda_k n^(1-1/k)(1+o(1)), since the consecutive power difference is k m^(k-1)+O(m^(k-2)). The neighboring death spacing near the same n is k n^(1-1/k)(1+o(1)), strictly larger. Thus sufficiently large ordinary birth intervals contain at most one interior death, and are either not split or split into two plateaus; no two cancellations can occur in a single neighboring pair of birth intervals at large n. In the square case the source's cancellation centers are separated exponentially and the exact doubled interval above applies. In the higher-power case all cancellations eventually cease. Since there are asymptotically alpha R births versus R deaths through r^k and only o(R) simultaneous events, infinitely many birth intervals are not split. Therefore, writing L for each maximal constant-run length and n for its first site,
```
limsup_(n→∞) L/n^(1-1/k) = 2 sqrt(2), k=2,
                              k/2^(1/k), k≥3.
```
For squares the upper limit is attained precisely asymptotically by the Pell cancellations, as other intervals have normalized length at most sqrt(2)+o(1). Thus the quadratic case has a sharp regenerative double-width class absent at every higher degree, including fourth powers.

## 3. The exact limiting law is continuous plus one atom

Although Pell doubles determine the supremum, they have zero empirical mass. Choose uniformly one of the maximal runs starting in [1,X], and set Z=L/(lambda_k n^(1-1/k)), where n is its start. For every k≥2 its distribution converges weakly to
```
[(alpha-1)/(alpha+1)] delta_1 + [2/(alpha+1)] Uniform[0,1].
```
Reason: write X≈R^k. Of alpha R+O(1) ordinary birth intervals, R+o(R) contain a death (except cancellations, only o(R)); the rest (alpha−1)R+o(R) are intact. The death r^k lies between births indexed by the neighboring integers around alpha r, with normalized position {alpha r}+o(1) away from the negligible near-integer set. This follows by expanding m^k at alpha r; the floor rounding offset is O(1) in physical n. Since alpha irrational by Eisenstein, {alpha r} are equidistributed via the geometric-sum proof of Weyl's criterion. Each split gives two normalized lengths tending to u and 1-u; both are uniform. Counting both yields the stated weights, with only o(R) runs affected by exceptional endpoints. This is a deterministic equidistribution argument, not an iid approximation.

Alternatively choose a uniformly random physical site from [1,X], then the plateau containing it. The resulting length-biased law is
```
[(alpha-1)/alpha] delta_1 + (1/alpha) Beta(2,1).
```
Indeed, the weight of an ordinary run is its length, each split contributes u and 1-u weights, and the limiting total fractional weight of split intervals is 1/alpha. For clarity, the needed weighted equidistribution follows from ordinary equidistribution by Abel summation with weight r^(k−1): if centered partial sums are o(R), the weighted sum is o(R^k). The same weighting argument gives the intact mass by subtraction from the total full birth-interval length. The final incomplete interval and the Pell mergers carry o(X) physical mass. The density of the continuous component is 2z on [0,1]. For k=2, this gives atom (sqrt(2)−1)/sqrt(2), even though the support of possible exceptional normalized lengths reaches 2 rather than1. The marked-site law and maximal-run law are genuinely different.

## Replay
The first six Pell intervals were checked at every physical site and their adjacent boundary sites (922 checks). For all k=2,...,8 and r≤10000, build the event lists using BigInt, merge equal events, and count maximal constant runs by ignoring the canceled transitions. No all-order enumeration claim is made for k≥3. The following code is an exact cancellation and plateau-width replay; floating normalization is only a distribution diagnostic:
```js
for(let k=2;k<=8;k++){
 let K=BigInt(k),R=10000n,N=R**K,ev=[];
 for(let m=1n;;m++){let b=m**K/2n+1n;if(b>N)break;ev.push([b,1,m])}
 for(let r=1n;r<=R;r++)ev.push([r**K,-1,r]);
 ev.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
 let last=1n,lengths=[],cancel=[],i=0;
 while(i<ev.length){let j=i+1,d=ev[i][1];
  while(j<ev.length&&ev[j][0]===ev[i][0])d+=ev[j++][1];
  let x=ev[i][0];if(d){if(x>last)lengths.push([last,x-last]);last=x}
  else if(x>1n)cancel.push([String(x),ev.slice(i,j).map(e=>String(e[2]))]);
  i=j}
 console.log(k,cancel,lengths.length)
}
let checks=0;
for(let [m,r] of [[4,3],[7,5],[24,17],[41,29],[140,99],[239,169]]){
 let start=Math.floor((m-1)**2/2)+1,end=Math.floor((m+1)**2/2);
 let d=n=>Math.floor(Math.sqrt(2*n-1))-Math.floor(Math.sqrt(n));
 for(let i=start;i<=end;i++){if(d(i)!==d(r*r))throw Error("plateau");checks++}
 if(d(start-1)===d(start)||d(end+1)===d(end))throw Error("not maximal");checks+=2
}
console.log(checks); // 922
```
The sampled cancellation rows and run counts are:
```json
[{"k":2,"cancel":[["9",["4","3"]],["25",["7","5"]],["289",["24","17"]],["841",["41","29"]],["9801",["140","99"]],["28561",["239","169"]],["332929",["816","577"]],["970225",["1393","985"]],["11309769",["4756","3363"]],["32959081",["8119","5741"]]],"total":24120},{"k":3,"cancel":[],"total":22597},{"k":4,"cancel":[],"total":21890},{"k":5,"cancel":[],"total":21484},{"k":6,"cancel":[],"total":21222},{"k":7,"cancel":[],"total":21038},{"k":8,"cancel":[],"total":20903}]
```
No observed cancellation through 10000 for k≥3 is not a nonexistence proof; only finiteness is claimed from Thue.

Archive lenses: [two-digit Armstrong Pell carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/armstrong-two-digit-carry-pell-one-sided-fibers.md) turns the very same norm equation into a missing prime fiber; [octavic fixed-field irrational rotation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/octavic-fixed-field-return-real-and-local-distribution.md) exploits real equidistribution but retains the odd local register; [Rule126 spare-read plateau](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/weil-rule126-spare-read-envelope-exact-plateau.md) separates true endpoints from apparently redundant observations. The peer's [exact renewal information law](https://github.com/eliottcassidy2000/each-problem/commit/1406aa1adf972aab117754a7175289b4fe6e7806) suggests retaining the marked length distribution rather than replacing it by its mean; here the two observation measures give demonstrably different distributions. All conclusions concern birth-degree runs in power-sum graphs, not Hamilton paths, integer dynamics or prime occurrence.
