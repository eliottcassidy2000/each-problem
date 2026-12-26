# Prime 19 destroys the first contrast-four wheel core

For consecutive prime gaps beginning above 19, suppose every neighboring contrast is at most 4. Then the depth-h difference apex is 0 or 2 and equals the sum modulo 4 of the original gaps at the Lucas submask positions of h, in either regime:

| Gap cap | Every depth h at least | longest class-2 word | longest class-0 word |
|---:|---:|---:|---:|
| 94 or 96 | 915 | 915 | 475 |
| 98 | 1532 | 1532 | 475 |

These are finite interior cone statements. No dyadic restriction, no cap on the number of large gaps, and no assertion about the infinite prime-2 wall.

## Why the two-stage CRT replay is exact

The [six-prime graph](https://github.com/eliottcassidy2000/each-problem/commit/6d319496c17e8ad2195292a1cc1a956e3b554aca) uses states (v,d) with last gap d, current residue v, and both v and v−d units mod M=255255. Appending e requires |d−e|≤4 and v+e a unit. The lift adds coordinate s mod 19 and retains a state iff s and s−d are nonzero. Its edges update both residue coordinates.

First remove indegree-zero base states in topological order. There can be no edge from the residual core into a removed state: such an edge would have prevented deletion. Thus paths through the peeled region can be processed in that base order, propagating exact lifted path lengths into the core. Only the lifted core needs a second Kahn pass; include the incoming path lengths as initial scores, and initialize any other valid start to length one. All lifted core states are removed. For class 2 at caps 94 and 96, its base core has 238004 vertices and lifts to 4057393 valid states, all removed; at cap 98, 253868 base core vertices lift to 4327294 valid states, all removed. Acyclicity of this CRT lift is a property of the whole graph, not just of the previously named cycle.

For the nonlinear step, Dg/2 lies in {0,1,2}. At any depth, saturation of that alphabet forces every input to be extreme: induct on the parent attaining 2, then the adjacent parent attaining 0 has one new input, which runs through only x↦x or x↦2−x while all other entries are extreme. Thus a putative original apex 4 would make every first difference divisible by 4, forcing a monochromatic mod-4 gap word. A depth-h cone has h+1 gaps, too many by the table. With only 0 and 2 left, parity of the halved row and Lucas's theorem give the exact read. This uses [Euler's all-depth observation](https://github.com/eliottcassidy2000/each-problem/commit/77c026dde093fe755c971fb92f29a0a0e91f5b90).

## The old cycle has a stronger obstruction

On a monochromatic periodic gap word with contrast ≤4, let c encode the two gap residues mod 8. Then D^h(g)/4=(I+S)^h c over F₂ for every h≥1, S the cyclic shift. If some depth vanishes everywhere, choose a power 2^j≥h to get S^(2^j)c=c. Conversely a color period dividing 2^j gives extinction by that depth. Thus exact extinction is possible iff the color period is a power of two. The old odd cycle has both colors, so it gives a six-prime-wheel countermodel at **every** depth, not just dyadic depths. This does not certify prime realizability.

## Exact JS replay

```js
function lifted(m,p,g) {
 const L=g.length,U=new Uint8Array(m).fill(1),D=new Uint8Array(m*L),B=new Int32Array(m*L).fill(-1),base=[],T=[];let mm=m;
 for(let d=2;d<=mm;d++)if(mm%d===0){for(let i=0;i<m;i+=d)U[i]=0;while(mm%d===0)mm/=d;}
 const near=j=>[j-1,j,j+1].filter(k=>k>=0&&k<L);
 for(let v=0;v<m;v++)if(U[v])for(let j=0;j<L;j++){const y=(v-g[j]+m)%m;if(!U[y])continue;const i=v*L+j;B[i]=base.length;base.push(i);D[i]=near(j).filter(k=>U[(y-g[k]+m)%m]).length;if(!D[i])T.push(i);}
 for(let t=0;t<T.length;t++){const i=T[t],v=i/L|0,j=i%L;for(let k of near(j)){const y=(v+g[k])%m;if(U[y]&&--D[y*L+k]===0)T.push(y*L+k);}}
 const dep=new Uint16Array(base.length*p),Q=new Uint32Array((base.length-T.length)*p),I=new Uint8Array(base.length*p);let best=0,tail=0,total=0;
 for(const i of T){const v=i/L|0,j=i%L,a=B[i]*p;const E=near(j).flatMap(k=>{const x=(v+g[k])%m;return U[x]?[[B[x*L+k]*p,g[k]%p]]:[];});
   const shift=g[j]%p;for(let s=1;s<p;s++)if(s!==shift){const d=Math.max(1,dep[a+s]);if(d>best)best=d;for(const [b,w] of E){const t=(s+w)%p;if(t&&dep[b+t]<d+1)dep[b+t]=d+1;}}}
 for(const i of base)if(D[i]){const v=i/L|0,j=i%L,prev=(v-g[j]+m)%m,a=B[i]*p;const valid=near(j).filter(k=>D[prev*L+k]).map(k=>g[k]%p);
   const shift=g[j]%p;for(let s=1;s<p;s++)if(s!==shift){const y=(s-shift+p)%p,i=a+s;total++;I[i]=valid.filter(w=>y!==w).length;if(!I[i])Q[tail++]=i;}}
 for(let f=0;f<tail;f++){const a=Q[f],b=a/p|0,s=a%p,i=base[b],v=i/L|0,j=i%L,d=Math.max(1,dep[a]);best=Math.max(best,d);
   for(let k of near(j)){const y=(v+g[k])%m,jj=y*L+k;if(!D[jj])continue;const t=(s+g[k])%p;if(!t)continue;const w=B[jj]*p+t;if(dep[w]<d+1)dep[w]=d+1;if(--I[w]===0)Q[tail++]=w;}}
 return {m,p,n:base.length,peeled:T.length,total,tail,best};
}
for (const C of [94,96,98]) {
 for (const first of [2,4]) {
   const g=Array.from({length:1+Math.floor((C-first)/4)},(_,j)=>first+4*j);
   const z=lifted(255255,19,g);
   if(z.total!==z.tail || z.best!==(first===4?475:C===98?1532:915))
      throw Error(JSON.stringify(z));
   console.log(C,first,z);
 }
}
```
