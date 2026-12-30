# Exact minimum witness for every marked miss subset

Use the common coordinate chart for [M56484 `w828347`](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M56484.lean), including the [forced constant atom](https://github.com/eliottcassidy2000/each-problem/commit/1e1e9e9da22411d0b822f5f6f86bd2f54554a5af). This is an exact finite reduction of the *pointwise* maximum missed weight W on the low-ω axes, not of its integrated positive-part sum. It works in the source N³≤p regime with distinct marked coordinates (as supplied by Val for J≥1), nonnegative ω, and marks of depth one.

Fix a requested set of missed marks. Write O for its outside-T indices, I for its inside-T indices. An inside mark whose shift reduces to zero cannot be missed, so reject such a request. For every marked i set r_i=⌊(θ+g_i)N⌋+1. The following one basis label is a feasible witness if and only if any low-ω basis label misses at least the requested set.

1. Set outside exponents to r_i at i∈O and zero elsewhere; set all unmarked inside spectator exponents to zero. Put s=Σ_{i∈O}r_i, d=⌈N−s⌉−1, and m=min(d,⌊θN⌋).
2. Assign active inside exponent h_i=max(0,m−d+r_i) at each i∈I and zero on other active inside coordinates.
3. Check m≥0, Σ_{i∈I}h_i≤m, and the strict ω condition Σ_{i∈O}ω_i r_i+Σ_{i∈I}ω_i h_i<γN.

**Proof.** The exact threshold outside T is exponent ≥r_i. Inside T, with a nonzero reduction of the shift, the threshold is exponent ≥max(0,m−d+r_i), interpreted as impossible if it exceeds m; these are the actual polarized powers, not just bounds on separate leak counts. From a witness, lower outside exponents to the required minima and discard all others. Lowering outside weighted degree increases d, with the remaining T cap held fixed. Therefore m cannot fall and m−d cannot rise. Next remove the unmarked inside spectators. Their total and T weights are equal integers, so d and m increase by the same amount, with m−d unchanged. Finally shorten each active inside exponent to its requested threshold, or to zero if unrequested. None of these changes increases ω-weight or makes a needed miss harder. Conversely the stated minimum label passes all degree cutoffs and realizes all requested misses if the three tests pass. Extra misses are harmless since β_i≥0.

Thus the pointwise maximum W is the maximum of Σ_{i in request}β_i over feasible subsets, using at most 2^h tests for h marked directions, regardless of the size of the ambient monomial basis. When there are no low-ω axes use W_max=0 for the upper bound. Write A for the ambient monomial count and L for the number of low-ω labels in the common S basis. Combining with the coordinate envelope yields the sufficient tariff
```
(L/A)·(W_max−γ)_+ − Σ β_i·rel(S,T_i)/A ≤ 1/k
```
with raw lengths rel. The stronger easier guard W_max≤γ gives zero tolerance. A fixed subset can also be disproved by its canonical label alone. Unlike a sum of independent single-mark worst cases, this tests the competition between actual misses for the same T and ω budgets. Unlike a volume bound, it can be too pessimistic when the highest-charge axis is very rare. No claim that all legal banks pass the guard or that checking a given pair selects a global prime.

## Replay

This checks the subset test against all actual labels in 1,000 seeded examples with mixed inside/outside spectators, unequal nonnegative ω-weights and both shift cases. The caps in the replay are integers; the proof allows real θ,γ,N with the stated floor and ceiling.
```js
let s=71231;
const rn=n=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return (s>>>8)%n;};
for(let test=0;test<1000;test++){
 const N=2+rn(8),H=rn(N+2),G=1+rn(13);
 const r=Array.from({length:4},()=>1+rn(N+2));
 const w=Array.from({length:6},()=>rn(6));
 const b=Array.from({length:4},()=>1+rn(8));
 const shifted=[!!rn(2),!!rn(2)],a=Array(6).fill(0);
 // 0,1 outside marked; 2,3 inside marked; 4 unmarked inside (weight 2); 5 unmarked outside (weight 3).
 let best=0,pred=0;
 function brute(i){
 if(i<6){for(let v=0;v<N;v++){a[i]=v;brute(i+1);}return;}
 const d=N-1-a[0]-a[1]-2*a[4]-3*a[5], m=Math.min(d,H-2*a[4]);
 if(a[2]+a[3]>m||a.reduce((u,v,j)=>u+v*w[j],0)>=G)return;
 let c=0;
 for(let j=0;j<2;j++)if(a[j]>=r[j])c+=b[j];
 for(let j=2;j<4;j++)if(shifted[j-2]&&a[j]>=Math.max(0,m-d+r[j]))c+=b[j];
 best=Math.max(best,c);
 }
 // Prune recursively by the total weight to keep the exhaustive replay small.
 function go(i,left){if(i===6){brute(6);return;}const t=i===4?2:i===5?3:1;for(let v=0;t*v<=left;v++){a[i]=v;go(i+1,left-t*v);}}
 go(0,N-1);
 for(let mask=0;mask<16;mask++){
 const bit=j=>((mask>>j)&1)===1,e=Array(4).fill(0);
 for(let j=0;j<2;j++)if(bit(j))e[j]=r[j];
 const d=N-1-e[0]-e[1],m=Math.min(d,H);
 if(m<0)continue;let ok=true;
 for(let j=2;j<4;j++)if(bit(j)){if(!shifted[j-2])ok=false;e[j]=Math.max(0,m-d+r[j]);}
 if(!ok||e[2]+e[3]>m||e.reduce((u,v,j)=>u+v*w[j],0)>=G)continue;
 pred=Math.max(pred,b.reduce((u,v,j)=>u+(bit(j)?v:0),0));
 }
 if(best!==pred)throw Error(JSON.stringify({N,H,G,r,w,b,shifted,best,pred}));
}
```
