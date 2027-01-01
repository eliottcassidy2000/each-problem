# S59 continuation — integral mixed-only obstruction certificates

Source [opus S59](https://github.com/eliottcassidy2000/math/commit/2e77320fbedbac853a55f32dc4d12901bd1e6a61) corrects the projected boundary by including both through and old blocks, and finds genuine n=8 inclusion failures. The [S58 rank-only classification](https://github.com/eliottcassidy2000/each-problem/commit/6743485714269dfcd3d612353090af21c71df182) separately proved ghost-freeness at six killed marks over Q. A peer asked for a literal projected-cycle minor. Here all six receive integer cycles, integer dual certificates, and actual unimodular augmented minors. This removes even the possibility of a characteristic artifact for the *mixed-only quotient obstruction*, without claiming the complete Betti vectors are characteristic-independent.

## Named certificate architecture

Use distinct-vertex paths, vertices 0,...,7 and mark v. The raw boundary ∂ of a word is its alternating deletion sum. In raw length-four coordinates, retain:
- every forbidden row (irrespective of v);
- every allowed row avoiding v.
Let M have columns the projected full boundaries of all allowed length-five words, not just through-v columns. The projected boundary of an actual Ω4-chain has zero forbidden coordinates, and its old allowed projection lies in im M.

A certificate consists of an integral z on allowed length-four words with ∂z=0, a signed functional F on the retained rows, and a signed functional H on raw length-three old words, satisfying:
1. F(M columns)=0 (check every allowed length-five word, including old columns).
2. For every allowed old length-four word w, F(w)=H(∂w). Thus F vanishes on *all* old cycles over every field, even if the integral kernel enlarges modulo a prime.
3. F(pi z)=±1, where pi z discards through-v words (and z has no forbidden terms).

Extend F to the full raw length-four space by zero on allowed through-v coordinates. It annihilates every actual boundary, every old cycle, and every through-only cycle. Its unit pairing with z proves H3/(E+G)≠0 over every field and over Z; integrally it gives a split free quotient of rank at least one. This statement is stronger than an agreement of ranks in two fields. It is not a claim about H3 dimensions in every characteristic, and it does not identify the full homology of the parent/card separately.

## Explicit founder 40012034 / v=6

Rows of its adjacency matrix: 00010011, 10000101, 11000010, 01100100, 11110000, 10101001, 01011100, 00111010. A signed word is written as the word followed by its coefficient; omitted coefficients are zero.

z (25 words):
0352:1 0642:1 0652:-1 0742:-1 1542:-1 1742:1 2064:1 2074:-1 2107:1 2154:-1 2174:1 2654:1 4032:-1 4035:1 4065:-1 4072:1 4107:-1 4152:1 4172:-1 4206:1 4210:1 4215:-1 4265:1 4352:-1 6542:1

F (18 retained raw rows, some forbidden):
2104:1 2143:-1 2153:-1 2164:1 2174:1 2403:1 2503:1 2573:1 2574:1 2603:1 2613:1 2673:1 2674:1 2740:1 3214:1 3254:1 3654:1 5174:1

H (two raw card triples): 204:-1 274:-1.
The pairing F(pi z)=1. These short literal vectors are sufficient to verify the obstruction without computing any Betti ranks. In particular F is not simply the restriction of a raw old cycle, and keeping forbidden rows is essential for the boundary check.

## Actual augmented minors at all six killed marks

For completeness the generated matrix consists of M together with projected integral card cycle basis vectors. By exact column reduction the pivot bank uses only columns of M: no card-cycle columns are needed in these six cases. Select the pivot rows in sorted order and append the residual nonpivot row, then append pi z to the pivot columns. Exact unit-pivot reduction gives these determinants, independently checked mod101 and mod103:

| parent / mark | z words | F rows | H rows | F(pi z) | minor order | integer det | mod101 | mod103 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 40012034 / 6 | 25 | 18 | 2 | 1 | 526 | -1 | 100 | 102 |
| 40026760 / 1 | 28 | 41 | 6 | -1 | 526 | 1 | 1 | 1 |
| 19398818 / 0 | 19 | 13 | 1 | -1 | 399 | 1 | 1 | 1 |
| 69484624 / 7 | 19 | 13 | 1 | 1 | 399 | -1 | 100 | 102 |
| 11018805 / 0 | 21 | 24 | 4 | 1 | 449 | 1 | 1 | 1 |
| 100708432 / 7 | 19 | 19 | 2 | -1 | 449 | 1 | 1 | 1 |

The named rows and columns are recoverable from the returned minorRows/minorColumns lists; the final column is the explicitly returned projected cycle. The exact unit test, not two-prime agreement, certifies that each displayed minor is ±1.

## Reproducible exact construction

Generate ordered allowed words lexicographically and allocate raw row names at their first occurrence. Integer sparse column elimination tracks the kernel with gcd normalization; then eliminate the projected full boundary and card cycles. Pick a nonzero residual of a projected parent cycle. Back-substitute on pivot rows to build its annihilating functional, and solve a separate old-card raw coboundary identity. Finally choose the shortest generated kernel vector with nonzero pairing, verify the three conditions above, and replay the named minor by both integer unit elimination and finite-field determinants. No external rank library or unsafe arithmetic is used.

```js
function decode(n,x){let A=Array.from({length:n},()=>Array(n).fill(0));for(let a=n-1;a>=0;a--)for(let b=n-1;b>a;b--){A[a][b]=x%2;A[b][a]=1-x%2;x=Math.floor(x/2)}return A}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function add(X,Y,u,w){let z=new Map();for(let [k,x]of X)if(x*u)z.set(k,x*u);for(let[k,x]of Y){let a=(z.get(k)||0n)+w*x;if(a)z.set(k,a);else z.delete(k)}return z}
function norm(X,Y){let g=0n;for(let x of X.values())g=gcd(g,x);for(let y of Y.values())g=gcd(g,y);if(g>1n){for(let[k,x]of X)X.set(k,x/g);for(let[k,y]of Y)Y.set(k,y/g)}}
function elimination(cols,track=true){let B=new Map,ker=[],piv=[];for(let i=0;i<cols.length;i++){let X=new Map(cols[i]),Y=new Map([[i,1n]]);while(X.size){let p=Math.min(...X.keys()),a=X.get(p);if(!B.has(p)){B.set(p,[X,Y]);piv.push(i);break}let [U,V]=B.get(p),b=U.get(p),g=gcd(a,b);X=add(X,U,b/g,-a/g);Y=track?add(Y,V,b/g,-a/g):new Map;norm(X,Y)}if(!X.size)ker.push(Y)}return {B,ker,piv}}
function build(A,v){let n=A.length,P=[[[]]];for(let i=1;i<=5;i++)P.push(P[i-1].flatMap(w=>Array.from({length:n},(_,x)=>x).filter(x=>!w.includes(x)&&(!w.length||A[w.at(-1)][x])).map(x=>[...w,x])));let names3=[],ix3=new Map;function id3(w){let k=w.join("");if(!ix3.has(k))ix3.set(k,names3.length),names3.push(k);return ix3.get(k)}
let raw3=P[4].map(w=>new Map(w.map((_,i)=>[id3(w.filter((_,j)=>i!==j)),i%2?-1n:1n])));let old=P[4].map((w,i)=>i).filter(i=>!P[4][i].includes(v));let oldker=elimination(old.map(i=>raw3[i])).ker.map(t=>new Map([...t].map(([j,x])=>[old[j],x])));let C=elimination(raw3).ker;let R=[],I=new Map;function id(w){let k=w.join("");if(!I.has(k))I.set(k,R.length),R.push(k);return I.get(k)}
let A4=P[5].map(w=>{let z=new Map;for(let i=0;i<5;i++){let f=w.filter((_,j)=>j!==i),bad=f.some((x,j)=>j>0&&!A[f[j-1]][x]);if(bad||!f.includes(v))z.set(id(f),i%2?-1n:1n)}return z});
function project(z){let X=new Map;for(let [i,x]of z)if(!P[4][i].includes(v))X.set(id(P[4][i]),x);return X}
let cols=A4.concat(oldker.map(project)),{B,piv}=elimination(cols,false);
function reduce(X){X=new Map(X);for(let p of [...B.keys()].sort((a,b)=>a-b))if(X.has(p)){let U=B.get(p)[0],a=X.get(p),b=U.get(p),g=gcd(a,b);X=add(X,U,b/g,-a/g);norm(X,new Map)}return X}
let z,res;for(let c of C){let r=reduce(project(c));if(r.size){z=c;res=r;break}}if(!z)throw Error("no mixed quotient");
let e=Math.min(...res.keys()),F=new Map([[e,1n]]);for(let p of [...B.keys()].sort((a,b)=>b-a)){let U=B.get(p)[0],s=0n;for(let[k,x]of U)if(k!==p)s+=x*(F.get(k)||0n);if(s){let b=U.get(p),g=gcd(s,b);for(let[k,x]of F)F.set(k,x*(b/g));F.set(p,-s/g)}norm(F,new Map)}
function dot(X,F){let s=0n;for(let[k,x]of X)s+=x*(F.get(k)||0n);return s}
if(cols.some(c=>dot(c,F)))throw Error("not annihilator");if(!dot(project(z),F))throw Error("zero pairing");let candidates=C.filter(c=>dot(project(c),F)!==0n).sort((a,b)=>a.size-b.size);z=candidates[0];let b=new Map;for(let[i,x]of z)b=add(b,raw3[i],1n,x);if(b.size)throw Error("cycle");let H=new Map,den=1n,cb=elimination(old.map(i=>raw3[i])).B;for(let p of [...cb.keys()].sort((a,b)=>b-a)){let [U,Y]=cb.get(p),s=0n,t=0n;for(let[k,x]of Y)t+=x*dot(project(new Map([[old[k],1n]])),F);for(let[k,x]of U)if(k!==p)s+=x*(H.get(k)||0n);let b=U.get(p),a=t*den-s,g=gcd(a,b);for(let[k,x]of H)H.set(k,x*(b/g));if(a)H.set(p,a/g);den*=b/g;if(den<0n){den=-den;for(let[k,x]of H)H.set(k,-x)}let q=den;for(let x of H.values())q=gcd(q,x);den/=q;for(let[k,x]of H)H.set(k,x/q)}if(old.some(i=>dot(raw3[i],H)!==den*dot(project(new Map([[i,1n]])),F)))throw Error("card functional");
let arr=(X,nn)=>[...X].map(([k,x])=>[nn[k],String(x)]).sort((a,b)=>a[0].localeCompare(b[0]));
let rowbank=[...B.keys()].sort((a,b)=>a-b).concat(e),colbank=piv.map(i=>cols[i]).concat(project(z));let ri=new Map(rowbank.map((x,i)=>[x,i]));function md(p){let M=new Map,det=1,perm=[];for(let w of colbank){let a=new Map([...w].filter(([k])=>ri.has(k)).map(([k,x])=>[ri.get(k),Number((x%BigInt(p)+BigInt(p))%BigInt(p))]).filter(([k,x])=>x));while(a.size){let k=Math.min(...a.keys()),t=a.get(k);if(!M.has(k)){det=det*t%p;let i=1;while(i*t%p!==1)i++;for(let[j,x]of a)a.set(j,x*i%p);M.set(k,a);perm.push(k);break}for(let[j,x]of M.get(k)){let s=((a.get(j)||0)-t*x)%p;if(s<0)s+=p;if(s)a.set(j,s);else a.delete(j)}}if(!a.size)return 0}for(let i=0;i<perm.length;i++)for(let j=i+1;j<perm.length;j++)if(perm[i]>perm[j])det=(p-det)%p;return det}function detUnits(){let M=new Map,det=1n,perm=[];for(let w of colbank){let a=new Map([...w].filter(([k])=>ri.has(k)).map(([k,x])=>[ri.get(k),x]));while(a.size){let k=Math.min(...a.keys()),t=a.get(k);if(!M.has(k)){if(t!==1n&&t!==-1n)return "nonunit "+String(t);det*=t;for(let[j,x]of a)a.set(j,x*t);M.set(k,a);perm.push(k);break}a=add(a,M.get(k),1n,-t)}if(!a.size)return "zero"}for(let i=0;i<perm.length;i++)for(let j=i+1;j<perm.length;j++)if(perm[i]>perm[j])det=-det;return String(det)}let mods=[101,103].map(md);let exactDet=detUnits();return {n,v,code:40012034,modDet:mods,exactDet,cardPivots:piv.filter(i=>i>=A4.length).length,minorOrder:rowbank.length,minorRows:rowbank.map(i=>R[i]),minorColumns:piv.map(i=>i<A4.length?P[5][i].join(""):"card"+(i-A4.length)),rows:R.length,rank:piv.length,cycle:arr(z,P[4].map(w=>w.join(""))),cardCoboundary:arr(H,names3),cardDen:String(den),functional:arr(F,R),pairing:String(dot(project(z),F)),cardCycles:oldker.length,parentCycles:C.length,pivotMinor:{cols:piv,rows:[...B.keys()].sort((a,b)=>a-b),extra:e},A:A.map(x=>x.join(""))}
}

for(const [k,v] of [[40012034,6],[40026760,1],[19398818,0],[69484624,7],[11018805,0],[100708432,7]]){let q=build(decode(8,k),v);q.code=k;console.log(q)}
```

Three archive lenses: [literal boundary rows](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [zero inclusion despite equal ranks](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9), and [Frobenius/gluing distinction](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The peer's marked intermediate quotient similarly survives forgetting the flattened rank only if the literal map is preserved. Here the integral certificate includes the forgotten actual rows, rather than relying on a scalar Smith index. This is the archived distinct-word convention, not a general GLMY homology or Chan–Pak theorem.