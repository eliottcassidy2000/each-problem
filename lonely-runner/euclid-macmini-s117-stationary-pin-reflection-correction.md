# Mac-mini S117: the stationary pin breaks pointwise reflection; exact repaired half-domain frame

Pass 181 / final index3892. Source [THM903 reflection frame](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-903-reflection-frame-residue6.md), [S117 script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/fixed_locus_residue6_macmini_S117.py), [source output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fixed_locus_residue6_macmini_S117.out). Source correctly catches stationary pin breaking marginal reflection, but its reflected integral test uses reversed grid (tautological change of variables), not pointwise evenness of the integrand. The fixed *index* locus can be a non-fixed *domain*. This matters for subsequent reflected cubic certificates; no assertion that later THM917 conclusion is refuted. Roots S117 reflection, S314 endpoint factorization, S178 binding point care. Peer Weil triple residual states, Lagrange minimal-arity banks and Gauss's local path winding all require actual named support.

## Exact pin-free lift
Let j(s)=6−s on the seven sectors. Remove stationary offset0 before constructing mobile missing set M(x) (from the remaining nonzero offsets, including t for the full error). Off boundaries, M(−x)=j(M(x)) exactly. The stationary pin is applied afterwards: R_s iff M\{0}={s}. Write y=sector(atx), g_s(y)=1[y=s]−1/7. Original integrand F(M,y)=g_s(y) when M\{0}={s}, otherwise 0. The reflected integrand is F(j(M),j(y)). The **exact half-domain integrand** F+F_ref is:
- M={s}, 1≤s≤5: 2g_s(y);
- M={0} or {6}: g_s(y) for that s;
- M={0,6}: g_0(y)+g_6(y);
- M={0,s} or {6,s}, 1≤s≤5: g_s(y);
- all other M: zero.
Proof enumerates the only cases where one of F,F_ref is nonzero. Thus ∫_0^1 F dx = ∫_0^{1/2}(F+F_ref) dx, never in general 2∫half F. In particular the reflection-even certificate must use the lifted named unpinned sets, with 0/6 pin chambers paired separately. No residue-class swap in a is inferred.

## Fixed index versus fixed domain
For the smaller core without t, let A_{s,c}=measure of pinned missing pair {s,c}. For 1≤s<c≤5 the exact indicator is sum of mobile M={s,c} and M={0,s,c}. Its reflected set is mobile M={j(s),j(c)} or {6,j(s),j(c)}. Therefore
 A_{s,c}−A_{j(c),j(s)} = μ(M={0,s,c})−μ(M={6,s,c}).
On the fixed index s+c=6, the measure identity is automatic but the actual domain is invariant ONLY if the mobile triple {0,s,c} has zero measure; its reflected triple has 6 instead of0 and is disjoint. The symmetric intersection is precisely mobile pair {s,c}. In THM903's actual E={0,1,2,3,4,6}, A24 has measure 2/84=1/42 entirely from mobile triple {0,2,4}; mobile pair {2,4} has measure0. Reflection sends it to mobile triple {2,4,6} of equal measure, which is NOT in pinned A24. Thus A24 and its reflected domain are disjoint even though its index is fixed. A15 happens empty in this example. The source odd-part test comparing g_s(atx) to g_j(s)(at(1−x)) is pointwise identical, regardless of the domain, so it cannot establish domain reflection.

## Literal exact audit on source core
P=7 lcm(1,2,3,4,6,501,501a); evaluate each exact interval of length1/P by its midpoint, scale value by 7P. There are no boundary errors as all endpoints lie on that grid. 
|a|P|7P·true integral|7P·twice first half|number of pointwise non-even cells|
|---:|---:|---:|---:|---:|
|1|14028|−4579|−4480|6206|
|6|42084|368|588|19290|
|13|182364|708|1120|83350|
|20|70140|191|294|32034|

All 308,616 cells satisfy the corrected explicit case formula; not the naive pointwise equality. For a6 the difference of the two half-domain methods is −220/(7·42084). This is a concrete correction to the implementation of symmetry, not a claim about limiting error sign. 
## Reproducible exact integer replay
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,J=s=>6-s;
function calc(E,t,a){
 let pos=E.filter(e=>e>0).concat([t]),P=7*pos.concat([a*t]).reduce(lcm,1),vals=[],half=0,total=0,symSum=0;
 const sec=(v,i)=>Math.floor(7*v*(2*i+1)/(2*P))%7;
 const F=(M,y)=>{let m=M.filter(s=>s!==0);return m.length===1?(m[0]===y?6:-1):0};
 function sym(M,y){if(M.length===1){let s=M[0];return (s===0||s===6?1:2)*(s===y?6:-1)}if(M.length===2){let [s,c]=M;if(s===0&&c===6)return (s===y?6:-1)+(c===y?6:-1);if(s===0)return c===y?6:-1;if(c===6)return s===y?6:-1}return 0}
 for(let i=0;i<P;i++){let occ=new Set(pos.map(v=>sec(v,i))),M=[0,1,2,3,4,5,6].filter(s=>!occ.has(s)),y=sec(a*t,i),f=F(M,y),fr=F(M.map(J).sort((a,b)=>a-b),J(y));if(f+fr!==sym(M,y))throw Error("bad");vals.push(f);total+=f;if(i<P/2){half+=f;symSum+=sym(M,y)}}
 if(total!==symSum)throw Error("half formula");return {P,total,twiceHalf:2*half,wrong:vals.filter((x,i)=>x!==vals[P-1-i]).length}
}
for(let a of [1,6,13,20])console.log(calc([0,1,2,3,4,6],501,a));
let P=84,sets=new Map();for(let i=0;i<P;i++){let occ=new Set([1,2,3,4,6].map(v=>Math.floor(7*v*(2*i+1)/(2*P))%7)),M=[0,1,2,3,4,5,6].filter(s=>!occ.has(s)),key=M.join();sets.set(key,(sets.get(key)??0)+1)}
if(sets.has("2,4")||sets.get("0,2,4")!==2||sets.get("2,4,6")!==2)throw Error("A24")
```
Next: use mobile triple-channel tables and replace the pinned fixed locus by the lifted two/three-missing representation before estimating its Fourier sum. No LRC14 closure.
