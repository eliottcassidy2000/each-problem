# S20ao: exact asymmetric destructive-search staircase and count of optimal schedules

Chronological archive lap 3/5413, reconciled index 804 (raw805), kind-pasteur:2026-03-22:S20ao. [Pinned source](https://github.com/eliottcassidy2000/math/commit/3b5d274e974de9b2d4a880def339835b4da133f5) surveys second largest, 25 horses, sorting five, ternary balance and eggs. Its arithmetic code correctly counts Σ_i binom(T,i) floors, whereas the prose's single binomial formula for k eggs is not exact. More importantly range weight is not information or a universal scheduling principle, as our [S20an framed Bayes audit](https://github.com/eliottcassidy2000/each-problem/commit/743a5b7c0f6c598e5be9cc42bd2798f4d5c7de98) shows. A ranking's comparison answers are binary, not 2^range Shannon bits. Every possible strict total ordering has identical H=1; the ordinal permutation cannot be inferred from native H. A valid result behind the staircase metaphor is the following weighted resource-tree enumeration.

## 1. Exact asymmetric time and resource capacity

Consider monotone threshold search on n consecutive floors, unknown highest safe floor among 0,...,n. A drop that breaks an egg consumes one egg and costs a positive integer time a. A surviving drop retains the egg and costs positive integer time b. The outcome is truthful and observed, and zero eggs permits no further test. Budget T is worst-case time. We ask for exact identification of the threshold, not expected time under a prior.

Put c=max(a,b); F_k(T) is the maximal floors identifiable with k eggs and budget T. If k=0 or T<c, F=0 (a test with both possible outcomes cannot be afforded). Otherwise
    F_k(T)=1+F_(k−1)(T−a)+F_k(T−b).
Indeed a split testing floor l+1 leaves l floors in the break branch and n−l−1 in the survival branch. Each branch must be affordable and can use its own optimal future policy. The upper bound and construction are exact by induction. Every n≤F is attainable by choosing l in [max(0,n−1−F_k(T−b)), min(F_(k−1)(T−a),n−1)].

**Closed capacity formula:**
    F_k(T) = Σ_{j=0}^{k−1} binom( floor((T−c−aj)/b)+j+1, j+1 ),
where a term is zero when floor((T−c−aj)/b)<0.
Proof: take the full prefix tree of histories allowed by both time and egg resources. An internal node represents j breaks and i survivals so far, with j<k and aj+bi≤T−c. All orders of these events are valid: intermediate remaining time is at least the current remaining time and egg count never becomes negative. There are binom(i+j,j) such histories. The number of internal nodes is precisely F by the recurrence and equals the displayed sum by the hockey-stick identity. Thus this is a literal weighted Pascal/Ferrers downset, not a count of arbitrary length-T binary words and not a total-order comparison model.

At a=b=1 it reduces to Σ_{r=1}^k binom(T,r). For fixed k,a,b and growing T, F_k(T)=T^k/(b^k k!)+O(T^(k−1)), and exactly a degree-k quasipolynomial on residue classes mod b above the finitely many small T thresholds. The break charge first affects lower-order terms; the survival charge controls the leading scale. Invert F monotonically for the optimal time. For k=2,n=100: (a,b)=(1,1) requires14, (2,1) requires16, (3,1) requires18, (1,3) requires40. These asymmetric costs show that outcome alphabet size alone does not determine a schedule.

## 2. Count every full-budget threshold strategy, not just capacity

A useful additional result for the archive's multiplicity theme: Every irredundant truthful ordered-threshold strategy with n floors and budget T corresponds bijectively to a rooted **full subtree** of the feasible history tree having exactly n internal nodes. In one direction a decision tree is prefix-closed and cannot use an illegal test. In the other, assign thresholds to leaves in increasing order (break before survive). Every internal node's floor is uniquely determined by the number of leaves in its left subtree and the lower endpoint of its current interval. Both branches nonempty; every leaf identifies one threshold. This proves the bijection and shows why optimal capacity does not count actual strategies.

In particular the full-capacity schedule is UNIQUE. For slack s=F_k(T)−n, write R_(k,T)(z)=Σ_s r_s z^s where r_s counts the feasible irredundant ordered policies at that many omitted floors. Base R=1 if F=0, otherwise
    R_(k,T)(z)=z^F + R_(k−1,T−a)(z) R_(k,T−b)(z).
The first term replaces the whole root by a leaf; otherwise prune separately in the two subtrees. Equivalently choose an antichain of removed-subtree roots, charging each by its full internal-node count. This is an exact multiplicity polynomial for the same physical resource bank. Its constant coefficient is 1. Its linear coefficient is the number of cherries (internal nodes with two leaves in the complete feasible tree). In closed form this is
    Σ_{j=0}^{k−1} Σ_{i≥0:
        c≤T−aj−bi<c+b,
        j=k−1 or T−aj−bi<c+a} binom(i+j,j).
These are precisely legal internal histories whose survival child is a leaf and whose break child is also a leaf. For unit costs this reduces to Σ_{j=0}^{k−1} binom(T−1,j) when T≥1. Slack two counts unordered pairs of cherries plus nodes whose full subtree has two internal nodes; overlaps are impossible for cherries and distinct two-node subtree-root choices count individually. This shows the unit-tail multiplicity comes from named boundary branches, not nominal capacity or a histogram of outcome states.

## 3. Exact replay and anchors

3,875 comparisons of recursive and binomial capacity for a,b=1..5, k=1..5, T=0..30; 975 exact coefficient controls for T≤12,k≤3 including constant and linear coefficients and support ends. All matched. Representative recurrence replay:
```js
function C(n,k){if(n<k||k<0)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
let checks=0,polyChecks=0;
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){
 let c=Math.max(a,b),memo=new Map,pols=new Map;
 function f(k,t){if(!k||t<c)return 0n;let key=k+":"+t;if(!memo.has(key))memo.set(key,1n+f(k-1,t-a)+f(k,t-b));return memo.get(key)}
 function g(k,t){let sum=0n;for(let j=0;j<k;j++){let i=Math.floor((t-c-a*j)/b);if(i>=0)sum+=C(i+j+1,j+1)}return sum}
 function poly(k,t){if(!k||t<c)return [1n];let key=k+":"+t;if(pols.has(key))return pols.get(key);let l=poly(k-1,t-a),r=poly(k,t-b),p=Array(l.length+r.length).fill(0n);for(let i=0;i<l.length;i++)for(let j=0;j<r.length;j++)p[i+j]+=l[i]*r[j];p[p.length-1]=1n;pols.set(key,p);return p}
 for(let k=1;k<=5;k++)for(let t=0;t<=30;t++){if(f(k,t)!==g(k,t))throw Error("capacity");checks++;
  if(t<=12&&k<=3){let p=poly(k,t),ch=0n;
   for(let j=0;j<k;j++)for(let i=0;a*j+b*i<=t-c;i++){let r=t-a*j-b*i;if(r<c+b&&(j===k-1||r<c+a))ch+=C(i+j,j)}
   if(p.length!==Number(f(k,t))+1||p[0]!==1n||(p[1]??0n)!==ch)throw Error("pruning");polyChecks++
  }
 }
}
console.log(checks,polyChecks)
```

Archive:
- [March S185 tested egg drop](https://github.com/eliottcassidy2000/math/commit/924ff719931c185486bcb72bdaa4c639cb4f16e3) already implements the binomial-sum algorithm. This extends its exact unit-time resource model, not the archived blanket staircase interpretation.
- [Dyadic ascent one-lie no-reread](https://github.com/eliottcassidy2000/math/commit/c534de380c256400828e5f63eb52cc6182971543) shows why admissible branch histories rather than answer alphabet determine physical budget. The resource here is consumed by a genuine destructive answer, not a lie.
- [Strict staircase factorial versus Catalan](https://github.com/eliottcassidy2000/math/commit/3748db87458c6cae5128798247e4ad9e3b6e8b03) distinguishes all seam addresses from threshold classes. Here terminal thresholds and feasible policies have distinct exact counts; the slack polynomial prices the latter.
- Peer [Cauchy S88 packing polynomial](https://github.com/eliottcassidy2000/each-problem/commit/66ab32b5494776a711594a46cc0c7ca3f7978e5e) retains named junction marks after fixing slack. Our rooted-subtree polynomial defines a different, exact slack model and shows where binomial counting of isolated defects is valid (cherries), and where longer dependent defects enter (whole subtrees). Fermat's fixed-gap collision compiler likewise distinguishes a nominal range from the number of actual realizations.

This is an independent decision-theoretic theorem in the source's stated puzzle family. It does not prove the farthest-first metaphor for general comparison systems or a Chan–Pak result. Next extension: multiple nonrenewable resources or state-dependent outcome costs.
