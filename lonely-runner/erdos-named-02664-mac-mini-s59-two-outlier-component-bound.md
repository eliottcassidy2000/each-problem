# S59 transfer: a two-outlier connected-component bound, and the failed CRT witness premise

Source: [mac-mini S59](https://github.com/eliottcassidy2000/math/commit/c8e1dda3061360ad75b2c04333131e8b8377452a). This closes the missing-1 subclass by a different argument, not the unrestricted Lonely Runner conjecture. It also supplies an all-height **counterexample** to the proposed finite witness-bank conflict.

## The bank can be killed

Let (n\ge6, c=n(n-1), h_0=n/(c+1)), and (A=\{2,\ldots,n-2,c,w\}). The core has distance (2a/(na+1)) at (t_a=a/(na+1)). But c contributes the distance of (n-1) modulo (na+1), divided by (na+1), which is at most ((n-1)/(na+1)). For every (a\ge n-1) this is strictly below (h_0). For every (1\le a\le n-2), choose w a multiple of (na+1); then w has distance zero. Also make w divisible by every integer  (n\le D\le2n-2). This simultaneously kills all those marked times, and every radius-one modulus read, at *any* positive threshold. At n=14 one explicit such w is 644283200380463598754800. Any multiple also works. The source's quoted adversarial bound is not a proof; a finite bank admits this simple common zero. The source confuses lowering the core's maximum with lowering it all the way to h0.

## Real interval theorem, unrestricted outliers

For (n\ge9), distinct integer (s,t\ge n-1), put
[
H_n=\frac{1}{n/2+2(n-2)/(n-1)+2(n-2)/n}.
]
Then
[
M(\{2,\ldots,n-2,s,t\})\ge H_n>n/(n^2-n+1).
]
In particular H14=91/961. No primality, covering, CRT bound, or upper speed cutoff is needed. This extends the finite-order two-outlier classification to this missing-1 family at every n>=9.

**Proof.** For height h, the entire interval I=[h/2,(1-h)/(n-2)] is safe for the core: every core phase is between h and 1-h without wrapping. Its length L is (1-h)/(n-2)-h/2.

Take s<t without loss. The open danger components of each speed v on the real line are intervals of length 2h/v about k/v, separated by gaps (1-2h)/v. Assume h<1/4. A t-interval cannot bridge the gap between two s-intervals: 2h/t < (1-2h)/s. Thus a connected component of their union contains at most one s-interval. If it contains at most one t-interval its length is at most 2h/s+2h/t (the inequality is strict if they overlap). If it contains two or more, the s-interval bridges at least one t-gap, requiring 2h/s >= (1-2h)/t. Its additional length is at most 4h/t (only the two extremal t-intervals can extend its endpoints). Therefore every component has length at most
[
2h/s+\max\{2h/t,8h^2/[s(1-2h)]\}.
]
For h<= (n-1)/(6n-2), this is <= 2h/(n-1)+2h/n: use s>=n-1, t>=n, and 8h²/[(n-1)(1-2h)]<=2h/n.

Set h=H_n. H_n is decreasing in n, and already at 9 satisfies the required bound, while (n-1)/(6n-2) increases. By construction L=2h/(n-1)+2h/n. The *closed* interval I cannot be contained in an open component of length <=L, hence I has a point simultaneously safe for both outliers. Finally, H_n>h0 follows for n>=10 from 1/H_n<n/2+4<=n-1<1/h0; at n=9 direct comparison. QED.

## Fixed killer: stronger all-height inequality

With c=n(n-1), w>=n-1 distinct from c, the crude component cap 2h/min(c,w)+4h/max(c,w) is always <=2h/(n-1)+4h/c. Consequently
[
M(A)\ge J_n=\frac{1}{n/2+2(n-2)/(n-1)+4(n-2)/c}>h_0,\quad n\ge6.
]
Here J14=91/829. J_n<1/4 (check n=6 then denominator increases), I has length equal to the component cap, and J_n>h0 directly at n=6,7, and for n>=8 using 1/J_n<n/2+2+4/n<n-1. The inequality resolves the archived all-w subtype without the false finite-bank lemma. No unrestricted covering minimum is implied.

## Exact replay

64,884 rational interval witnesses checked (n=9..80, s=n-1..n+28, t=s+1..n+40; fixed c, n=6..80, w=n-1..n+100 excluding c). For h=p/q, test I endpoints and each (kq±p)/(vq) for v=s,t between the endpoints. At candidate u/v all safe checks use integer comparisons q min(ku mod v,v-ku mod v)>=pv. This is a diagnostic, not the theorem's basis; the proof covers unbounded speeds.

## Connections

* [S53 finite-grid alias](https://github.com/eliottcassidy2000/math/commit/4cdd32b4631eee1be728b1f1839fe33fb781b403): here a literal least common multiple defeats the complete marked bank, not only an existence argument.
* [S54 primitive band](https://github.com/eliottcassidy2000/math/commit/05ee40b924659b9d5a83e89ff7c08c28a4ef04d2): zero residue is allowed as a killer, in contrast with a unit witness.
* [S56 shielded choice](https://github.com/eliottcassidy2000/math/commit/249105d7c8082cc928552ef7fe3aa1c8718a9d9e): finite prime capacity cannot replace physical connected-component width.
* Kaczynski's [exposed-envelope filter](https://github.com/eliottcassidy2000/each-problem/commit/9247f622d6aeba2f5dbb7551f7d5cd256a8ba002) retains actual phase geometry; the proof here keeps one continuous core interval, paying only the two extremal danger intervals per component. A useful next step is the analogue for three outliers, for which a small interval can bridge two intervals of an intermediate speed.

No general LRC proof. No assertion about exact minimizing w or true unrestricted covering minimum.
