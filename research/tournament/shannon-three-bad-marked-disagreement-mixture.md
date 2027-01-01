# Named disagreement count in the full three-bad tournament census

2027-01-01. Conditional on the all-order marked carousel classification of [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798796742544319), independently checked there through order seven, and on [Weil's surgical criterion](https://github.com/eliottcassidy2000/proven-conjectures/commit/aa0498d385e89c798b6adaa9cb358bb5108e5d94), the following is an exact refinement. We also independently verify the finite forward construction below. This is not a new proof of the structural necessity in all orders.

Let the positive repaired board P have adjacent marked vertices u in B_0, v in B_1, b singleton in B_(m+1), with odd coarse order 2m+1>=5. Reverse u->v. Define D to be the number of outside vertices where the two outer marked endpoints disagree (equivalently, the count of four-card obstructions duplicating the bad TT). For all vertices outside B_0,B_1,b their coarse contacts agree. For internal x in B_0\{u}, disagreement is exactly u->x; for x in B_1\{v}, it is exactly x->v. Therefore D=outdeg_B0(u)+indeg_B1(v). All these marked arcs are free independent orientation bits conditional on the labeled block partition and marks.

## Exact generating function
Write A(x)=Σ_{j>=1}2^binom(j,2)x^j/j!. An arbitrary pointed block with its marked contact weight z has EGF x(1+A((1+z)x)): on k remaining vertices, the interior has 2^binom(k,2) choices and the k marked arcs each contribute 1+z. By the carousel uniqueness and fixed singleton,
`B(x,z)=x^3 (1+A((1+z)x))^2 A(x)^2/(1-A(x)^2)`.
The coefficient n![x^n z^d] counts D=d. At z=0 this is exactly Weil's surgical EGF. At z=1, 1+A(2x)=A'(x), hence it is Hadamard's unrestricted EGF. A direct integer block composition evaluation gives:
```json
{"5":{"total":"120","surgical":"120","hist":["120"]},"6":{"total":"4320","surgical":"2880","hist":["2880","1440"]},"7":{"total":"124320","surgical":"58800","hist":["58800","50400","15120"]},"8":{"total":"3709440","surgical":"1290240","hist":["1290240","1424640","806400","188160"]},"9":{"total":"130338432","surgical":"33691392","hist":["33691392","42094080","34836480","16450560","3265920"]},"10":{"total":"6191700480","surgical":"1182021120","hist":["1182021120","1479421440","1669248000","1249920000","520128000","90961920"]},"11":{"total":"487526181120","surgical":"69754291200","hist":["69754291200","71876851200","110125128960","120921292800","80658547200","29591654400","4598415360"]},"12":{"total":"78430596710400","surgical":"9079310592000","hist":["9079310592000","6033145282560","12519185817600","18939375544320","17870591692800","10248164720640","3287015424000","453807636480"]}}
```

## Rare-component CLT with missing variance
Condition on the three-bad class and let n tend to infinity. The two-marked-block versus ordinary giant distinction is important. In the unique largest block shell of size n−4, coarse order must be 5 and all other blocks singleton. Exactly 2(n)_5*2^binom(n−4,2) boards have the giant in a marked block, versus 2(n)_4*2^binom(n−4,2) in an ordinary block. Thus their relative weights are w=(n−4)/(n−3) and 1−w. Conditional D laws in these two cases are Binomial(n−5,1/2) and point mass at 0, respectively. The rest of the full EGF has relative mass O(n 2^−n) by the giant-block estimate below. So the exact conditional D law is within O(n2^−n) total variation of this mixture.

Consequently E D=(n−5)w/2+O(n²2^−n)=(n−6)/2+1/(n−3)+O(n²2^−n), and
Var(D)=w(n−5)/4+w(1−w)(n−5)^2/4+O(n³2^−n)~n/2.
Nevertheless (D−E D)/√n converges weakly to Normal(0,1/4), NOT Normal(0,1/2). The small mass ~1/n on the unmarked giant, at distance ~n/2 from the mean, disappears from the weak limit while carrying half of the leading variance. This is a precise rare-event obstruction to inferring typical fluctuations from the second moment.

Giant bound: for fixed k>=4 and n>2k, the contribution with unique giant n−k is exactly
2(n)_(k+1)2^binom(n−k,2)[x^(k−2)] A' A²/(1−A²)
+ (n)_k 2^binom(n−k,2)[x^(k−3)] A'^2 2A/(1−A²)^2.
This follows by differentiating the marked and ordinary factors separately. In particular the k=5 layer is (8(n)_6+10(n)_5)2^binom(n−5,2). For larger k≤n/2, a coarse upper bound is (k+1)^2 n² binom(n,k) max(1,k)^k 2^(binom(n−k,2)+binom(k,2)): choose giant, ordered remaining blocks, marks, and orientations. Relative to all tournaments this is bounded by poly(n,k)n^k k^k 2^(-k(n−k)). For k≥6 up to sqrt(n), the ratio to the leading k=4 count is O(poly(n)2^(-2n+o(n))), while sqrt(n)<k≤n/2 has superlinear negative exponent. If largest block≤n/2, the internal orientation count is at most 2^(n²/4) and ordered partitions and marks contribute at most 2^O(n log n), negligible. Thus the asserted O(n 2^−n) relative remainder follows from k=5.

## Independent forward replay
Enumerated ALL contiguous labeled block templates at n=5..9, every allowed positive odd coarse order, every composition with specified singleton, all internal orientations and all choices u,v. For each constructed parent and every deletion, computed H1 over GF(2) as cycle-space dimension (n−1)(n−2)/2 minus rank of the boundaries of all transitive triples. Every parent H1=0; exactly the three named cards had dimension one and all others zero. Counts of templates (not total labelings): 1,12,117,1296,20793, total 22219. This confirms sufficiency on a substantially larger finite bank, not necessity or torsion in all orders.

Three archive lenses: [score-return circle](https://github.com/eliottcassidy2000/math/blob/cb648f61698f5e6b1bd303088244598ca12c708f/07-reflections/why-pi.md) distinguishes aggregate and marked quantities; [reverse-Markov max-gap](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) emphasizes rare-event tails; [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) suggests the exact marked-degree decomposition. No Hamilton-extremal theorem follows.
