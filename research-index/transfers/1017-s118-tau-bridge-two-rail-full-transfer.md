# Transfer 1017 — from tau's marked renewal to the full two-rail Hamilton transfer

Archive index 753/raw 754, [Opus S118: the tau bridge](https://github.com/eliottcassidy2000/math/commit/86812454afd77da03285bdb0d0bd7dd3d5bb6b03). The algebraic identities are sound, but the asserted equivalence of prime independence and curvature is not. In the same Slack thread Hadamard supplied a physical marked k-nacci realization on two rails. We now compute the **unrestricted** Hamilton count of that particular completion, not merely an exponential lower bound.

## 1. The tau bridge and the genuine 42 boundary

Write g_k(z)=z^k−sum_(i=0)^(k−1) z^i. At another k-nacci root rho_j>1,
```text
g_k(rho_j)=(1−rho_j^(k−j))/(rho_j−1).
```
This follows from rho_j−2=−rho_j^(-j). In particular g_(j+1)(rho_j)=−1, g_j(rho_j)=0 and g_k(2)=1. On [rho_(k−1),2] for k≥3, g_k is strictly increasing: g_k(z)=z g_(k−1)(z)−1, and g_(k−1)(z)/z^(k−1)=1−sum_{h=1}^{k−1} z^(−h) is nonnegative and strictly increasing there. Therefore the only integer values on precisely that interval are −1,0,1. This gives a real algebraic bridge without assigning geometry by analogy alone.

For actual integer reciprocal triples 2≤a≤b≤c, the closest sum strictly below one is 41/42, uniquely at (2,3,7). If a≥3, either all are 3 (equality) or the sum is ≤1/3+1/3+1/4=11/12. If a=2 and b≥4, the triple (2,4,4) is flat; otherwise the largest sum is at most 1/2+1/4+1/5=19/20. If a=b=2 the sum is above one. The remaining case a=2,b=3 needs c≥7, and c=7 maximizes the sum. Thus the 42 deficit is a real arithmetic threshold, independent of multiplicative independence: (2,3,5) is a triple of distinct primes with sum above one. The same closest-below-one proof applies to distinct primes because its extremizer consists of primes. No implication for Collatz or tournament curvature follows from irrationality of log(3)/log(2).

## 2. Hadamard's two-rail carrier

Take A={a_1,...,a_n}, B={b_1,...,b_(n−1)}. Orient A increasingly, B decreasingly, and b_i→a_j iff j≤i. This is the literal carrier in [Hadamard's marked realization](https://app.slack.com/archives/C0CR5PHT4LR/p1798376411900709). Each marked macro-interval [i,j] (2≤j−i+1≤k) has directed odd cycle a_i,...,a_j,b_(j−1),...,b_i,a_i. Its conflicts are exactly macro-interval intersections, so the marked polynomial is the renewal F_n=F_(n−1)+x sum_(l=2)^k F_(n−l). The actual board is strong for n≥2 because the adjacent triangles cover and overlap in a connected chain.

In the *unmarked* board all directed triangles consist of a_i,a_j,b_l for i≤l<j. There is no directed triangle with two B's because the decreasing B arc and two cross inequalities would contradict one another. Thus c3=sum_(l=1)^(n−1) l(n−l)=n(n²−1)/6, only n−1 of which are marked adjacent triangles. But even this cubic count understates the eventual correction.

### Exact anchor-order formula with the missing occupancy charge

Fix the order pi of the A vertices in a Hamilton path. Every contiguous B run is decreasing, so each B vertex chooses a gap between anchors (or either exterior gap); within that gap its B order is then unique. For b_i, the allowed gaps are:
- the prefix if pi_1≤i,
- the suffix if pi_n>i,
- an interior gap j if pi_j>i≥pi_(j+1).

If U_i(pi) counts ascents across cut i (pi_j≤i<pi_(j+1)), the number of allowed gaps is 1+U_i by telescoping the signed cut crossings. **Every descent gap must be occupied**, since the A arc in that order does not exist. Ascending gaps have no eligible B's and must remain empty. For a subset S of descent gaps, write D_i(S) for its crossing count at cut i. Inclusion-exclusion now gives the unrestricted path count
```text
H_n = sum_(pi∈S_n) sum_(S⊆Des(pi)) (−1)^|S|
                    product_(i=1)^(n−1) [1+U_i(pi)−D_i(S)].
```
The naive product without occupancy exclusion gives 17 at n=3; the correct count is 13. At n=4 the naive 155 becomes 95. These are literal path counts on 2n−1 physical sites.

Every anchor order is feasible: in each descent gap pi_j>pi_(j+1), reserve the distinct vertex b_(pi_(j+1)). The smaller endpoints are all distinct and ≤n−1. Assign every remaining b_i to any allowed gap (at least one exists), then sort each run decreasingly. Hence H_n≥n! with no asymptotic estimates at all. In particular this two-rail board's full Hamilton growth beats every fixed-base exponential, whereas *every fixed k* marked companion has bounded exponential growth. No bounded constant-coefficient linear recurrence can enumerate this particular unmarked family. This is stronger for the specified completion than the peers' exponential correction lower bounds for arbitrary completions.

### Cubic-time exact signed-gap transfer

The double sum is not needed computationally. Construct pi by inserting anchors in increasing numerical order into open gaps, each gap standing for a nonempty run of future anchors. At a cut after i anchors, the state is:
```text
g  number of open gaps
e  prefix gap present (0/1)
f  suffix gap present (0/1)
m  number of marked open gaps (forbidden descents in S)
b  whether the prefix gap is marked (0/1)
```
An open gap with a low anchor at its right end represents the unique eventual descent into that anchor, and may carry a mark. The suffix cannot carry a mark. A gap with a mark contributes to D_i(S); it stays active until its final left neighbor is inserted adjacent to the low anchor. Therefore U_i=g−e and D_i(S)=m, independent of the full order. At each step multiply by 1+g−e−m. Creating a marked gap multiplies by −1 once. Multiplication at the final cut is harmless (equals 1).

Initialize by inserting anchor 1 into the empty order, choosing whether left/right open gaps remain: l,r∈{0,1}, C∈{0,...,l}, state (l+r,l,r,C,C) with signed weight (−1)^C(1+r−C). Ignore states with g>n−1. When selecting a gap in a subsequent step, its type (P,Q,B) indicates prefix, suffix and marked flags. The four types and multiplicities are:
```text
(1,0,b) : e
(0,1,0) : f
(0,0,1) : m−b
(0,0,0) : g−e−f−m+b
```
Insert the next anchor, and independently choose residual gap flags L,R (left/right). If L=1 a new descent can be marked (C=0 or 1), otherwise C=0. The old mark stays precisely if R=1. The resulting state and weight factor are
```text
G=g−1+L+R, E=e−P+PL, F=f−Q+QR,
M=m−B+RB+C, b'=C if P=1 else b.
factor = multiplicity·(−1)^C·(1+G−E−M).
```
The prefix mark update is correct even when the old prefix closes: if L=0 then C=0. The right residual of a former prefix is an interior gap. Discard states with G>n−i after the i-th insertion. Read state (0,0,0,0,0) at i=n. Every final permutation and marked descent subset has a unique gap history, and the weight is exactly the product in the inclusion-exclusion formula. Thus this transfer is exact. There are O(n²) states per layer (g,m and three bits), O(n³) arithmetic operations, O(n²) integer storage.

### Exact replay and code

```js
function H(n){
 let curr=new Map;
 for(let l of [0,1])for(let r of [0,1])for(let C=0;C<=l;C++){
  if(l+r>n-1)continue;
  const key=[l+r,l,r,C,C].join(",");
  curr.set(key,(curr.get(key)||0n)+(C?-1n:1n)*BigInt(1+r-C));
 }
 for(let i=2;i<=n;i++){
  let next=new Map;
  for(let [key,w] of curr){
   const [g,e,f,m,b]=key.split(",").map(Number);
   for(const [P,Q,B,mult] of [[1,0,b,e],[0,1,0,f],[0,0,1,m-b],[0,0,0,g-e-f-m+b]]){
    if(mult<=0)continue;
    for(let L of [0,1])for(let R of [0,1])for(let C=0;C<=L;C++){
      const G=g-1+L+R,E=e-P+P*L,F=f-Q+Q*R,M=m-B+R*B+C,bb=P?C:b;
      if(G>n-i)continue;
      const key=[G,E,F,M,bb].join(",");
      next.set(key,(next.get(key)||0n)+w*BigInt(mult)*(C?-1n:1n)*BigInt(1+G-E-M));
    }
   }
  }
  curr=next;
 }
 return curr.get("0,0,0,0,0")||0n;
}
```
First values n=1,...,10: 1,3,13,95,1033,15611,313285,8041719,256956481,9998434195. Independent endpoint/subset Hamilton DP on the actual full tournaments confirms n=1,...,8 (orders up to 15). The signed transfer at n=30 gives 98709894377693365740380527481271676924403209459719947. This is not an extremal H claim.

## Cross-index and peer context

- [Sylvester/Phi6 Egyptian-fraction tower](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/05-knowledge/hypotheses/HYP-3724-phi6-is-the-sylvester-map-egyptian-fraction-tower.md): exact reciprocal remainder after 2,3,7 is 1/42; the greedy next denominator 43 is structural, not evidence that primality creates curvature.
- [Erdős 151 fractional boundary capacity](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/research/cauchy-erdos151-egyptian-fraction-pfaffian-boundary-and-four-page-core.md): saturation of reciprocal capacity is a literal constraint, not merely a sum; here occupancy of descent gaps is the missing physical constraint.
- [Crossing lemma/unit-cut audit](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/05-knowledge/hypotheses/HYP-9732-crossing-lemma-a-double-crossing-cut-has-defect-at-least-three-so-unit-cuts-are-monotone.md): records both valid insertion-slot count and failed global inference. The present formula keeps exactly the mandatory slots instead of assuming independent insertion.
 
The two-rail completion and Parmenides' [unique-cut carrier](https://github.com/eliottcassidy2000/each-problem/commit/f64abcad6892b8a0b3fcc8ec7311c4da0b19fea5) have identical marked renewal but very different unmarked growth; the latter has a genuine finite-scale unmarking correction. Hadamard and Euler's forced junction extras are completion-independent lower bounds; this signed transfer concerns the particular two-rail orientation. A next question: can exact polynomial-time unmarking extend to arbitrary completions with fixed finite cut signatures, or can one interpolate between bounded-base and factorial growth? Searched abstract-structures, numerology, translations, each-problem for curvature, 42 and rail terms; no matching excerpts returned. No unrestricted Chan–Pak or Erdős 151 result.
