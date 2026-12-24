# S188 — Infinite exact collision of the full ET/Henselian unit zipper

Named rotation 2373; [S188 source](https://github.com/eliottcassidy2000/math/commit/c315b73a24231a892891e63c46d1f08c59452384), HYP-3024/LTI-171. It reports 0 mixed-route fibers for the Henselian unit splitter on the bounded target word MFCMMCCFFFCCC. Here is an explicit, infinite **boundary/open counterfamily to extending that splitter to all heights**, EVEN retaining the local denominator-unit and excess residues derived from exact M. This refutes a proposed quotient theorem, not the lonely runner conjecture.

## 1. The two rows

Let AP={1,...,13}, and V_K={1,...,12,13K} with K≥2. Define M(V)=max_t min_{v∈V}||vt||. Then

    M(AP)=1/14;
    M(V_K)=K/(13K+1) >1/14.

The second formula is also consistent with the [S55 full one-AP-replacement classifier](https://github.com/eliottcassidy2000/each-problem/commit/47ebed7ac501b52bc526d026dc36f6ba4164981f), but we prove it directly below. Both rows have q_threshold=14 under the literal source definition (“first denominator with no multiple”). V_K has all divisors 2..13 represented, and no multiple14 if K≡1 mod14. AP is a boundary-only row, V_K is strictly open by continuity.

**Small concrete collision within our prescribed congruence family:**

    K = 216973
    w = 13K = 2820649
    V_K = {1,2,...,12,2820649}
    M = 216973/2820650
    e = 14·216973−2820650 = 216972.

Both rows have automatic word MFCMMCCFFFCCC. The binary expansion of w is 1010110000101000101001, so it is neither fibbinary nor Moser (adjacent ones, hence also a one on an odd position). The target word and both terminal flags match AP exactly.

## 2. Self-contained exact maximin

AP bound: the 14 points 0,t,...,13t on the unit circle have some circular gap ≤1/14, hence some nonzero difference at speed ≤13 has distance ≤1/14. Equality at t=1/14.

For V_K put ρ=K/(13K+1). At t=ρ, every at for 1≤a≤12 lies in [ρ,1−ρ], since 13ρ<1; and 13Kt=K−ρ has distance ρ. So M≥ρ.

Conversely a time with all first 12 distances >ρ must lie between two consecutive reduced Farey fractions a/b<c/d of order 12, outside their ρ/b and ρ/d danger arcs. The gap between Farey neighbors is 1/(bd), so a remaining open interval requires b+d<1/ρ=13+1/K. By Farey adjacency b+d≥13; hence b+d=13. The mediant p/13 lies between them. The uncovered interval is contained in

    p/13 − (1/13−ρ)/b < t < p/13 + (1/13−ρ)/d.

Its distance from p/13 is less than (1/13−ρ)=1/[13(13K+1)]. Consequently ||13Kt||≤|13K(t−p/13)|<K/(13K+1)=ρ. Every strict-core time is blocked by the actual tail, proving M≤ρ. Both estimates are exact for every K≥2, no asymptotic step.

## 3. Full Hensel/ET key collision, not just raw residues

Use

    Q=lcm(14,27,41,4,9,49,2,6,42)=216972=4·27·49·41.

For every K≡1 mod Q the speed 13K is congruent to 13 modulo every ET modulus 14,27,41 and all p(p−1) for p=2,3,7. Hence the multiset residues, exact L1 buckets, and ALL six low-frequency trigonometric values (before rounding) are identical. For A_S(x)=Σ x^v on F_p^*, the value depends only on exponents mod p−1 and derivative additionally on v mod p. So every root/simple/singular/unit-count coordinate agrees.

The source's Henselian unit rule also includes local_denominator_unit(M,p)=(valuation of denominator, valuation of numerator, denominator mod p² if a unit else 0, Farey excess mod p²). Here M(V_K)=K/(13K+1) in lowest terms, and K≡1 mod p² for every p=2,3,7. Thus numerator is p-adic unit, denominator congruent 14 mod p² so its valuation and unit residue exactly match AP (valuation1 at p2,p7; unit 5 mod9 at p3). The Farey excess is K−1≡0 mod p², identical to AP's e=0. This uses the source's actual excess definition N·numerator−denominator, not a guessed feature.

For the explicit K=216973, the exact FULL local Henselian rule for both rows is:
|p|simple|singular|exponent count vector|local denominator/excess tuple|
|---:|---:|---:|---|---|
|2|0|0|(13)|(1,0,0,0)|
|3|0|0|(6,7)|(0,0,5,0)|
|7|0|0|(2,3,2,2,2,2)|(1,0,0,0)|

For an infinite family with the same automatic flags, take K=1+4Qj, j≥1. Since 4Q is divisible by16, w≡13 mod16 and its two highest bits in the low nibble are adjacent ones. Automatic word and terminal flags agree for every j, not merely a random subset. All other equality arguments hold for this progression. Thus **both henselian_unit_zipper and et_hensel_unit_zipper as defined in S188 have an infinite mixed boundary/open fiber on the very target word**. The zero mixed-route count in the finite bank is not a theorem at unbounded height.

The source's final q_unit_excess_rule DOES distinguish this pair, because exclass directly uses sign(14M.num−M.den), precisely the boundary/open property sought; denominator bit length also distinguishes. This is an answer-dependent quantity extracted from exact M, not an independent proof that the row lies in an open region. The result does not contradict the reported bounded bank nor claim a counterexample to LRC.

## 4. Standalone exact replay

```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a;
const pow=(x,e,p)=>{let r=1;while(e){if(e%2)r=r*x%p;x=x*x%p;e=Math.floor(e/2);}return r};
const vp=(n,p)=>{let v=0;while(n%p===0){n/=p;v++;}return v};
function unit(S,p,n,d){let simple=0,singular=0,ec=Array(p-1).fill(0);for(let v of S)ec[v%(p-1)]++;for(let x=1;x<p;x++){let a=S.reduce((r,v)=>(r+pow(x,v,p))%p,0),der=S.reduce((r,v)=>(r+v%p*pow(x,v-1,p))%p,0);if(!a){if(der)simple++;else singular++;}}let dv=vp(d,p),nv=vp(n,p);return [simple,singular,ec,[dv,nv,dv?0:d%(p*p),(14*n-d)%(p*p)]]}
let AP=Array.from({length:13},(_,i)=>i+1),Q=216972;
for(let K of [216973,...Array.from({length:100},(_,i)=>1+4*Q*(i+1))]){
 let w=13*K,V=[...AP.slice(0,12),w],bin=w.toString(2),F=!bin.includes("11"),M=[...bin].reverse().every((b,j)=>b==="0"||j%2===0);
 if(F||M||gcd(K,w+1)!==1||14*K<=w+1)throw Error("row");
 for(let q of [14,27,41])if(w%q!==13%q)throw Error("ET");
 for(let p of [2,3,7])if(JSON.stringify(unit(AP,p,1,14))!==JSON.stringify(unit(V,p,K,w+1)))throw Error("Hensel mismatch");
 // t=K/(13K+1): core fractions strictly below 1, all distances≥K/d.
 let d=w+1;
 for(let v=1;v<=12;v++){let a=v*K;if(Math.min(a,d-a)<K)throw Error("core");}
 // For large K use exact BigInt for the tail remainder.
 let a=BigInt(K)*BigInt(w)%BigInt(d);if(a!==BigInt(d-K))throw Error("tail");
}
console.log("101 literal zipper collisions; all heights by preceding argument");
```

## 5. Recombination and proof frontier

[S42 coprime deletion rigidity](https://github.com/eliottcassidy2000/math/commit/60c906268062cac92c540f868bdef2c469ece6f6) and [S55 full single-swap maximin](https://github.com/eliottcassidy2000/math/commit/d6459a72151b0f8e1f8cef4c8c966bfe522405b7) show why a genuine one-tail arithmetic family is the right stress test. [S44 shifted totient atoms](https://github.com/eliottcassidy2000/math/commit/f5d90f542ff92d78219f5fd23d8503fa7fb64d37) requires an exact unit law rather than marginal residue statistics; the congruence progression here makes each local read literally identical. Peer [Kaczynski hidden two-J MAP classification](https://github.com/eliottcassidy2000/each-problem/commit/f041c459076387983612943c2d43a994ce2610e8) and [Klein zero mean but nonzero fluctuation](https://github.com/eliottcassidy2000/each-problem/commit/1aae388d92ac58c93784851e5528b5332033be21) make the corresponding information distinction: a fine invariant can still be constant on a physically relevant discrepancy class.

This specifically contrasts the proved continuation-sufficient state from [S187](https://github.com/eliottcassidy2000/each-problem/commit/58363d5604ff63ef6ca8eda86d9f8dfc2afec250), which retains actual interval geometry while safely saturating the minimum register. The twelve-defect exact completion run was interrupted before returning a complete result; no closure claim. The last verified Farey fence remains 82 arcs. Next S189 can continue the exact completion route. General LRC14 remains open.
