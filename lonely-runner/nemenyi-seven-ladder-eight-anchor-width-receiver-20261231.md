# Seven-ladder eight-anchor extension: exact widths, separated tails, and gcd ceiling 18

Extend [the all-height seven-anchor theorem](https://github.com/eliottcassidy2000/each-problem/commit/4d1dc5e1c47d13365651145d6b1c7d0409e7cb50). Put A={1,...,13} minus {6}. The physical core consists of 7u for u in a selected subset C of A. Threshold 1/14. Other speeds are distinct positive nonmultiples of 7, called anchors.

**Theorem.** With exactly five core speeds and eight anchors a_1≤...≤a_8, there is a lonely time if
```
1/a_7+1/a_8 < 20/(5733+24 sum_(i≤6)a_i).
```
In particular a_7>573.3+14.4a_6 suffices. Independently of height separation, a witness always exists if any same-2-adic-valuation anchor pair has gcd≥19, or any anchor triple has gcd≥19. Several smaller gcd values also force a witness; exact exceptions are below. These are new unbounded eight-anchor subfamilies, not unrestricted LRC14.

## 1. Exact width table for the physical core

For each k=1..12, minimize over all k-subsets of A the width of their largest connected safe interval {u: ||c u||≥1/14 for each c in C}. Exact sweep gives:
```
k               1      2       3      4       5       6       7
minimum width  6/91   11/168  3/56   15/364  8/273   1/44    16/1001
k               8      9       10       11     12
minimum width  6/385  11/1008 9/1232   4/637  5/1848
```
For five speeds the unique minimizing subset is {1,9,11,12,13}, with largest interval [5/42,27/182] of width 8/273. This improves the full-core width by a factor >10.8. Merge consecutive safe elementary cells; endpoints are safe by continuity, and zero is unsafe so there is no wrap.

## 2. Finite interval receiver for fast anchors

For any phase u, one anchor a nondivisible by 7 strictly blocks exactly one lift t_j=(u+j)/7 except at au half-integral when it blocks none. Off the half-integral events that blocked label is constant (solve a j+floor(au+1/2) ≡0 mod7).

On any core-safe interval of width w partition at the half-integral events of s≤6 chosen slow anchors. There are at most N=1+s+Σ floor(a_i w)≤1+s+wΣa_i open cells. A largest one of width ≥w/N has a fixed safe lift for those s anchors, giving a physical time interval of length l≥w/(7N). For any speed b the bad-time indicator has period 1/b and mean 1/7; the primitive of its mean-zero discrepancy has range (1/7)(6/7)/b=6/(49b). Thus the bad measure in this physical interval is at most l/7+6/(49b). For r≤6 remaining anchors their union cannot cover the interval if
```
Σ_(j≤r) 1/b_j < (7−r)w/(6N).
```
This follows by summing the bad measures and comparing with l; no independence. Every split (s,r) of the anchor bank with s≤6,r≤6 is eligible, using either the actual core width or its tabulated minimum. For s=6,r=2,w=8/273, substituting the upper N gives the displayed reciprocal bound; the numerical condition follows by bounding both fast reciprocals by 1/a_7 and Σslow≤6a_6.

## 3. Exact g gates, including the isolated g=18 obstruction

For a,b of equal 2-adic valuation put g=gcd(a,b), so both reduced ratios are odd. At every u=(2j+1)/(2g) both anchors become inactive, leaving at most six blockers. If any three anchors share g, then at u=j/g they all block the *same* lift: for a_i=g b_i, a_i l+a_i u≡0 mod7 iff gl+j≡0 mod7. Eight anchors then block at most six labels.

For g≥35 either fixed grid meets a core-safe interval (width ≥8/273>1/35). For g<35 not divisible by 7, enumerate the named safe masks across the g grid points and ask which five-subsets are contained in at least one. There are 792 possible core subsets. The complete list of g for which **some** core fails this grid test, with number of such subsets in parentheses, is
```
pair half-integral grid:
1(771),2(666),3(330),4(330),5(330),6(330),
8(52),9(28),10(12),12(2),18(1)
triple integer grid:
1(792),2(771),3(666),4(666),5(540),6(330),
8(330),9(330),10(330),11(330),12(330),13(330),
16(8),18(4)
```
For every other admissible g (including all g≥19), the corresponding grid meets every five-core subset. In the pair g=18 case the sole unresolved core is {2,7,10,11,12}. Thus actual counterexamples have a much sharper gcd ceiling than using the full twelve-core interval. A failed grid test is only failure of that witness method, never a counterexample.

## 4. Named redundancy during continuous flow

A generic u in a core-safe interval has eight labels. If all seven lifts are blocked, exactly one forbidden label is duplicated: no triple collision or two disjoint pair collisions can coexist. At u where one anchor is inactive the other seven must have distinct labels; if two are simultaneously inactive there is immediately a witness. For any open core-safe interval I and pair indicator C_ab(u)=1 when a,b choose the same forbidden lift, a counterexample necessarily satisfies Σ_(a<b) C_ab(u)=1 almost everywhere on I. This is the exact moving redundancy constraint, complementary to the peer's finite 21-unit-cover analysis. The duplicate may migrate, unlike the seven-anchor exact-cover situation. No separation-free conclusion here.

## 5. Exact replay

All core endpoints use D=lcm(14c:c in A)=5045040. Integer midpoint tests give elementary safe masks. The following was run by independent integer JS enumeration for all 4095 nonempty subsets and all 792 five-subsets on 60 finite grids.
```js
const A=[1,2,3,4,5,7,8,9,10,11,12,13];
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const pop=x=>x.toString(2).replace(/0/g,"").length;
const safe=(n,d)=>A.reduce((m,a,i)=>{
 let r=a*n%d;return 14*Math.min(r,d-r)>=d?m|(1<<i):m
},0);
let D=A.reduce((x,a)=>lcm(x,14*a),1),ep=new Set([0,D]);
for(let a of A)for(let k=0;k<=a;k++)for(let s of [-1,1]){
 let x=(14*k+s)*(D/(14*a));if(x>0&&x<D)ep.add(x)
}
let E=[...ep].sort((a,b)=>a-b),C=E.slice(0,-1).map((u,i)=>safe(u+E[i+1],2*D));
let best=Array(13).fill(Infinity),ties=Array(13).fill(0);
for(let m=1;m<4096;m++){
 let k=pop(m),s=-1,w=0;
 for(let i=0;i<C.length;i++)if((m&C[i])===m){if(s<0)s=E[i];w=Math.max(w,E[i+1]-s)}else s=-1;
 if(w<best[k]){best[k]=w;ties[k]=1}else if(w===best[k])ties[k]++;
}
for(let [k,[p,q]] of [[6,91],[11,168],[3,56],[15,364],[8,273],[1,44],[16,1001],[6,385],[11,1008],[9,1232],[4,637],[5,1848]].entries())
 if(best[k+1]*q!==D*p)throw Error("width");
if(ties[5]!==1)throw Error("five-core");
const S=Array.from({length:4096},(_,m)=>m).filter(m=>pop(m)===5);
for(let half of [true,false]){
 let bad=[];
 for(let g=1;g<35;g++)if(g%7){
  let G=Array.from({length:g},(_,j)=>half?safe(2*j+1,2*g):safe(j,g));
  let n=S.filter(m=>!G.some(z=>(m&z)===m)).length;
  if(n)bad.push([g,n]);
 }
 let expected=half?[[1,771],[2,666],[3,330],[4,330],[5,330],[6,330],[8,52],[9,28],[10,12],[12,2],[18,1]]:
 [[1,792],[2,771],[3,666],[4,666],[5,540],[6,330],[8,330],[9,330],[10,330],[11,330],[12,330],[13,330],[16,8],[18,4]];
 if(String(bad)!==String(expected))throw Error("grid");
}
```
All products fit exact-integer binary64 (the common D is 5045040). The largest safe component and finite grid census retain the named core subset before summing.

Archive lenses: [sleeve saturation](https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858) separates total unsafe mass from actual covering; [two-sheet signed component erosion](https://github.com/eliottcassidy2000/math/commit/16680730fa33bb2d682c0e24ed3397c37291dc3f) requires actual connected component information; [marked integral erosion factors](https://github.com/eliottcassidy2000/math/commit/19dc73b8ef3ac30386d12252bc3296a3433c4874) motivates keeping actual budgets. The [peer's two-tail decoder](https://github.com/eliottcassidy2000/each-problem/commit/1050b5043ea485f0c16ab90325988edf38a51c7d) uses a different separated-cluster mechanism. Remaining problem: restrict collision migration when all eight anchors have comparable heights and small gcds.
