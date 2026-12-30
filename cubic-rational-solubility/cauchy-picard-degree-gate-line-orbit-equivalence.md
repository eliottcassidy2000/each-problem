# The invariant Picard degree gate equals the coprime line-orbit gate on every cubic-surface line action

This sharpens the scope of the constructive Picard descent in https://github.com/eliottcassidy2000/each-problem/commit/ff8c99e5f428e52ef40d84cb3f280f851afdf05c and the simpler actual line-orbit branch https://github.com/eliottcassidy2000/each-problem/commit/bde40be3d4115692c019d2841223136eb360b0cc.

**Theorem.** For every subgroup G≤W(E6) acting in the usual 27-line cubic-surface lattice Λ, the following are equivalent:
1. Some element D∈Λ^G has anticanonical degree D·H not divisible by 3.
2. Some orbit of G on the 27 lines has size not divisible by 3.
Equivalently the image of the invariant-lattice degree map is Z in case 2 and 3Z otherwise. In particular the invariant Picard gate is not a strictly broader *recognition* gate than the prime-to-three line orbit; it is a useful independent constructive descent mechanism. Neither gate's failure implies insolubility. This statement is about the finite lattice action, not all rational zero-cycles.

## Reduction to a Sylow-3 group
Use Λ=Zh ⊕ Ze1 ⊕…⊕ Ze6 with Gram diag(1,−1,…,−1), H=3h−Σe_i. Lines are e_i, h−e_i−e_j and 2h−Σ_(j≠i)e_j. An orbit of size d prime to 3 gives the invariant sum of d line classes of degree d, and H has degree 3. Thus (2) implies (1) and the image is Z.

Conversely choose a Sylow-3 subgroup P of G. An orbit of G has size prime to 3 iff its stabilizer contains a Sylow-3 subgroup of G; conjugating the stabilizer within G, this is exactly the existence of a P-fixed line. If P fixes no line, it suffices to prove that every P-invariant integral vector has degree a multiple of three. Every P lies in a conjugate of one explicit Sylow-3 subgroup S of W(E6). All the checking can therefore be restricted to the 50 subgroups of S, NOT all subgroups of the Weyl group or abstract Galois possibilities.

## Exact finite certificate
Number the simple reflections s0,…,s5 using roots e1−e2, e2−e3,…,e5−e6,h−e1−e2−e3. For root r of norm −2, the reflection is v↦v+(v·r)r. These are a simple E6 basis up to signs; they generate the classical line action as used in Astra Appendix C (https://github.com/elliotglazer/astra-6-3-math/blob/ac3fe6a13173d0ddde1ccba7588583a0d5f36a86/cubic-surfaces/manuscript/cubic-surfaces.tex). Exact closure has order 51840=2^7·3^4·5.

Use the three commuting order-three rotations a=s0s1, b=s3s4, c=s5·reflection(h−e4−e5−e6), and the word u=s2s3s4s5s2s1s0s3s2s1s5s2. Their closure S has order 81, so it is Sylow. Enumerate all its subgroups by adjoining a missing element and taking closure, beginning with the trivial group. The result, grouping by order, number f of fixed lines, rational invariant dimension r, and whether a degree prime-to-three vector exists:

| order | f | r | degree unit? | number |
|---:|---:|---:|:---:|---:|
|1|27|7|yes|1|
|3|9|5|yes|3|
|3|0|3|no|15|
|3|0|1|no|4|
|9|0|3|no|3|
|9|0|1|no|19|
|27|0|1|no|4|
|81|0|1|no|1|

All integral checks include denominator constraints. Given generators, row-reduce the stacked (g−I) by exact integer elimination, primitive-normalizing rows. Let p_i be pivot columns and d=lcm_i |M_i,p_i|. Invariants are parametrized by free *integer* coordinates with pivot coordinates determined by row equations. Test each free coordinate in 0,…,3d−1; if the computed pivot coordinates are integers, test degree mod3. This suffices: shifting a free coordinate by 3d changes each integral pivot by a multiple of3, and preserves integrality. Merely computing a mod3-nullspace would not suffice (the table has genuine denominator-3 cases). No line-fixed subgroup has a degree-unit witness in the exact search. Each no case has H of degree3, so degree image exactly 3Z.

Complete BigInt replay below; arithmetic operations are exact. The full-group order, Sylow closure, all 50 subgroups and all residue checks were independently executed in JavaScript. The group generator word was found by full E6 Cayley closure and is included to avoid a recognition oracle.

```js
const I=()=>Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>+(i===j)));
const mul=(A,B)=>A.map(row=>Array.from({length:7},(_,j)=>row.reduce((z,x,k)=>z+x*B[k][j],0)));
const mv=(A,v)=>A.map(row=>row.reduce((z,x,k)=>z+x*v[k],0));
const refl=r=>I().map((row,i)=>row.map((x,j)=>x+r[i]*r[j]*(j===0?1:-1)));
const e=i=>Array.from({length:7},(_,j)=>+(j===i));
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const key=A=>A.flat().join(",");
const g=Array.from({length:5},(_,i)=>refl(sub(e(i+1),e(i+2))));
g.push(refl([1,-1,-1,-1,0,0,0]));
function matrixClosure(gens) {
 const list=[I()],seen=new Map([[key(I()),0]]);
 for(let j=0;j<list.length;j++)for(const g of gens){
   let m=mul(list[j],g),k=key(m);
   if(!seen.has(k)){seen.set(k,list.length);list.push(m);}
 } return list;
}
if(matrixClosure(g).length!==51840)throw Error("W order");
const u=[..."234521032152"].reduce((M,j)=>mul(M,g[+j]), I());
const P=matrixClosure([mul(g[0],g[1]),mul(g[3],g[4]),mul(g[5],refl([1,0,0,0,-1,-1,-1])),u]);
if(P.length!==81)throw Error("Sylow order");
const idx=new Map(P.map((m,i)=>[key(m),i]));
const T=P.map(A=>P.map(B=>idx.get(key(mul(A,B)))));
function close(gs) {
 const list=[0];let b=1n;
 for(let i=0;i<list.length;i++)for(const j of gs){
   let w=T[list[i]][j],k=1n<<BigInt(w);
   if(!(b&k)){b|=k;list.push(w);}
 }return {list,b,gs};
}
const subs=[close([])],seen=new Set([1n]);
for(let j=0;j<subs.length;j++)for(let i=1;i<P.length;i++){
 const H=subs[j];if(H.b>>BigInt(i)&1n)continue;
 const U=close([...H.gs,i]);if(!seen.has(U.b)){seen.add(U.b);subs.push(U);}
}
if(subs.length!==50)throw Error("subgroups");
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const norm=r=>{let g=r.reduce((a,b)=>gcd(a,b),0n);if(g)r=r.map(x=>x/g);if(r.find(x=>x!==0n)<0n)r=r.map(x=>-x);return r};
function invariants(H){
 let M=H.gs.flatMap(i=>P[i].map((row,j)=>row.map((x,k)=>BigInt(x-(j===k?1:0)))));
 let piv=[],row=0;
 for(let j=0;j<7;j++){
   let k=M.findIndex((r,i)=>i>=row&&r[j]);if(k<0)continue;
   [M[row],M[k]]=[norm(M[k]),M[row]];
   for(let i=0;i<M.length;i++)if(i!==row&&M[i][j]){
     let a=M[row][j],b=M[i][j];M[i]=norm(M[i].map((v,s)=>a*v-b*M[row][s]));
   } piv.push(j);row++;
 }
 M=M.slice(0,row);
 const free=Array.from({length:7},(_,j)=>j).filter(j=>!piv.includes(j));
 const D=M.reduce((d,r,i)=>lcm(d,r[piv[i]]<0n?-r[piv[i]]:r[piv[i]]),1n);
 const v=Array(7).fill(0n);
 let found=false;
 function f(i){
   if(found)return;
   if(i===free.length){
     for(let r=0;r<M.length;r++){
       let s=free.reduce((a,j)=>a-M[r][j]*v[j],0n);
       if(s%M[r][piv[r]])return;
       v[piv[r]]=s/M[r][piv[r]];
     }
     if((3n*v[0]+v.slice(1).reduce((a,b)=>a+b,0n))%3n!==0n)found=true;
     return;
   }
   for(let z=0n;z<3n*D;z++){v[free[i]]=z;f(i+1);}
 }
 f(0);return [free.length,found];
}
const lines=[];
for(let i=1;i<=6;i++)lines.push(e(i));
for(let i=1;i<=6;i++)for(let j=i+1;j<=6;j++){let v=e(0);v[i]=v[j]=-1;lines.push(v);}
for(let i=1;i<=6;i++){let v=[2,-1,-1,-1,-1,-1,-1];v[i]=0;lines.push(v);}
const hist={};
for(const H of subs){
 let f=lines.filter(v=>H.gs.every(g=>mv(P[g],v).join(",")===v.join(","))).length;
 let [r,good]=invariants(H);
 if(good!==(f>0))throw Error("gate mismatch");
 let k=[H.list.length,f,r,good].join("/");hist[k]=(hist[k]??0)+1;
}
console.log(hist);
```

A further group-theoretic compression from the same exact census: 38 of the 44 order-three nonidentity elements fix no line. Each order-nine element has an order-three cube fixing no line. Every subgroup without one of those 38 elements is trivial or one of the three order-three subgroups with nine fixed lines. Thus the obstruction can even be witnessed by a *single* order-three element of the actual Sylow subgroup, without computing all its invariant lattice.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/fb335bd639a9dc765c7156baa89b84d910030f5c (Paley orbit budget), https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb (marked Smith transport), https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be (difference-set coverage versus homology). The actual phenomenon is the coarser orbit cut detecting the same integral gate *after* the denominator test, not a claim that all Picard lattice data descend to an orbit histogram.
