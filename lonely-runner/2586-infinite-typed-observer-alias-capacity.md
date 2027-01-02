# Transfer 2586 — An infinite observer-alias family and degree/period tradeoff

S134 [actual bigraded source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_bigraded_relation_signature_codex_s134.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_bigraded_relation_signature_codex_s134.out), [session entry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48190). Its warning about additive-energy scalarization is correct. We strengthen it to a named infinite physical family, not just a translation decoy.

## Infinite exact alias

Use the proved [penultimate-family clearance and winding](https://github.com/eliottcassidy2000/each-problem/commit/befacbf92044f6656dced5c2c7629d3f94b986c5):
    V_m={1,…,11,13,12m}, m≥3,
    M=m/(12m+5), optimal t=(5m+2)/(12m+5) and 1−t.
For m=1+315j, j≥1, the clearance fraction is reduced and strictly increasing, with limit 1/12. Nevertheless the following entire finite typed structural signature is constant:
- pair-sum excess 11, visible folds 30, visible balanced collision pairs 40, hidden balanced collision pairs 50;
- q(S)=14 (least d≥2 without a divisible speed);
- C27 shell (lower only, upper only, both, empty, nonunit hits, zero hits)=(13,0,0,0,4,0), **the same full labelled residue set as AP**;
- exact optimum-denominator blockers zero; nonunit excess branch, K33 rank;
- actual maximizing winding tournament identical by the all-height S128 proof, not the pseudo-time t=M.

Proof: for far speed w>2 max core, the new sums w+v are all distinct and greater than every old pair sum; none is in the speed set. The old pair sums are unaffected and none equals w. This freezes all additive visible/hidden counts. The retained base 1..11,13 and w divisible by12 hit every d=2..13; 14 does not divide 12m since m≡1 mod7. Since m≡1 mod9, w≡12 mod27. Since m≡1 mod5, gcd(m,12m+5)=1; the reduced denominator 12m+5 exceeds every speed. The rest follows directly from the exact M formula and the actual winding theorem. Every M is different; no combination of the listed fixed structural channels recovers its numerical order on this family.

This does not omit silently the source's additional numerical product edge count pq: that count and exact e or q have deliberately NOT been fixed. They are unbounded arithmetic readings. Keeping p+q and pq jointly plainly recovers the unordered fraction pair by the quadratic polynomial with those symmetric coefficients; the source's ratio orientation selects the order. The obstruction is to replacing the actual unbounded address by a fixed bounded signature.

## Quantitative fixed-polynomial observer obstruction

Let the input be the literal labelled speed row V_m. A fixed finite bank of signs of polynomials in those labels reduces after substitution to signs of univariate polynomials in m. The degree may decrease but never increase. With total degree D among nonzero polynomials, there are at most 2D sign transitions on an integer increasing sequence: each real root supplies at most an entering and exiting transition, or one crossing. Identically zero polynomials are constant. Rational-function sign tests have the same bound with numerator and denominator degrees charged, treating poles as named states.

Any fixed bank of polynomial congruence predicates has period dividing the lcm L of its moduli after substitution into integer m. Opaque finite classifications of those residues also have period L. Consequently at most L(2D+1) combined sign/residue signatures occur; on any one progression modulo L there are at most 2D+1 distinct signatures. All are eventually constant or periodic. The same argument includes signs of polynomial comparisons of the rational optimum phase, by substitution and clearing polynomial denominators (the denominators here are positive). Thus obtaining strict clearance order for H distinct points of the explicit family by this model requires **L(2D+1)≥H**; on one fixed residue rail it requires D≥(H−1)/2. This is a precise observer-capacity tradeoff. It does not constrain observers using unbounded arithmetic registers, variable moduli, or nonalgebraic access to the row.

The physical input is decisive: these are actual 13-runner optima, not an arbitrary set of rational ratios. A still-unproved step would be to distinguish the tight threshold from all near-tight rows using a finite predicate; exact numerical ordering and tight/non-tight classification are different tasks.

## Finite hostile census on the source's actual 749 rows

Recomputed the exact optimum by all tent-intersection denominators and paired each row with the following structural signature: sumset excess, visible folds, visible/hidden collision counts, q-threshold, all six C27 buckets, exact denominator blockers, min(3,p,q), and e-category (0,1,≥2). We do not include exact M, p,q,e or the product count.

There are 298 signature groups; 18 groups containing 145 rows have at least two different exact optima. The largest separation is among AP−4+38 and AP−4+67:
    signature=(12,27,32,52,14,12,0,0,1,4,0,0,2,2)
    M=2/23 versus 2/19    (gap=8/437).
Both rows have q-threshold 14 and identical typed aggregate relation labels. This refutes using that observer for precise risk order in the row bank, though both are loose.
Adding the exact pq count to this signature gives 322 groups and **no differing-optimum collision on this finite bank**; do not project that to all rows. On its own pq already collides: AP−1+61 yields 8/63, AP−4+61 yields 7/72, both pq=504. The two readings genuinely complement one another.

As a second family, translated AP of length 13 with initial term a≡1 (mod lcm(1,…,14,27))=1 (mod 1081080) and a large has the full AP residue signature too, but all visible folds zero and all 125 balanced collisions hidden; its clearance a/(2a+12) tends to 1/2. The clearance formula was previously proved in [translated AP maximum and distribution](https://github.com/eliottcassidy2000/each-problem/commit/dffd6495d28cc6a7903cd37783d4212490278ea4). This separate family also displays observer saturation without asserting it shares the penultimate family's additive signature.

## Exact JS replay

First run the exact row generator of [S130 transfer 2582](https://github.com/eliottcassidy2000/each-problem/commit/4e8c72398ed043cbba2883aca781ac3b30dfa7fa), which produces rows {label,S,M:[p,q]}. Then:

```js
function sig(S,p,q){let C=new Map;for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)C.set(S[i]+S[j],(C.get(S[i]+S[j])??0)+1);let V=new Set(S),F=0,P=0,Q=0;for(let [a,c] of C){if(V.has(a)){F+=c;P+=c*(c-1)/2}else Q+=c*(c-1)/2}
 let d=2;while(S.some(v=>v%d===0))d++;let R=new Set(S.map(v=>v%27)),l=0,u=0,b=0,e=0,n=0;
 for(let a=1;a<=13;a++){let x=+R.has(a),y=+R.has(27-a);if(x&&y)b++;else if(x)l++;else if(y)u++;else e++;if(a%3===0)n+=x+y}
 return [C.size-23,F,P,Q,d,l,u,b,e,n,+R.has(0),S.filter(v=>v%q===0).length,Math.min(3,p,q),14*p-q===0?0:14*p-q===1?1:2];
}
let maps=new Map,mp=new Map;
for(let row of rows){let k=sig(row.S,...row.M).join(",");if(!maps.has(k))maps.set(k,[]);maps.get(k).push(row);
 let j=k+","+row.M[0]*row.M[1];if(mp.has(j)&&mp.get(j).M.join()!=row.M.join())throw Error("product collision");mp.set(j,row)}
let count=0,size=0,bp=0,bq=1,witness;
for(let [k,v] of maps){let st=v.sort((a,b)=>a.M[0]*b.M[1]-b.M[0]*a.M[1]),x=st[0],y=st.at(-1),p=y.M[0]*x.M[1]-x.M[0]*y.M[1],q=x.M[1]*y.M[1];if(p){count++;size+=v.length;if(p*bq>bp*q){bp=p;bq=q;witness=[x.label,y.label]}}}
if(maps.size!==298||count!==18||size!==145||mp.size!==322||bp*437!==bq*8)throw Error("census");
const base=Array.from({length:13},(_,i)=>i+1).filter(v=>v!==12);
for(let j=1;j<=1000;j++){let m=1+315*j;const s=sig([...base,12*m],m,12*m+5);
 if(s.join(",")!=="11,30,40,50,14,13,0,0,0,4,0,0,3,2")throw Error("infinite family control");
}
console.log({count,size,bp,bq,witness});
```

Three archive lenses: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [radius versus pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [sign-dependent geometric order](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203). The arithmetic progression keeps literal congruence marks in addition to additive counts; exact risk still changes. No unrestricted LRC or full spectrum gap theorem is claimed.
