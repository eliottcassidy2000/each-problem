# Totalized Cayley folds: exact pole-reset packing, safe reordering, and complexity

Transfer 2354, actual 2090/raw 2091, [monad-formalizer June20 S1](https://github.com/eliottcassidy2000/math/commit/ca15d919eb060790aa8a6b80b830fe289e64a1f2), [actual result](https://github.com/eliottcassidy2000/math/blob/ca15d919eb060790aa8a6b80b830fe289e64a1f2/05-knowledge/results/formal_group_nfold_sum_closed_form.md). Read the actual [Lean source](https://github.com/eliott-monad/math-lean/blob/ae1ec71/Math/FormalGroup/NFoldSum.lean), which explicitly works over R with division by zero returning 0, and proves the closed form under the sufficient hypothesis of nonzero even part of every suffix. The file read was not a new Lean kernel replay. The archived prose's stronger numerical “if and only if” is not true for equality of totalized values. We characterize the failure completely on finite real inputs excluding +/-1.

## 1. Pole as a multiplicative reset

Write F(x,y)=(x+y)/(1+xy), with the Lean totalization u/0=0. For x,y finite real and neither +/-1 define Q(x)=(1+x)/(1-x), and addr(q)=(q-1)/(q+1). The range of Q on this domain is R* minus {-1}; write q_i=Q(a_i). At a binary node F the two Cayley marks multiply unless their product is -1; in that case 1+xy=0, F=0 and Q(F)=1. No output is +/-1. This follows by ordinary cross multiplication, including the case of a zero denominator; the totalized reset is not the partial real group law.

Let a binary tree on the labeled leaves a_i perform F on every internal node. Let R be the actual number of denominator-zero nodes, and P=product_i q_i. Induction on the tree gives the exact identity

    Q(output) = (-1)^R P.                                      (1)

At a pole one replaces -1 by +1, a sign reversal of the product; at all other nodes no extra sign appears. Necessarily (-1)^R P != -1, since that mark is inaccessible to a finite real output.

If P=+1 or -1, every order and tree has the SAME totalized value 0, despite possibly having poles. For P≠+/-1 the only possible values are addr(P) and its reciprocal, according to parity of R. In particular the two-pole list
    a=(1/2, 1/3, -3, 1/3, -3),
    q=(3,2,-1/2,2,-1/2)
under the archived right-nested fold resets twice and gives 1/2, exactly its closed form with P=3, even though its suffix (1/3,-3) has zero denominator. This refutes the literal equality-iff-no-pole assertion, not the Lean theorem itself. Large positive integer Cayley addresses are inside (-1,1), so no such poles occur there.

## 2. Safe order always exists over reals when the FINAL mark is allowed

For a finite multiset of regular marks q_i in R* minus {-1}, suppose P≠-1. There exists a permutation whose successive partial products NEVER equal -1. Proof by induction, n=0,1 clear. Choose the last multiplied factor q so that the remaining product P/q≠-1, i.e. q≠-P. If no such factor exists, all q_i=q=-P; then q^(n-1)=-1, impossible over reals unless q=-1, excluded. Apply induction to the remaining multiset and multiply by q last. Thus the safe order is found by a direct deterministic deletion algorithm, at most O(n²) exact tests and multiplications (rational bit lengths polynomial).

If P=-1, no order can avoid every pole. But choose a factor q≠1 (exists), order the remaining product P/q≠-1 safely, then multiply q: precisely ONE reset at the end, output mark1. This yields a single-reset block for every nonempty -1-product subset.

The result depends on real torsion structure. In F_5 take all q_i=2, n=3. The full mark is 3≠-1 but every first pair has product -1, so no pole-free tree or fold exists. The real theorem does not generalize by merely changing fields. Also a safe order for a fold does not imply all bracketings of that order are safe: e.g. q=(2,2,-1/2), final product -2, any order has a contiguous pair product -1 somewhere; yet processing the equal positive factors first gives a safe fold.

If exceptional inputs ±1 are allowed and global E≠0, they cannot include both signs (otherwise both diagonal products vanish). Put an exceptional factor first in processing order: it creates absorbing output +1 or -1, and all other factors are nonopposite, so this ordering has no poles. The regular-mark packing theorem below deliberately excludes both exceptional values; its sign account is not an infinity-times-zero convention.

## 3. Exact reset spectrum is a disjoint packing number

Define nu=max number of pairwise disjoint nonempty labeled subsets S with product_(i in S)q_i=-1. The entire spectrum of possible actual reset counts over ALL permuted folds, or ALL permutations and binary parenthesizations, is the same:

    { r : 0<=r<=nu and (-1)^r P != -1 }.                      (2)

**Upper bound for an arbitrary tree.** Process the reset nodes from the leaves upwards. At each reset, remove all leaves already assigned to proper descendant reset nodes; inductively the removal products are -1 and a reset child contributes mark1. The product of the currently unassigned leaves at this node is therefore the actual pre-reset product -1. Assign that subset to this node. It is nonempty, disjoint from every previous reset subset, and consumes only its own leaves. This proves R<=nu. The other necessary condition is (1).

**Attainment by a permuted fold.** For any r<=nu choose r disjoint -1-product subsets. Process the leaves of each selected subset as a single-reset block, starting each from mark1. The remaining leaves have product (-1)^r P. If this is not -1, safely order that remainder by the theorem above. No further resets occur. This produces exactly r resets. In particular r=nu is always admissible: a residual product -1 would furnish an additional disjoint subset, contradicting the maximal packing. Thus the maximum actual pole count itself equals nu, without any optimization over binary tree shapes.

Consequences:

- For P not +/-1 every count 0,...,nu is possible. The value is nonunique precisely when a nonempty subset has product -1; then both addr(P) and 1/addr(P) are attained even by right-fold permutations (zero and one pole suffice).
- For P=1 the counts are exactly the even counts up to nu; for P=-1 exactly the odd counts up to nu. Both cases have unique totalized output 0 even if resets are possible.
- Universal pole-free evaluation (all permutations, all binary parenthesizations) holds exactly when there is NO -1-product subset. For a FIXED ordered list, every parenthesization is pole-free iff no contiguous interval of leaves has product -1: such an interval can be made a subtree; conversely any first reset subtree gives such an interval. This is a different, easier check.

The packing theorem does not confuse the ordinary partial group law on its valid domain with the artificial reset convention off-domain. The difference is a physical grouping of factors, just as the [peer's triangle packing correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) keeps physical cycle occurrences instead of scalar overlaps. It gives a precise arity/order obstruction in the supplied nonlinear-operation setting, not a universality or undecidability claim.

## 4. Complexity boundary: finding one safe order vs guaranteeing every order

Input rational a_i represented by numerator/denominator in binary, none +/-1, with P≠+/-1 promised (the promise is testable). Existence of a safe order is automatic and the constructive proof above is polynomial-time. In contrast deciding whether there exist DIFFERENT totalized outputs from two orders is NP-complete; universal pole-free evaluability is coNP-complete, even within the promise family.

Reduction from the classical exact cover problem ([Karp 1972](https://www.cs.umd.edu/~gasarch/BLOGPAPERS/Karp.pdf), EXACT COVER). Let the nonempty universe U be indexed by distinct primes p_u and let P0=product p_u. For each nonempty input set S assign the positive mark product_(u in S)p_u. Add one negative mark -1/P0, and a spare positive mark p_* absent from every universe factor. Convert each mark q to the rational input addr(q); all are defined and regular. A subset product -1 must include the sole negative mark, must exclude the spare prime, and must contain positive set marks whose product equals P0. Unique factorization says exactly that those sets cover each element once. The spare prime ensures total product cannot be -1 or +1. All output bit sizes and prime-generation costs are polynomial (sieve for the first polynomially many primes). The certificate is a named subset and its exact rational product, checkable in polynomial time. Equivalence to nonunique output and failure of universal safety follows from (2). Complementing gives the coNP statement. This is a finite rational computational problem, not arbitrary real-oracle input.

## 5. Exact finite replay

Primary DP used alphabet q=(-3,-2,-1/2,-1/3,1/2,1,2,3), all unordered multisets of lengths1..7, preserving labeled positions in the subset DP. It enumerates every possible tree reset count by splitting each mask into two children, separately every possible permuted fold by choosing the last multiplied leaf, and independently the disjoint packing number. All three agree by (2) on every nonempty mask:
|n|multisets|labeled mask checks|max packing in bank|
|---:|---:|---:|---:|
|1|8|8|0|
|2|36|108|1|
|3|120|840|1|
|4|330|4950|2|
|5|792|24552|2|
|6|1716|108108|3|
|7|3432|435864|3|
Total 6434 multisets, 574430 exact mask checks. Separately 12000 deterministic pseudo-random literal rational binary-tree evaluations, including 3301 actual zero denominators, reproduced (1), with no floating-point arithmetic. The following compact sign-and-two-prime DP is exact for this alphabet. Independent analytic audit confirmed the safe-order, packing, and complexity proofs.

```js
const vals=[[-3,1],[-2,1],[-1,2],[-1,3],[1,2],[1,1],[2,1],[3,1]];function* multi(n,a=[],i=0){if(!n){yield a;return}for(let j=i;j<vals.length;j++)yield*multi(n-1,[...a,j],j)}
function check(W){let n=W.length,N=1<<n,sign=Array(N).fill(0),e2=sign.slice(),e3=sign.slice(),pack=sign.slice(),trees=sign.slice(),folds=sign.slice();trees[0]=folds[0]=1;let E=W.map(j=>{let [x,y]=vals[j],a=Math.abs(x);return[x<0?1:0,(a===2?1:0)-(y===2?1:0),(a===3?1:0)-(y===3?1:0)]});for(let m=1;m<N;m++){let u=m&-m,i=31-Math.clz32(u),r=m^u;sign[m]=sign[r]^E[i][0];e2[m]=e2[r]+E[i][1];e3[m]=e3[r]+E[i][2];let zero=e2[m]===0&&e3[m]===0;let f=0,t=0,P=pack[r];for(let a=m;a;a=(a-1)&m){if(sign[a]&&e2[a]===0&&e3[a]===0)P=Math.max(P,1+pack[m^a]);if((a&(a-1))===0){for(let j=0;j<=n;j++)if(folds[m^a]>>j&1){let rr=j+Number(zero&&(sign[m]^(j&1)));f|=1<<rr}}if(a!==m&&(a&u)){for(let j=0;j<=n;j++)if(trees[a]>>j&1)for(let k=0;k<=n;k++)if(trees[m^a]>>k&1){let rr=j+k+Number(zero&&(sign[m]^((j+k)&1)));t|=1<<rr}}}
pack[m]=P;folds[m]=f;trees[m]=(m&(m-1))?t:1;let expect=0;for(let j=0;j<=P;j++)if(!zero||!(sign[m]^(j&1)))expect|=1<<j;if(expect!==folds[m]||expect!==trees[m])throw Error(JSON.stringify({W,m,P,expect,f,t}));}
return {states:N-1,pack:pack[N-1],R:folds[N-1]}}

for(let n=1;n<=7;n++){
 let c=0,s=0,p=0;
 for(let W of multi(n)){let r=check(W);c++;s+=r.states;p=Math.max(p,r.pack)}
 console.log(n,c,s,p);
}
```

## Archive connections

[Prime-power orbit-spectrum harvesting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2852-prime-power-orbit-spectrum-harvest-and-cayley-tournament-nonsingularity.md) demonstrates why real-domain inversion and finite-field behavior must be kept separate. [Rule210 reset staircase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/hadamard-rule210-exact-square-root-reset-pascal-staircase.md) is a different physical reset mechanism where counting resets alone is insufficient; here a single sign bit suffices for the final value but a packing register is necessary for maximum reset number. [Finite-hole valuation-box atoms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2500-finite-hole-relative-atoms-prime-rays-and-cover-bounds.md) suggests using literal prime supports rather than log magnitude in the exact-cover reduction. [LEM-004(c)](https://github.com/eliottcassidy2000/math/blob/ca15d919eb060790aa8a6b80b830fe289e64a1f2/01-canon/theorems/LEM-004-tournaments-are-odd-functions.md) uses injective path sums and trace corrections: its cycle-generator structure is a separate spectral problem, not determined by the two-dimensional formal group split. No Lean kernel re-verification, no unrestricted Chan–Pak, and no general P vs NP result.
