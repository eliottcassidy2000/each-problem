# Transfer 835 — cycle-orbit score register for self-reversal and the missing H641 symmetry

Source [opus S8](https://github.com/eliottcassidy2000/math/commit/180dfd50e8b7f2b63aff3a870c72ff802b3ea2b6), actual corrected kernel census and detailed C cycle-count source diff read. Transfer 834 independently proved exact order-eight census by 4096 GS charts and 15588 eligible path tests, rather than fingerprints. The source asks for structural distinction between SC-only and SC+SF. Here is an all-order necessary marked orbit criterion, an exact orbit solver, and the complete witness-permutation bank on the five founders.

## Path-reversal permutation register

Write T^P for reversal only of the directed Hamilton path P=(a,...,b) in T. For SC tournaments self-flip is equivalent to T^P≅T. Let sigma be an actual isomorphism T→T^P. Use d(v)=outdegree in T.

**Score orbit theorem.** Endpoints a and b belong to the SAME cycle of sigma; d(a)=d(b)+1; every other sigma-cycle has constant score. On their common cycle the high score occupies the directed sigma segment beginning at a and ending just before b; the low score occupies the remaining segment. Indeed d(sigma(v))-d(v)=1_{sigma(v)=a}−1_{sigma(v)=b}. Summation over individual cycles gives the common-cycle requirement; summation over the whole score multiset or its squares gives the one-unit gap; telescoping gives the two contiguous constant segments. This uses the actual permutation, not only its order.

**Orientation sign / pair orbit theorem.** For an unordered pair orbit O under sigma, let r_O be the number of actual backbone edges in O and epsilon_O indicate that traversing one full orbit interchanges the two endpoints. Then r_O≡epsilon_O (mod 2). Consequently sign(sigma)=(-1)^(n−1) by multiplying the signed upper-triangle entries of the two boards. Each even cycle of sigma supplies an antipodal pair orbit with endpoint interchange, which must contain an odd positive number of edges of P. No pair of fixed vertices is adjacent on P. More strongly, for prescribed P and sigma the pair-orbit parity plus consistency of all prescribed forward directions is necessary AND sufficient to construct T with sigma:T→T^P. Starting at one pair in each orbit, propagate orientation under sigma, reversing if the target pair belongs to P. Parity closes the orbit; any chosen pair on P fixes its direction. If all such prescribed directions agree, each orbit missing P supplies one free bit, independently. This gives exactly 2^(# orbits missing P) boards if the test passes; otherwise zero. The extra SC condition is not part of this count.

No involutory sigma can be such a witness at n≥3: sigma^2=1 forces the disagreement path invariant under sigma. If no path edge is fixed pointwise, sigma must be the path reversal (the only nonidentity path automorphism). In fact sigma cannot fix any path edge pointwise, since the required reversal would contradict preserving its endpoints. For n≥3 path reversal interchanges the two extreme vertices, an unordered pair NOT on the path; this requires a direction reversal there despite T^P preserving it. Contradiction.

**Rigid SC criterion.** If T has unique anti-automorphism tau (equivalently rigid T and SC), then tau is an involution. A self-flipping path P is GS iff its unique sigma:T→T^P commutes with tau. If GS, tau reverses both T and T^P; conjugating tau by sigma gives another anti-automorphism of T^P, which is rigid, hence equality. Conversely if sigma commutes with tau, the disagreement set of T and the permuted board is tau-invariant. Its directed spanning path must be reversed by tau, since tau is anti. This does not apply with an arbitrary fixed tau in a nonrigid class.

## Complete eight-site witness census

The five masks are in the exact full-upper-pair convention of transfer 834. Enumerate all directed Hamilton paths and all isomorphisms T→T^P using degree/adjacency pruning; also compute all anti-automorphisms and compare actual path reversal tau. For the four rigid classes, each path has one sigma. For H621 automorphism group has size 3 and each path admits three witnesses. Table counts witness permutations with multiplicity by path:

| H | Aut | self-flipping paths | GS self-flipping paths | cycle type 8 | cycle type 6+1+1 | cycle type 5+2+1 |
|---:|---:|---:|---:|---:|---:|---:|
|621|3|6|6|6|0|12|
|637|1|10|2|2|4|4|
|641|1|4|0|0|4|0|
|653|1|2|2|2|0|0|
|657|1|2|2|2|0|0|

Exactly 36 (path,isomorphism) pairs. Divide the path counts by Aut for 20 actual self-flip charts, agreeing with source. The 8 GS self-flip charts occur in four classes, not five. All 12 noncommuting witnesses in the rigid classes generate the full S8 with the unique tau; the 6 commuting witnesses generate C8 with tau=the fourth power. H641 is therefore not a failed search for a commuting witness: its four and only four witnesses have two fixed points and a six-cycle and generate S8 with tau. In particular for mask 20058684, take P=(2,5,7,1,6,3,4,0), sigma=(6,1,7,2,4,3,5,0) in image notation and tau(i)=7−i. Their group has order 40320; no commuting alternative exists. This verifies the structural distinction rather than inferring it from H. It does not classify the S_n alternatives at every order.

## Exact replay

```js
const n=8,E=[],ix=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=E.length;E.push([i,j])}let bit=(i,j)=>1<<ix[i][j],a=(m,i,j)=>i<j?!(m&bit(i,j)):!!(m&bit(i,j)),d=m=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&a(m,i,j)?1:0).reduce((a,b)=>a+b,0));
let compose=(p,q)=>q.map(i=>p[i]),inv=p=>p.map((_,i)=>p.indexOf(i)),eq=(p,q)=>p.join(',')===q.join(','),ct=p=>{let s=new Set(),v=[];for(let i=0;i<n;i++)if(!s.has(i)){let j=i,k=0;do{s.add(j);j=p[j];k++}while(j!==i);v.push(k)}return v.sort((a,b)=>a-b).join('+')};
function isos(m,t){let p=[],D=d(m),F=d(t),out=[];function rec(s){let i=p.length;if(i===n){out.push(p.slice());return;}for(let j=0;j<n;j++)if(!(s>>j&1)&&D[i]===F[j]&&p.every((k,l)=>a(m,l,i)===a(t,k,j))){p.push(j);rec(s|1<<j);p.pop()}}rec(0);return out}
function grp(p,q){let base=Array.from({length:n},(_,i)=>i),v=[base],S=new Set([base.join(',')]);for(let i=0;i<v.length;i++)for(let h of[p,q]){let w=compose(h,v[i]),k=w.join(',');if(!S.has(k)){S.add(k);v.push(w)}}return S.size}
function go(m,H){let tau=Array.from({length:n},(_,i)=>n-1-i),D=d(m),res=[],aut=isos(m,m).length,anti=isos(m,m^((1<<28)-1));function rec(P,s,f){if(s===255){if(D[P[0]]!==D[P[n-1]]+1)return;let sig=isos(m,m^f);if(sig.length){let g=anti.filter(t=>eq(t,P.slice().reverse().map((_,i)=>P[n-1-P.indexOf(i)])));let each=sig.map(p=>({p,type:ct(p),comm:anti.filter(t=>eq(compose(t,p),compose(p,t))).length,group:grp(p,tau)}));res.push({P,f,GS:g.length>0,each})}return}for(let v=0;v<n;v++)if(!(s>>v&1)&&(!P.length||a(m,P.at(-1),v)))rec([...P,v],s|1<<v,P.length?f|bit(P.at(-1),v):f)}
rec([],0,0);return {m,H,aut,anti,res}}
for(let [m,H] of [[28447548,621],[11670328,637],[20058684,641],[87229982,653],[19076156,657]])console.log(JSON.stringify(go(m,H)));
```

Three archive lenses: [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [path reversal mark](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138). Compare Nemenyi's [Royle sign character on actual vertex permutations](https://github.com/eliottcassidy2000/each-problem/commit/63ad54310b7bfcb4e8c8f3e7f039050c474ed678); here parity carries an explicit prescribed disagreement graph, not generic graph evenness. No global Hamilton extremum or Chan–Pak proof.