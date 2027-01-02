# Sharp first-nonhook positivity at packing one; large-module deletion for all fixed two-row depths

2027-01-02. Extend the [unused-support tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798895894118529?thread_ts=1797987000.299619&cid=C0CR5PHT4LR), the [reciprocal slot deletion proof](https://github.com/eliottcassidy2000/math/blob/1271e653b7f3369476ee48217bc8c6060d9ba812/research/tournament-two-row-schur-positivity-by-reciprocal-slot-deletion.md) and the peer's subsequent 34-site packing-two cutoff. The subject is the actual Redei–Berge symmetric function U_T, using its odd-cycle pack expansion.

## Exact result at packing at most one

For every tournament T with maximum triangle packing <=1, the first nonhook Schur coefficient [s_(n-2,2)] U_T (n>=4) is strictly positive at n>=7, and is at least n(n-3)/2 at n>=8. The minimum over this class is exactly -2,-5,-9,12 at n=4,5,6,7 respectively; at every n>=8 it is n(n-3)/2 (transitive witness). This is an all-order statement on this packing stratum, with finite symbolic-kernel replay plus an unbounded deletion argument.

By the specialization formula [Grinberg–Stanley Theorem 1.39](https://arxiv.org/pdf/2307.05569#page=14), the first coefficient is
```
n(n-3)/2 + sum_(nonempty packs P) 2^|P| u(P)(u(P)-3)/2.
```
At packing one the nonempty packs are single odd cycles. The only negative unused sizes are 1 and 2, each with tariff -1 after removing the factor 2.

### A deletion bound that closes unbounded clone heights

If a fixed transitive module has size t>=7 in a packing-one tournament, every negative cycle uses at least five of its vertices, in a single run (otherwise two disjoint directed cycles could be split off). Remove four arbitrary module vertices in this run, leaving it nonempty. Uniform contacts and the increasing internal order preserve directedness, and removing four preserves length parity; at least three cycle vertices remain. At least binom(5,4)=5 distinct positive targets result from each negative cycle. If u=1 originally, the target u=5 has tariff 5, and at most binom(5,4)=5 reverse choices. If u=2, target u=6 has tariff9 and at most binom(6,4)=15 reverse choices. The reverse insertion into the module's single run is unique. Weighted double counting therefore pays for each negative layer separately, leaving the empty-pack contribution intact. Other positive layers only help.

The same argument applies to any apex tournament n>=10: the cycle's increasing chain path has at least n-u-3>=5 interior vertices between its two endpoint contacts. Keep both endpoints and remove four interior vertices. Reverse insertion is unique after fixing the four omitted sites. Thus the infinite one-apex word family also has a finite negative-test range.

### Exact finite replay

For an apex, use the entire binary word w on n-1 ordered sites (we do not force strong connectivity; ordinal padding is included). For every i<j with w_i=0,w_j=1, the directed odd cycles select any even subset of the j-i-1 interior sites. Each subset of size h contributes (n-3-h)(n-6-h) to the first coefficient. Enumerating all words through n=9 gives minima for nontrivial apex boards at n=4..9:
```
-2, -3, -1, 14, 30, 45.
```
For no-apex packing one, exactly one nontrivial strongly connected component (all cycles lie in it), with arbitrary ordinal singleton padding. The [11-site classification](https://github.com/eliottcassidy2000/each-problem/commit/92449a16ab806b9ee3445e8dbabdf333747c6d39) leaves 273 eligible symbolic inflation patterns. By the deletion bound only sizes 1..6 matter; at most three labels are inflatable. Also padding of at least 3 makes every nonempty pack nonnegative directly. So enumerate 3,833 assignments and three padding sizes 0,1,2 (11,499 exact rows), not a cutoff on ambient tournament order.

For each quotient directed simple cycle C, convolve the binomial coefficient vectors (0,binom(t_i,1),...,binom(t_i,t_i)) for i in C. The coefficient at odd used size h counts literal odd lifts; multiply by (n-h)(n-h-3) and by the number of directed quotient cycles on that support. This is exact via the safe-clone theorem. Minima (including padding) are -5,-9,12,80,223,585 at n=5..10; all n>=8 in this finite bank are >=n(n-3)/2. The negative histogram is order5: -3 (16 rows), -5 (3 rows); order6: -3 (36 rows), -9 (14 rows). Rows are anchored template-weight records, not isomorphism counts. The witness words, with marked triangle 0->1->2->0 and outside bit j indicating mark j->site, are [3,4] at n5 (regular five), [1,6,2] at n6, and [1,3,6,2] at n7, all sizes1 and no padding. All minima in the first paragraph follow by the two branches plus transitive boards.

Replay the finite no-apex calculation by replacing the polynomial-expansion loop in the linked 11-site note with the following exact evaluator, enumerating t_i in {2,...,6} on each safe inflated subset and t_i=1 otherwise:
```js
function coefficient(t,cycles){
 // cycles is a list of [quotientCycleVertexIds,multiplicity] with no repeats
 // in the vertex list, from the exact anchored directed simple cycle search.
 let n=t.reduce((a,b)=>a+b),v=[0,0,0];
 for(let p=0;p<3;p++)v[p]=(n+p)*(n+p-3)/2;
 for(let [ids,k] of cycles){
  let A=[1];
  for(let i of ids){let B=Array(A.length+t[i]).fill(0),b=1;
   for(let h=1;h<=t[i];h++){b=b*(t[i]-h+1)/h;
    for(let j=0;j<A.length;j++)B[j+h]+=b*A[j]}
   A=B;
  }
  for(let h=1;h<A.length;h+=2)for(let p=0;p<3;p++){
   let u=n+p-h;v[p]+=k*A[h]*u*(u-3);
  }
 }return v;
}
```
For the apex finite branch enumerate all binary words of length n-1, with n=4..9; initialize n(n-3)/2 and add the pair/inner-binomial formula above. The empty (transitive) case is immediate.

## General fixed two-row depth with a large module

For any fixed packing r and j>=2, if there is a sufficiently large transitive module, then [s_(n-j,j)]U_T >= binom(n,j)-binom(n,j-1), independently of order or robustness. In a pack P the coefficient tariff is the sum of binom(u,j-l)-binom(u,j-l-1) over subpacks of total length l<=j. It is nonnegative when u>=2j-1, and its possible negative magnitude at u<=2j-2 is bounded by
```
D=2^r binom(2j-2,j-1).
```
Choose an even deletion size h=2j. Every pack of unused u<=2j-2 uses at least t-(2j-2) sites of the named module, in at most r runs over ALL its cycles (split multiple runs into disjoint cycles as in the robust kernel proof). If the longest run has length >=m>h, remove h of its vertices while retaining its other sites. This produces a pack of equal weight 2^|P|, unused u+h>=2j, and positive tariff at least 1 (the empty-subpack term is positive). Distinct removals give distinct target packs. For reverse moves there are at most r binom(u+h,h) choices: choose removed module sites and choose one of at most r remaining runs into which they were inserted, with increasing order unique. Different original unused sizes send to different target layers. Thus the sufficient finite choice
```
binom(m,h) >= D r binom(4j-2,h),   t >= r(m-1)+2j-1
```
pays for all negative contributions using only the designated large module. This is a deliberately conservative all-j bound. For packing-robust boards the bounded quotient then reduces possible negativity for any fixed j to a finite core and height bank. In particular it is not necessary to enumerate arbitrarily long robust boards. General feedback words can have no large module, so the slot argument is complementary.

## Packing-two cross-check

An independent exact variant of the reciprocal slot proof gives the same cutoff n>=34 as the contemporary peer result. For n>=37 it is enough to use X=n-3s-r. The ratios W_(u+2)/W_u are bounded below by (X-u)^2/[s^2(u+2)(u+1)] for negative layers and their successive images. The u=1 layer is paid by 5 W5, the u=2 layer by 2 W4 whenever X>=2+ceil(s sqrt(6)), since (X-1)(X-3)>=sqrt(24)s^2. With s<=6,r<=2 this holds at n>=37. For n=34,35,36, the same argument already works if s<=5; at s=6 retain the actual number k of cycles (k=1 or2, parity k==n-u mod2) and actual b=sum b_i of marked contacts, with s-u<=b<=s. An exact lower ratio in this fixed stratum is the minimum over positive b_i, odd l_i>=3 with b_i<=l_i, sum b_i=b, sum l_i=n-u, of
```
sum_i binom(max(0,l_i-3b_i),2)/b_i / [b binom(u+2,2)].
```
It uses the peer pair-deletion weight divided additionally by b, invariant under every deletion. Iterating up to four two-site deletions and summing their positive tariffs, the minimum payment per unit negative mass over all k,b,u is respectively 105107/87480, 21791/14580, 48895/26244 for n=34,35,36. All exceed one. At n=33 this particular bound fails (2419/3240), not a counterexample. This independently agrees with the peer's separate layer minima; it does not assert sharpness at packing two.

Three archive lenses: [named complementary cycle weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [degree-sensitive finite detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), and [marked shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). These are scoped Schur coefficient results and not unrestricted Chan–Pak coverage.
