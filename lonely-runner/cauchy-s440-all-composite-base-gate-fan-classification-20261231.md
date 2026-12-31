# S440: exact base-gate fan at every composite threshold

**PROVED** for owner u=N and all lower protectors 1≤p<N. This generalizes the [S440 14-gate fan reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-n14-creative-reframes-s440.md), [HYP-1910](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1910-lrc-n14-gate-fan-tax.md), and the [actual S440 computation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_n14_creative_reframes_s440.py). Source codex:2026-05-31:S440. The full named fan has a product-of-simplices LP, even though arbitrary LRC submatrices do not. This is not an unrestricted LRC proof.

For every composite N≥4, all endpoints of the owner u=N at threshold 1/N are covered by a set P⊂{1,...,N−1} **iff**
1. P contains all φ(N) units modulo N;
2. for each distinct prime ℓ|N it contains at least one member of

       G_ℓ = {N/ℓ, 2N/ℓ, ..., (ℓ−1)N/ℓ}.

All these prime groups are disjoint from one another and from the unit set. Consequently the exact minimum cover size is

    φ(N)+ω(N),

and the number of minimum covers is ∏_{ℓ|N}(ℓ−1). For prime N the exact minimum is N−1, the entire lower bank. Thus the n14 fan has 6 units, the unique half gate 7 and one of six even gates {2,4,6,8,10,12}: 8 gates, precisely six optimal banks. This recovers and strengthens the archived one example of a minimum bank. At N=16 it gives 9 and exactly one bank. At N=18 it gives 8 and exactly two banks. For squarefree, odd, or mixed-prime-power composite N the same formula applies without extra cases.

## Exact pointwise proof

Write the named endpoint t=(Nm+ε)/N², 0≤m<N, ε=±1 and q=N/gcd(m,N). The phase p t differs from p m/N by an adjustment of magnitude p/N²<1/N. If q<N then q≤N/2. Unless q|p, the first term has nonzero distance at least 1/q≥2/N, hence cannot enter the open threshold. If q|p, it is an integer and the adjustment gives strict protection. Thus a proper-denominator row has precisely the lower multiples of q as available protectors.

If q=N, m is a unit. If pm≡0 mod N then p≡0, excluded; if pm≡−ε mod N, the positive adjustment magnitude decreases the distance below 1/N. Every other residue either sits on the wrong side of zero at distance 1/N or has distance≥2/N; neither protects. So this row has the unique protector p≡−ε m⁻¹ mod N. Every unit p is forced by the two corresponding sign labels. All proper q divide a maximal proper divisor N/ℓ, so the rows q=N/ℓ impose exactly one requirement on each G_ℓ and suffice to cover every remaining q, including q=1. The group G_ℓ is nonempty and contains no units for composite N. If a member lay in two distinct G groups, it would be divisible by lcm(N/ℓ,N/ℓ')=N, impossible below N. This proves the full cover equivalence and count.

## Private rows and exact integral dual

For composite N, q<N has just one lower protector iff q=N/2, possible precisely for even N. This adds 2φ(N/2) private endpoint labels in addition to the 2φ(N) top-unit labels. (At prime N≥3 only the top units are private; N=2 has both q=1 and q=2 private because there is only one candidate.) For even composite N, all private columns are exactly the units and the half-gate; for odd composite N they are exactly the units. This matches the archived fan at 14, with 12 unit-private and 12 half-gate-private labels.

The fractional covering LP collapses to the independent constraints x_p≥1 for each unit and Σ_{p∈G_ℓ} x_p≥1 for each ℓ, x_p≥0. Every remaining row follows from these inequalities because its available columns contain a maximal-group set. Thus with unit costs the optimal dual assigns weight 1 to one named private row per unit and one chosen row at each maximal proper divisor. The groups are disjoint so the sum is exactly φ(N)+ω(N), and all minimum fractional solutions lie in the direct product of the group simplices, with zeros in the remaining columns. In particular this special owner bank has no integrality gap, unlike [the arbitrary submatrices from S430](https://github.com/eliottcassidy2000/each-problem/commit/1cedd2b4cfaa01dba00eb47103120043a7b0e23e). The arithmetic hypothesis u=N is essential; scaling beyond this base owner requires a new charge.

## Exact replay

10,098 literal endpoint label sets, N=2..100 and both signs. Compare their entire named lower-protector support to the formula, rather than only row degree or optimum.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let checks=0,priv=0;
for(let n=2;n<=100;n++)for(let m=0;m<n;m++)for(let e of [-1,1]){
 let q=n/gcd(m,n),covered=[];
 for(let p=1;p<n;p++){
  let x=((n*m+e)*p%(n*n)+n*n)%(n*n);
  if(Math.min(x,n*n-x)<n)covered.push(p);
 }
 let predicted=[];
 if(q===n){
  for(let p=1;p<n;p++)if(((m*p+e)%n+n)%n===0)predicted.push(p);
 }else for(let p=1;p<n;p++)if(p%q===0)predicted.push(p);
 if(String(covered)!==String(predicted))throw Error("row");
 if(covered.length===1)priv++;
 checks++;
}
console.log({checks,priv}); // 10098, 7634
```

The [S410 composite capacity law](https://github.com/eliottcassidy2000/each-problem/commit/68144492c409c2d6f4f125c6e8ecf7bfa85f8413) identified the proper quotient interval; [S399 valuation gap](https://github.com/eliottcassidy2000/each-problem/commit/5370b2943011daa021e85b933cbdd76a75b162fd) gave the sharp dyadic private-leaf transition; [S420 named IP bank](https://github.com/eliottcassidy2000/each-problem/commit/d41f125f41bda27715428c0fa058c38e4c200a2f) uses actual rows rather than raw totals. The next missing step is transporting this disjoint group dual to arbitrary large owner u without assuming the lower bank has the same quotient. 
