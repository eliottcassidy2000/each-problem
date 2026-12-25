# Degree-57 Moore rigidity through change-cover 272 by discounted partial-star recovery

25 Dec 2026. Strengthens [cover262](https://github.com/eliottcassidy2000/each-problem/commit/5b320e9fd75a43e9a33fdaa6762a69ac9505cb90). For two actual degree-57 diameter-two Moore graphs on the same 3250 labels, any change-cover C of size c≤272 yields an isomorphism supported on C and at most FIVE named outside sites. This is conditional on actual Moore axioms, not an existence/nonexistence or rank-only theorem. The new two ingredients are complete recovery from a long *partial* feasible star under a discounted budget, and Jensen's bound on the physical number of retained outside rows.

## 1. Large rows, original budget, three ordinary passes
For c≤262 the previous theorem already applies. Assume 263≤c≤272. Use the shared outside incidence Gram and exhaust relative singleton banks as in the earlier theorem. Original remaining-centre row-size excess budget is ≤c−58≤214. Define X as original outside rows of size ≥48; six such rows would use at least 6·48−15=273 distinct C sites, impossible. Hence t=|X|≤5. Retained residual rows start at size ≤47.

Use the exact [feasible-star nonstar bound K](https://github.com/eliottcassidy2000/each-problem/commit/56a018dc0d9ab28fdd30195534cfdefc9a021e9a) with budget214. Its ordinary seed threshold H=max(K(s,j)+1,floor(214/(j−1))+1) and row cap floor((c+5)/(59−H)) give:
    s47, j6, K51, H52 -> s39;
    s39, j6, K44, H45 -> s19;
    s19, j6, K37, H43 -> s17.
Use the common deterministic recovery and exhaustion algorithm at each pass.

## 2. Discount budget by actual omitted incidences, without assuming they are known
A residual centre v has z=d_X(v) omitted neighbours. Each consumes at least46 units in its original excess budget. Thus its retained full star is feasible for the smaller budget B_z=214−46z; z=5 is impossible since B_z<0. We need not know z or align omitted incidences in advance.

**Partial-star completion lemma.** For any budget B≥0 visible from the common Gram, any clique L of retained rows feasible at B with a seed of size≤j and cardinality >K_B(s,j) is a true star in BOTH graphs, by the earlier nonstar bound. If |L|>s as well, then its entire retained star is recovered in both graphs by adjoining all rows meeting every row in L. Indeed, a row not incident to the star centre meets different members of L at distinct sites (otherwise two rows of L share the centre and that site). It could therefore meet at most its size≤s members, impossible. This proves complete named cross recovery even when the other graph's full star is not feasible at budget B. The identical completed row set names a unique centre in both, and does not presume agreement of discarded incidences.

Now exhaust every such certified completion for each B_z and the displayed j below, along with singleton banks; residual row size remains ≤17. Define H_z=max(K_(B_z)(17,j)+1,floor(B_z/(j−1))+1,18). If a centre has at least H_z retained neighbours, its actual full star is feasible at B_z and has a seed of size≤j (otherwise its budget is exceeded). The partial-star lemma recovers it. Hence at termination h'_v≤H_z−1 and
    d_C(v)≥58−H_z−z.
The exact table is
| z | B_z | j | K | H_z | lower d_C |
|---:|---:|---:|---:|---:|---:|
|0|214|6|37|43|15|
|1|168|6|33|34|23|
|2|122|5|26|31|25|
|3|76|5|21|22|33|
|4|30|3|18|19|35|
Thus every unresolved centre satisfies the single inequality d_C(v)≥15+5 d_X(v), a much stronger statement than pricing omitted rows only negatively. The crucial distinction: the smaller-budget clique identifies a partial star and then a separate physical size condition recovers the whole column; we do not presume full-star feasibility at the other graph.

## 3. At most five unresolved centres via two physical Jensen bounds
Let R0 be the residual centre labels, r=|R0|, S=Σ d_C(v), Z=Σ d_X(v), all computed in either one actual graph. Then S≥15r+5Z and Z≤r+binom(5,2)=r+10. Every nonzero retained outside row has at least two R0 incidences. Let E be total of these incidences, E=57r−S−Z. There are at most 3250−263=2987 available retained outside rows (using 2987 rather than actual smaller value weakens the bound). Internal common-neighbour pairs contribute at least (S²/272−S)/2. Outside retained rows contribute both E/2 by the no-singleton condition and (E²/2987−E)/2 by Jensen. Each R0 pair counts at most once, so
    r(r−1)≥S²/272−S+max(E,E²/2987−E).
Ignoring the quadratic outside bound and minimizing S²/272−2S gives the prior r(57−r)≤272+10; 6≤r≤51 already impossible.

For r≥52 the right side is increasing in S≥15r+5Z: on the E-linear branch its derivative is 2S/272−2>0; on the E-quadratic branch it is 2S/272−2E/2987>0 since E≤42r. Therefore lower bound by setting S=15r+5Z, E=42r−6Z (positive since Z≤r+10). At this substitution the right side is increasing in Z≥0: derivatives on the two branches are 10S/272−11>0 and 10S/272+1−12E/2987>0 respectively. So its minimum is at Z=0. It would require
    r(r−1)≥(15r)²/272−15r+max(42r,(42r)²/2987−42r).
Exact integer scan 52≤r≤272 shows the right side exceeds the left throughout (minimal rational excess >491, at r=142). Hence r≤5. All these pair bounds refer to physical sites, not averaged model incidences.

## 4. Finish by same-sign matching with the sharp endpoint union charge
As in cover262, relabel B on C by the recovered columns and arbitrarily match the ≤5 residual columns. For a same-sign changed internal edge u,v with both endpoints resolved, the mixed Moore identity in the appropriate actual graph gives
    d_C(u)+d_C(v)≥57−d_X(u)−d_X(v)−d_R0(v).
If seven disjoint edges of a common sign exist, sum over their 14 endpoints and 7 distinguished v endpoints, charging actual incidences. The two deferred banks X,R0 cost at most 14+10 and 7+10 respectively. Thus Σ d_C≥358.

The sharp upper bound for 14 named endpoints U is c+84. Proof: let h endpoints have an internal neighbour in U, so the union of their C-neighbour sets misses ≥14−h labels of U. Adjacent pairs have *zero* common neighbours, and there are at least h/2 adjacent pairs. Therefore the sum is at most c−14+h+binom(14,2)−h/2≤c+84≤356. Contradiction. Seven disjoint changes of either sign impossible; maximal matching in resolved changed internal edges has ≤12 members. Its endpoints and X,R0 form a change cover of at most 24+5+5=34. Apply the established [small-cover ≤56 isomorphism theorem](https://github.com/eliottcassidy2000/each-problem/commit/c2ca663c1e2ae40fea740a9e7fc63ba8ebc039cf) and compose with the original relabeling. Support is within C∪X.

## Arithmetic replay
```js
function K(s,j,d){let q=0;for(let k=2;k<=Math.min(s,j);k++)for(let a=1;a<s;a++)for(let b=1;b<=a;b++){let R=d-(k-2)-a*(b-1);if(R<0)continue;let B=a===1?(k-1)*b:Math.min((k-1)*b,Math.floor(R/(a-1)));if(B>=b)q=Math.max(q,1+a+B)}return q}
let tab=[[0,6,37,43],[1,6,33,34],[2,5,26,31],[3,5,21,22],[4,3,18,19]];
for(let [z,j,k,h] of tab){let d=214-46*z;if(K(17,j,d)!==k||Math.max(k+1,Math.floor(d/(j-1))+1,18)!==h||58-h-z<15+5*z)throw Error("discount")}
for(let [s,k,h] of [[47,51,52],[39,44,45],[19,37,43]])if(K(s,6,214)!==k||Math.max(k+1,Math.floor(214/5)+1)!==h)throw Error("ordinary");
for(let r=52;r<=272;r++){let S=15*r,E=42*r,C=272,M=2987;
 let linear=(S*S-C*S+C*E-C*r*(r-1))*M;
 let quadratic=(S*S-C*S-C*E-C*r*(r-1))*M+C*E*E;
 if(Math.max(linear,quadratic)<=0)throw Error("large r")
}
```

Three archive lenses: [rooted live incidence banks](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [four-step named support overlap](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), and [named independent-index argument](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0) motivate separately charging visible and deferred incidences. Next frontier is c=273, where a sixth large row can exist at the previous cutoff. No unrestricted Moore-57 proof.
