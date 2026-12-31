# S99 transfer: exponential nonisomorphic collisions in the proposed tournament observer

Source [S99 review](https://github.com/eliottcassidy2000/math/commit/c4fa5c9da4ec3a1f24c11d90fd3252d3f5902560) proposes a polynomial-evaluation tournament hash. Its listed numerical projective-plane coincidences do not settle forbidden Hamilton numbers, and the variance ratio is not asymptotically 1/3; the later [even-block Walsh tail proof](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives 2/n+O(n^-3). Here the proposed polynomial observer has a genuine exponential nonisomorphic blind spot, extending the [peer's labeled-only module reversal obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d7053b41a477b4806b9242ae9a56ff05e632537d). No claim about security of arbitrary cryptographic hashes is made.

## A named chiral regular module

The eleven-vertex tournament M with lexicographic pair mask 8408648077835295 (bit 1 means i->j for i<j) is regular of degree 5; it is not isomorphic to its converse. A short certificate: for each vertex compare the ordered pair of sorted internal score lists of its out- and in-neighbor 5-set. In M the list 11233/01333 occurs; no vertex in its converse has that pair, since converse reverses shores and complements all internal scores (4−d). Exact M register, in vertex order:
```
01234/02233
11233/01333
02233/11233
11224/01234
01234/11233
02233/01234
11224/11233
11233/11224
11233/12223
01234/11224
11233/01234
```
This also proves non-self-converseness without isomorphism enumeration. M has no nontrivial proper module, certified by checking the 2^11 subsets; the prime property is only needed for the later near-total-change family, not the exponential collision theorem.

## Exponential bank of strong nonisomorphic tournaments

Define T_1=C3[M_1,x,y] with x,y singleton and M_1 either M or M^op. For r>=2 define T_r=C3[T_(r-1),M_r,z_r] where M_r is independently M or M^op and z_r singleton. This gives 2^r labeled tournaments of order n=12r+1, all strong (one can travel via the other two cyclic shores).

Claim: pairwise nonisomorphic. In a cyclic triple substitution with three nonempty shores, any proper module is contained in one shore. If a candidate module intersects exactly two shores, every vertex in the third sees its vertices in opposite directions. If it meets all three but is proper, a missing point in any shore distinguishes points belonging to the other two. Thus the three shores are exactly the maximal proper modules. At r=1 the eleven-vertex shore is distinguished from the singletons. At later r the three sizes are 12(r−1)+1, 11 and 1, pairwise distinct. Every isomorphism consequently preserves the top shores, identifies the chiral choice at M_r, and restricts to an isomorphism of the previous T_(r−1). Induction proves the claim. No automorphism of the base or an unmarked relabel can erase any bit.

Each M_i remains a module at every later rung, and its internal degrees are equal before and after reversal. Hence all **named full scores** coincide throughout the family.

For every named subset S, arbitrary simple directed paths on S are bijected under module reversal by reversing each maximal contiguous run of vertices in that module. Arcs inside runs are reversed, and outside contacts depend only on module membership. All supports are unchanged. The same operation applies to every path in an ordered path cover. For a directed simple cycle, reverse every run using the cyclic order; if the cycle is wholly in the module reverse the whole cycle. These maps are invertible and preserve the exact named support. Therefore the entire family has identical:
- Hamilton counts and ordered path-cover registers on every named induced subset;
- directed simple cycle counts by length and exact support;
- the full graph of directed cycle occurrences with conflicts defined by support intersection, even preserving labels and intersection sizes;
- every independence polynomial of that conflict graph, including any fugacity/weight depending only on lengths and named supports, and all of its evaluations.

Thus even infinitely many evaluation points of these cycle-conflict polynomials cannot distinguish this exponential class of pairwise nonisomorphic strong tournaments. If an intended hash includes extra orientation-sensitive edge data beyond these cycle-support observers, this argument does not apply to those extra coordinates. This is an injectivity obstruction, not a security estimate.

## Near-total arc difference, now also nonisomorphic

Let U_t=M[S_t], where S_t is any regular tournament of odd order t (e.g. interval). It is regular and non-self-converse for every such t. For t>1 a prime nontrivial regular base has its complete fibers exactly the maximal proper modules: a module meeting multiple fibers projects to a module of the base, so it must meet all of them; if it misses any point in a fiber, that point distinguishes vertices in in- and out-neighbor fibers because the base has no source or sink. Hence any proper module is contained in a fiber. Converse isomorphism of U_t would then induce one of M, impossible. The t=1 case is the original M.

Put U_t into C3[U_t,x,y] and reverse its entire module. The two boards are strong, nonisomorphic, and share all named observables above. Exactly binom(11t,2) arcs differ, a fraction binom(11t,2)/binom(11t+2,2) tending to 1. Thus the earlier labeled-only nearly total blindness also holds for genuine distinct isomorphism classes.

## Verification of M
```js
let n=11,mask=8408648077835295n,A=Array.from({length:n},()=>Array(n).fill(0)),k=0n;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(mask>>k++&1n)?1:-1;A[j][i]=-A[i][j]}
if(A.some(r=>r.reduce((a,b)=>a+b,0)!==0))throw Error("regular");
let sig=M=>M.map((r,i)=>{
 let O=[],I=[];for(let j=0;j<n;j++)if(M[i][j]>0)O.push(j);else if(M[i][j]<0)I.push(j);
 let s=P=>P.map(j=>P.filter(l=>M[j][l]>0).length).sort((a,b)=>a-b).join("");
 return s(O)+"/"+s(I)
}).sort();
let a=sig(A),b=sig(A.map(r=>r.map(x=>-x)));
if(!a.includes("11233/01333")||b.includes("11233/01333"))throw Error("chirality");
for(let s=1;s<(1<<n)-1;s++)if(s&(s-1)){
 let p=31-Math.clz32(s&-s),module=true;
 for(let x=0;x<n&&module;x++)if(!(s>>x&1))for(let y=0;y<n;y++)if((s>>y&1)&&A[x][y]!==A[x][p]){module=false;break}
 if(module)throw Error("nonprime");
}
console.log(a,b);
```

This strengthens the archived application by identifying exactly what an observer of the whole cycle-support graph cannot recover. It does not prove a general Chan–Pak assertion or a Hamilton value exclusion.
