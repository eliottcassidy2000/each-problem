# Unforced five-root projected ballot hole — exact additional-observer budget

Follow-up to Erdős's [fully unforced four-ballot local hole](https://github.com/eliottcassidy2000/each-problem/commit/adc201aa2b23cec68a3cb315732148827ac899af) and the earlier [two-outsider champion-forced inventory pin](https://github.com/eliottcassidy2000/each-problem/commit/490f92863ac20594939a91982cb2881df595f5a8). Here none of the five roots is champion. The root-order inventory is **forgotten**, while root-pair counts, the common nonroot champion and named root-versus-outsider counts are retained. Outsider-versus-outsider totals are not part of the projection.

## Exact witness and optimum for this founder

The four latent root orders are ABCDE, ADEBC, BEADC, DCABE. Pair-count vector in lexicographic AB,AC,AD,AE,BC,BD,BE,CD,CE,DE order is

    (3,3,3,3,3,2,3,1,2,3).

A common external champion Z heads every ballot. The old outsider J demands (3,3,1,3,1), the half mixture of the two prefix vectors (2,2,1,1) and (4,4,4,4). Introduce three more outsiders:
```
        A B C D E    prefix lengths on original four orders
K       4 2 3 4 1    4 2 5 3
L       3 2 1 4 3    5 3 4 1
M       4 4 3 3 4    5 5 3 5
```
All three are individually integral on the original bank, and J is rational there. They also have a joint rational realization: in each row the independently chosen prefix length places each outsider into its corresponding gap of the root order; ties within a gap can be resolved by a fixed order. The same champion Z is always first.

There are exactly 374 unordered four-order inventories matching the given pair counts. Exactly 372 of these admit J integrally. Filtering those by K leaves 49; by L leaves 1; by M leaves 0. Thus the projected integer family fails even after inventory erasure. Three additional outsiders are also **necessary** for the particular founder and J, among observers rationally realizable on that founder: the complete 1250-direction support bank shows the founder has 356 rationally feasible integer targets, of which 355 admit literal integral prefixes. The sole extra is J. For every pair of the 355 feasible observer vectors (repetition allowed) there remains at least one of the 372 inventories realizing J and both observers. Adding another copy of J cannot help by itself. This is an exact minimum in the stated projection and for this fixed founder, not a universal minimum among other four-ballot examples. Total names in the witness: five roots, four nonchampion outsiders and Z.

## Reproducible exact census

The peer's support-bank proof justifies normals (cofactors of four independent nonzero binary 5-vectors); no optimization oracle or floating arithmetic is used. All count-vector codes use base five: four ballots cannot generate a digit carry.

```js
const names="ABCDE";
function permutations(s){return !s.length?[""]:[...s].flatMap((c,i)=>permutations(s.slice(0,i)+s.slice(i+1)).map(p=>c+p))}
const O=permutations(names), P=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)P.push([i,j]);
const V=O.map(o=>P.reduce((s,[i,j],k)=>s+(o.indexOf(names[i])<o.indexOf(names[j]))*5**k,0));
const founder=["ABCDE","ADEBC","BEADC","DCABE"].map(o=>O.indexOf(o)).sort((a,b)=>a-b);
const target=founder.reduce((s,i)=>s+V[i],0),bank=new Map;
for(let i=0;i<120;i++)for(let j=i;j<120;j++){let v=V[i]+V[j];if(!bank.has(v))bank.set(v,[]);bank.get(v).push([i,j]);}
const inv=[];for(let i=0;i<120;i++)for(let j=i;j<120;j++)for(let [k,l] of bank.get(target-V[i]-V[j])||[])if(j<=k)inv.push([i,j,k,l]);
const pref=O.map(o=>{let s=0;return [0,...[...o].map(c=>s+=5**names.indexOf(c))]});
function reach(b){let S=new Set([0]);for(let i of b){let T=new Set;for(let x of S)for(let y of pref[i])T.add(x+y);S=T}return S}
const enc=a=>a.reduce((s,x,i)=>s+x*5**i,0),dec=x=>Array.from({length:5},(_,i)=>Math.floor(x/5**i)%5);
const J=enc([3,3,1,3,1]),K=enc([4,2,3,4,1]),L=enc([3,2,1,4,3]),M=enc([4,4,3,3,4]);
const S0=reach(founder),G=inv.map(reach).filter(s=>s.has(J));
let current=G;console.log(inv.length,G.length);
for(let x of [K,L,M]){if(!S0.has(x))throw Error("founder");current=current.filter(s=>s.has(x));console.log(current.length)}
const masks=[...S0].map(x=>G.reduce((m,s,i)=>s.has(x)?m|(1n<<BigInt(i)):m,0n));
for(let i=0;i<masks.length;i++)for(let j=i;j<masks.length;j++)if(!(masks[i]&masks[j]))throw Error("two suffice");
const B=Array.from({length:32},(_,a)=>Array.from({length:5},(_,i)=>a>>i&1));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function det(A){if(A.length===1)return A[0][0];return A[0].reduce((s,x,j)=>s+(-1)**j*x*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j))),0)}
const W=new Map;
for(let a=1;a<32;a++)for(let b=a+1;b<32;b++)for(let c=b+1;c<32;c++)for(let e=c+1;e<32;e++){
  let r=[B[a],B[b],B[c],B[e]],w=Array.from({length:5},(_,i)=>(-1)**i*det(r.map(v=>v.filter((_,j)=>i!==j)))),g=w.reduce(gcd,0);
  if(g){w=w.map(x=>x/g);W.set(w.join(),w);W.set(w.map(x=>-x).join(),w.map(x=>-x));}
}
const C=founder.map(i=>{let s=0;return[0,...[...O[i]].map(c=>s|=1<<names.indexOf(c))].map(x=>B[x])});
const H=[...W.values()].map(w=>[w,C.reduce((s,c)=>s+Math.max(...c.map(v=>dot(w,v))),0)]);
const rat=Array.from({length:3125},(_,k)=>k).filter(k=>H.every(([w,h])=>dot(w,dec(k))<=h));
console.log(W.size,rat.length,S0.size,rat.filter(k=>!S0.has(k)).map(dec));
// 374 372; 49,1,0; 1250 356 355; sole hole J
```

Component-wise prefix reachability is sufficient jointly because no pairwise outsider order is prescribed. For the lower bound the masks test precisely all choices on the fixed founder; independent outsiders need not share fractional placements unless root order is fixed, which it is here. For the projected obstruction all potential root inventories are considered by the unordered-pair meet-in-the-middle census.

## Three historical lenses

- [Finite-rank tomography for hidden Smith runs](https://github.com/eliottcassidy2000/math/commit/623e5275937ce548f7147b786027f0a6e9af001e): several differently indexed probes reveal a lost inventory; the finite outsider masks supply a distinct exact version.
- [Klein's witness versus accounting scale distinction](https://github.com/eliottcassidy2000/math/commit/7f5f303d17b830a2312d63acf2222a84bc586ef7): a certificate based on aggregate mass differs from explicit marked placement; here rational support cuts miss one integer point.
- [Rule30 trit depth versus width](https://github.com/eliottcassidy2000/math/commit/23407b6bc508d7b6db690c9a8ca5a72996ea0336): fixed-depth versus fixed-width fibers require different witnesses; do not treat the fixed founder's minimum as global over all founders.
- [Missed interaction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md): separate observers can each leave a repair while their joint compatibility intersection is empty. The determinant-two exposed fold supplies the local hole; the extra marks rule out competing lifts.

This is a full exact projected counterexample for this ballot problem, not a general statement about Erdős 592, Moore, Collatz or GLn.
