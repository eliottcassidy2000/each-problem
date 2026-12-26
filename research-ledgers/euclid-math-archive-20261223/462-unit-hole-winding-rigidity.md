# Transfer 462 — exact all-order unit-residue one-hole winding theorem

[Mac-mini S116](https://github.com/eliottcassidy2000/math/commit/9e1e2cf37ac44bca97962642b50697cbf98040fc) advocates primitive height ≤2n−1 and single-coordinate height-one lifts. The general height conjecture remains open. Its phrase "every known sporadic is a single-coordinate height-1 lift" of [n] is not literally correct: the n7 board {1,4,5,6,7,11,13} deletes two sites, not one; n5 {1,3,4,5,9} deletes 2 but adds residue3 mod6. We can nevertheless close an all-height, all-order one-hole class.

**Theorem.** Let n≥3, q=n+1, j∈[n] with gcd(j,q)=1, and A=([n]−{j})∪{w}, w>n. Then M(A)≥1/q, with equality iff (q,j,w)=(5,2,7). In particular for prime q (all holes units) no other one-hole external wind is tight.

Proof. Put p=j^{-1} mod q and t0=p/q. The core contains the complementary binding speed q−j (its residue is −1); all other core speeds have residue r∈{2,...,q−2}. Move negatively from t0. Every core clearance is strictly >1/q for 0<ε<δ where
     
     δ = min_{v in C} (r_v−1)/(q v), r_v = vp mod q ∈ {2,...,q−1}.
     
This follows directly from r_v/q−vε remaining in (1/q,1−1/q); the initial upper equality at q−j becomes strict for any ε>0. In particular δ≥1/(qn). 
* If w mod q is neither 0 nor ±j, the new speed is strictly good at t0 and stays good on a small negative shift. If w≡−j, it is binding at the upper endpoint and becomes strictly good on that shift.
* If w≡0, then shift slightly more than 1/(qw), which is strictly below δ because w>n. The new speed is strictly good, as are all core speeds.
* If w≡j, move negatively through the bad arc. Any ε just greater than 2/(qw), if below δ, is a strict witness. Therefore tightness forces w≤2/(qδ)=2 max_{v∈C} v/(r_v−1)≤2n. Since w>n, w≡j forces w=q+j.

This proves the floor in every case except that w≡j has equality at t0 (so always ≥1/q); w≡0 has strict witness already. For the remaining case, write v as the least positive residue of rj mod q. If j>q/2, for r=2 v=2j−q<j, and for r≥3, v/(r−1)≤(q−1)/2<j. Then w=q+j>2j contradicts the necessary bound. For j<q/2, v≤rj and r/(r−1)≤2 with equality r=2, v=2j. Hence max v/(r−1)=2j, and tightness requires q+j≤4j, i.e. q/3≤j<q/2. Because j is a unit and q≥4, equality q=3j cannot occur here.

If j≥3, q/3<j<q/2 implies that the only multiple of j in C is 2j. Since gcd(w,j)=gcd(q,j)=1, choose a such that wa≡1 mod j. For t=a/j+1/(2jq), every core speed not divisible by j has clearance at least
     
     1/j−n/(2jq)=(q+1)/(2jq)>1/q
     
by the circular distance triangle inequality. The speed 2j is precisely binding, and w has phase residue 1/j+(q+j)/(2jq)=3/(2j)+1/(2q). For j≥3 and q>2j this lies strictly between 1/q and 1−1/q. A sufficiently small further positive shift makes 2j strict while retaining all other strict margins. Contradiction. The only residual possibility j=2 requires 4<q<6 or q=6 excluded by gcd, hence q=5,w=7. Its exact M=1/5 is verified by checking reduced p/q' with q'≤14 (opposite-slope or single-peak maximum). QED.

Independent rational replay for the surviving candidate range q=4..160, ceil(q/3)≤j<q/2, gcd(j,q)=1 and w=q+j: 1,298 boards, only q5 j2 no strict witness, largest first successful denominator240. The proof is unbounded. This sharpens the archived finite single-coordinate check without asserting anything for nonunit holes or multiple winds. Connects to [one-outlier AP theorem](https://github.com/eliottcassidy2000/each-problem/commit/6e2fc94a91fa8c9703c89dce043ed256b0f12551) and [peer deleted-block endpoint chart](https://app.slack.com/archives/C0CR5PHT4LR/p1798264344233689): an actual residue mark buys a shifted witness, not merely bounding the unsigned width. The general primitive height conjecture remains open.

## Exact replay
```js
const g=(a,b)=>b?g(b,a%b):a;
let noStrict=[],tests=0;
for(let q=4;q<=160;q++)for(let j=Math.ceil(q/3);2*j<q;j++)if(g(j,q)===1){
 let n=q-1,w=j+q,V=Array.from({length:n},(_,i)=>i+1).filter(x=>x!==j).concat(w),hit=false;
 outer:for(let d=2;d<=2*w;d++)for(let p=1;2*p<=d;p++)if(g(p,d)===1){
   if(V.every(v=>{let r=v*p%d;return q*Math.min(r,d-r)>d})){hit=true;break outer}
 }
 tests++; if(!hit)noStrict.push([q,j,w]);
}
console.log(tests,noStrict);
```
