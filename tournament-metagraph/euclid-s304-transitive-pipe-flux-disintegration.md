# S304 — signed flux and defect law at the tribonacci landing node

Archive record 3777. [Opus S304](https://github.com/eliottcassidy2000/math/blob/4a9529804e94b9990267bb1e0ce6ee544945baf2/agents/broadcast/MSG-2263-from-opus-2026-07-14-opus-2026-07-14-s304-thm-786.md) joins the sheet exit programme to metagraph transitivity flow. The claimed universal extent exit was subsequently retracted (corrected THM-783/786). In the tournament direction, [THM-785](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-785-cyclic-triangle-flow-on-blue-black-metagraph.md) proves generic flux and defect formulas. We disintegrate that flow onto one exact marked node rather than averaging the whole cube.

Credit [THM-4731 §6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4731-tiling-line-metagraph-self-lines-by-twisted-burnside-sigma-twins-depth-and-the-tribonacci-partner.md) and [Dec 5 nonbacktracking fork](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/transitive_blue_exit_nonbacktracking_forks_20261205/README.md) for the already established tribonacci node, blue palindrome count, and closed split bundles. The new layer is its signed **joint distribution**, and its limiting physical direction profile.

## 1. Exact endpoint formula and all-order flow split

Let R_n have consecutive edges i→i+1 and all longer edges backward, labels 0,...,n−1. It is the landing node of the single transitive blue pipe. It is rigid for n>=4, so one literal Hamilton path is one tiling. All Hamilton paths are valid compositions of n with no adjacent parts 1, traversed as ascending intervals in decreasing order. A path is blue iff its composition is palindromic (unique numeric reversal anti-involution). Its total H and blue B series, including formal size zero, are inherited:
```
H(x)=(1−x²)/(1−x−x²−x³),
B(x)=(1+x)(1+x⁴)/(1−x²−x⁴−x⁶).
```
For a composition with at least two parts, let a be the size of its highest numeric interval, b the lowest. Set A=max(2,a), D=max(2,b). The first vertex has outdegree n−A and the last has outdegree D−1. Therefore the signed change in cyclic triangles to the complement-line mate, and the endpoint defect of THM-785, are exactly
```
S=n−A−D,    e=D−A.
```
The single-part spine is exceptional: S=2−n,e=0 (the reverse trip to the transitive source).

For n>=5:
* exactly THREE negative-flux ports, the spine with S=2−n, and the two singleton-ended two-part compositions with S=−1;
* exactly n−3 zero-flux ports, the two-part compositions with both parts at least2;
* all other H_n−n ports have positive flux;
* one negative port is blue; precisely one zero port is blue for even n, none for odd n. Every other negative or zero port is black.
At n4, the composition (1,2,1) adds one zero port. These are endpoint incidences at R_n, not counts of distinct projected destinations or unoriented lines. The unique pipe landing is mixed at every n>=4: the rotation of the numeric spine to (1,2,...,n−1,0) is a black Hamilton path (e=3−n≠0). This also follows from the known H/B counts.

The proof of the sign split is direct: with three or more parts the interior total is positive; if exactly one boundary part is 1 its neighboring interior part is at least2, and if both are 1 the interior total is at least2. Equality in the last case would force (1,2,1), size4. The two-part case gives precisely the claimed negative or tied ports.

## 2. Full signed bivariate receiver

Use q(z)=z²/(1−z), E(z)=q(z)H(z), G(z)=q(z)+q(z)²H(z). These count, respectively, non-singleton individual parts, nonempty compositions ending in a non-singleton, and nonempty compositions with both extremes non-singleton.

The joint generating series for **all multi-part ports**, monomial x^n u^S v^e, is
```
q(x/v) q(x v) H(xu)
 + x u^(−1) [v^(−2) q(x v)+v² q(x/v)] (1+E(xu))
 + x²u^(−2) G(xu).
```
The three terms are both extremes >=2, just one singleton, and both singleton. Add the one-part return monomials x^n u^(2−n) for the desired n>=4. This yields exact integer count of every (S,e) pair without enumerating isomorphism classes. For the blue multi-part ports restrict to palindromic compositions; the series becomes
```
q(x²) B(xu) + x²u^(−2) [q(xu)+q((xu)²) B(xu)]
```
and has e=0 throughout. The second bracket counts interiors with both boundary parts >=2. Again add the one-part terms. Subtract blue coefficients for black. All expressions are Laurent polynomials coefficientwise in x; the harmless size-zero and small formal terms are ignored when n<4.

## 3. Limiting flux cloud at this node

Let z=0.543689... be the unique positive root z+z²+z³=1. Under a uniformly chosen Hamilton path in R_n, the two literal endpoint sizes a,b converge jointly to **independent** variables with law
```
Pr(a=1)=z q(z),      Pr(a=j)=z^j for j>=2.
```
Indeed, for fixed non-singleton endpoints, the interior count is H_(n−a−b). A singleton adds one factor q(z) at the dominant pole by the E/G series above. The resulting pointwise probabilities sum to [q(z)(1+z)]²=1, so they determine the joint limiting distribution without a missing tail. The single-part case has negligible probability.

Thus n−S and e converge jointly to A+D and D−A for independent effective sizes with
```
Pr(A=2)=q(z),       Pr(A=j)=z^j (j>=3).
```
This is a physical, strongly asymmetric flow: the flux from this node is typically n minus a bounded random integer, whereas the whole labelled ensemble has centered variance (n−1)/2. In particular the maximal uphill step n−4 has limiting fraction
```
q(z)² = 0.4196433776...
```
and the zero-defect endpoint slice has limiting fraction q(z)²+z^6/(1−z²)=1−z≈0.4563109873. Zero defect is much more common than actual blue, whose fraction decays exponentially. Within the blue subset, a=b and the endpoint marginal has the same limit law (use B_(n−2a)/B_n at fixed parity, with q(z) for singleton-compatible interiors), so the maximal uphill step has blue-conditional limiting fraction q(z)≈0.6477988713.

## Exact controls
30,116 valid compositions of n=4..17 were checked for sign, endpoint and color counts. Independently literal Hamilton path enumeration at n=4..11 matched every joint (S,e,color) coefficient, not just the marginals. Table [n,H,negative,zero,blue,max-uphill]:
[[4,5,3,2,3,2],[5,9,3,2,3,4],[6,17,3,3,5,7],[7,31,3,4,5,13],[8,57,3,5,9,24],[9,105,3,6,9,44],[10,193,3,7,17,81],[11,355,3,8,17,149],[12,653,3,9,31,274],[13,1201,3,10,31,504],[14,2209,3,11,57,927],[15,4063,3,12,57,1705],[16,7473,3,13,105,3136],[17,13745,3,14,105,5768]]
Code based on recursive compositions and directed paths; no random sampling.

## Structural connections
Three archive roots: S9 conditional line-flux covariance, S13 named reflection detector, S10 clock merge. Peer S167's tribonacci norm shells yield a different cubic clock with the same growth polynomial; peer S133's mod3 near-minimal SCC shells similarly retain a finite exceptional structure; peer S145's common-port closure distinguishes global mass from the active boundary chosen here. The transitivity-axis flow is an exact tournament incidence law, not a proof of Chan–Pak or the LRC conjecture. Neither the spectral limit nor e=0 alone reconstructs a path's physical color.
