# Transfer 622 — kps S26 crosses the unshifted eight-star wall by a primitive boundary (logical 2904)

Source: [actual LRCStarSafe.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCStarSafe.lean), source receipt [S26](https://github.com/eliottcassidy2000/math/commit/32f01b2914c58367fdd86a41d7ebf1d780c5da70). The full circle has exact singles 1/7 and center/leaf pairs 1/49. Its modular star lemma for arbitrary phases has positive bound only for at most seven labels. For eight labels the combinatorial bound is zero. The zero-phase physical arithmetic has an additional obstruction to equality.

## Theorem (unshifted odd-q star)
Let q≥3 be odd, C>0 a multiple of q, and let w_1,...,w_q>0 be integers each coprime to q. Set V=max(C,w_i). Then the (q+1) runners have strict common clearance greater than 1/(2q) on a set of circle measure at least 1/(2q V²). In particular the eight-runner block with a 7-divisible center and seven nonmultiple leaves has positive safe measure at 1/14, even when the source's star bound is exactly zero. This is an unconditional scoped measure result, not a general LRC14 theorem.

**Proof.** Let A_v={t:||v t||<1/(2q)} and B=the complement of A_C. Translation by 1/q preserves A_C, and the q shifted leaf phases run through all q increments j/q in some order. Apart from walls exactly one of these shifts places a given leaf in danger. Thus μ(B∩A_w)=μ(B)/q=(q−1)/q². For N(t)=Σ_i 1_A_(w_i)(t), its integral on B is exactly μ(B). Consequently
 μ(B∩{N=0}) = ∫_B (N−1)_+.
If μ(B∩{N=0})=0, N=1 almost everywhere on B. We exhibit a violation.

- Equal leaf speeds cause a positive-measure double overlap on B by the exact pair relation.
- If C>W=max leaf speed, just to the right of t=1/(2qC) every leaf remains in danger and C is strictly safe. Their intersection is open and nonempty.
- Otherwise W>C (equality is excluded by coprimality). Write C=q m and N0=2W/g, g=gcd(m,2W), so N0>2q. Pick a unit u modulo N0 with folded fraction >1/(2q); explicitly u=(N0−1)/2 if N0 odd, N0/2−1 if N0≡0 mod4, or N0/2−2 if N0≡2 mod4. The last case has N0≥10. Each is coprime to N0 and at least N0/6. Since m/g is a unit mod N0 and reduction U(2W)→U(N0) is onto, choose r a unit mod 2W with (m/g)r≡u mod N0. By CRT with gcd(2W,2q)=2 choose n≡r mod 2W, n≡1 mod 2q. At t*=n/(2qW) mod1 the largest leaf is on its danger wall, and ||Ct*||=||u/N0||>1/(2q). Also n coprime to 2qW, so this wall's reduced denominator is exactly 2qW. No smaller leaf can have a wall there (their denominators are at most 2q w<2qW). The largest leaf is unique by the first case. Hence in a neighborhood contained in B, N jumps by one; it cannot be 1 on both sides. At least one adjacent interval has positive measure with N≠1.

This contradicts equality and yields positive strict safe measure after removing finitely many walls. Distinct walls, including 0 and 1, are separated by at least 1/(2q V²): their differences have denominator dividing 2q ab with a,b≤V. Any positive-measure safe component contains an entire open wall cell. This proves the quantitative lower bound.

The endpoint step is arithmetic, not a heuristic gain from more pair credit. It specifically requires zero phases: for arbitrary phases the seven leaves may be identical speeds with phases j/7, tiling the circle almost everywhere; then no positive-measure strict safe set exists. So the source's arbitrary-phase modular core cannot have its bound extended purely by star inequalities. Also for q=7 the theorem covers eight labels only; the other five in the 13-speed target are not accounted for.

### Exact primitive-wall diagnostic
The existence proof is independent of the following check of 4,541 triples q,W,C (odd q 3,5,7,9,11, W≤120).
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let n=0;
for(let q of [3,5,7,9,11])for(let W=1;W<=120;W++)if(gcd(W,q)===1)
for(let C=q;C<W;C+=q){
 let ok=false;
 for(let j=0;j<W;j++){
  let a=2*q*j+1;if(gcd(a,W)!==1)continue;
  let d=2*q*W,r=C*a%d;if(2*q*Math.min(r,d-r)>d){ok=true;break}
 }
 if(!ok)throw Error([q,W,C]);n++
}
console.log(n)
```

Three archive lenses: [oriented block shuffle fibers](https://github.com/eliottcassidy2000/math/commit/d1060649fc18cde951d480c5a8f62e1e398fdda3) illustrate how local legal choices constrain a joint partition; [dyadic norm torus odd girth](https://github.com/eliottcassidy2000/math/commit/96ae08da9cb52def75b801d17f7f3baef5a841da) separates a residue obstruction from an actual geometric cycle; [endpoint bunching tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) separates positive and negative occupancy tails. [Cauchy's strict open-arc compiler](https://github.com/eliottcassidy2000/each-problem/commit/0f4b6cdf8cf99dda199b7962ad295ac90f6bf64d) prices cover by strict endpoint coverage; this theorem proves a specific arithmetic cover is impossible even modulo null sets. No new Lean replay.
