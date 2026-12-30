# Half-turn tournament clocks: exact pointwise minimum at the AP

Source [Oracle S24](https://github.com/eliottcassidy2000/math/commit/28c41a051291df75e01e9c9652b0a7cbc3e94983) conjectures the consecutive speeds make the minimal clock and describes Hamilton count as a monotone bunching/loneliness meter. The first observation has a rigorous stronger pointwise theorem; the second is false even along one primitive clock.

## Exact crossing multiplicity

Let distinct integer speeds s_0<...<s_(n−1), with observer if desired translated to speed zero. Use the strict phase comparator, oriented by the sign of sin(2π(s_j−s_i)t); either convention gives the same crossings. At a reduced rational time t=a/q, an arc flips across t iff q divides 2(s_j−s_i). Put r=q/gcd(q,2) and let b_j count the speeds in residue class j mod r. The number of simultaneously flipping named arcs is exactly

    F_S(a/q) = sum_(j mod r) binom(b_j,2).

Every such zero is a simple sign crossing because the speeds are distinct. No other arc flips. The strict half-turn relation at the wall itself may be undefined on these edges; a multi-flip event is not intrinsically one edge of the one-arc metagraph.

Among all distributions of n speeds into r residues, the above convex sum is minimized by balanced occupancies. Write n=kr+h, 0≤h<r. Its minimum is r binom(k,2)+hk. Consecutive speeds have those occupancies modulo EVERY r. Therefore the AP simultaneously minimizes the number of physical arc flips at **every rational time**, not just the sum. Collision flips separately have count sum mod q binom(b_j,2); for even q the antipodal count is F minus that count, while for odd q all flips are collisions. The AP minimizes collision count too, but not necessarily the antipodal difference alone.

If r≤n−1 then F≥1 by pigeonhole, so every clock contains all reduced denominators q with q/gcd(q,2)≤n−1. For a consecutive AP these are exactly the denominators of event times. Equivalently the set consists of the doubling preimages of the Farey residues of orders 1,...,n−1. Counting times on [0,1), the AP has exactly

    C_min(n)=2 sum_(d=1)^(n−1) φ(d)

distinct walls, hence the same number of open circle cells. This is inclusion-minimal, not merely a cardinality comparison. Equality holds **only for consecutive integral speeds up to translation**: if their diameter V exceeds n−1, then the extreme pair flips at 1/(2V), a denominator not in the AP clock. The original weak minimum conjecture is therefore a sharp all-order theorem in literal time, not a count of distinct quotient states.

The total physical flip count is

    F_total = 2 sum_(i<j)(s_j−s_i)
            = 2 sum_(i=1)^(n−1) i(n−i)(s_i−s_(i−1))
            ≥ n(n²−1)/3.

Equality again requires every gap one. For n=5 this gives 12 distinct walls (2(1+1+2+2)) and 40 physical flips, so several events necessarily contain multiple arcs. If diameter is exactly n (one missing integer) the distinct wall count increases by exactly 2φ(n): the only potentially new event denominators divide 2n, and outside the mandatory bank these are 2n and, for odd n, n. The extreme difference n ensures both are present as appropriate. We do not claim this diameter-n gain is the global second smallest for all n.

## Hamilton count is not even a monotone loneliness observable on one clock

For distinct non-antipodal points, the strict half-turn board is transitive iff the points lie in an open semicircle: a gap >1/2 yields a linear order with all arcs forward; otherwise every consecutive clockwise arc exists and forms a directed Hamilton cycle. A tournament has H=1 iff transitive: if it contains a directed triangle, its three cyclic orders extend by standard path insertion to three distinct Hamilton paths. Thus the source's transitive/semicircle statement is sound in strict chambers.

But H does not measure the observer's gap monotonically. Here is one primitive bank (observer 0): speeds 54,724; 25,791; 98,127; 106,339 (gcd 1), in that order. The following exact charts are all strict:

| t | residues with observer | observer minimum gap | H |
|---|---|---|---:|
|1/17|0,1,2,3,4|1/17|1|
|1/19|0,4,8,11,15|4/19|15|
|1/23|0,7,8,9,10|7/23|1|
|1/29|0,1,10,20,25|1/29|9|

Increasing gap from 1/17 to 4/19 increases H, whereas increasing it from 4/19 to 7/23 decreases H. The same H=1 has unlike gap values. CRT allows independently prescribed finite strict charts at coprime time denominators, so this is not just a plotting artifact. It is consistent with the [prior arbitrary denominator blindness theorem](https://github.com/eliottcassidy2000/each-problem/commit/a696d0573271162a05bc8fef3ca54126fb2a73dd), which keeps the marked shape while changing arithmetical witness cost.

Exact subset DP for the four charts:
```js
const V=[0,54724,25791,98127,106339];
function H(q){
 let p=V.map(x=>x%q),n=p.length,full=(1<<n)-1;
 let dp=Array.from({length:1<<n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)dp[1<<i][i]=1;
 for(let mask=1;mask<=full;mask++)for(let i=0;i<n;i++)if(dp[mask][i])
  for(let j=0;j<n;j++)if(!(mask&(1<<j))){
   let d=(p[j]-p[i]+q)%q;
   if(d>0&&2*d<q)dp[mask|1<<j][j]+=dp[mask][i];
  }
 return dp[full].reduce((a,b)=>a+b,0);
}
console.log([17,19,23,29].map(H)); // [1,15,1,9]
```

Three niche lenses: [CRT section labels](https://github.com/eliottcassidy2000/math/commit/53a5268c6589f105c523e8479e3aad4d4f0014b6) retain residue occupancy; [first-return localization](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) distinguishes named wall from quotient return; [common-phase ramp trace](https://github.com/eliottcassidy2000/math/commit/b8b539c576bca7f39d38ee44676fc87d7772d331) retains the joint phase. The [median-switch Johnson wall theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/3c0aa5810b14f62748a5dee776857002b65719dc) exhibits a complementary generic exchange wall; the integer-speed clock here instead has compelled simultaneous batches, with exact multiplicities. This resolves the minimal event clock, not the general lonely-runner conjecture or minimum number of different metagraph classes visited.
