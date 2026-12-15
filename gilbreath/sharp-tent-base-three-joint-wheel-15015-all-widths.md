# The joint wheel 15015 admits power-of-three scales at every width

The separate [3·5·7·11 and 3·5·7·13 certificates](https://github.com/eliottcassidy2000/math/blob/cbeda853bf3ad746aae8c376f2aa371a6a187706/research/nemenyi_gilbreath_power_three_four_wheel_all_widths.md) need not choose the same signs. In fact their full union wheel \(3\cdot5\cdot7\cdot11\cdot13=15015\) still admits a common sign word at **every** width parameter, at any prescribed scale \(3^e\), \(e\ge1\). Entrance and translation are allowed to depend on width. This is modular admissibility at the listed primes, not admissibility at larger primes or actual prime occurrence.

## Bitset transfer and exact return

Apply the [shared central-gap seam](https://github.com/eliottcassidy2000/math/blob/ee1e1cdba9c35f8a66be49d4d17c4bfed4d245c0/research/gilbreath_base_five_tent_scale_wheel_3003_cutoff_20261215.md) after normalizing by the scale on \(P=5005=5\cdot7\cdot11\cdot13\). At height residue \(v\), store final-label residues after the current gap in a single bitset \(F[v]\); write \(U\) for the unit bitset and \(\operatorname{Rot}_a\) for rotation by \(a\) modulo \(P\). The first two equal gaps require ending label \(t\) and earlier labels \(t-2v,t-4v\) to be units. The initial row is therefore \(U\cap\operatorname{Rot}_{2v}U\cap\operatorname{Rot}_{4v}U\). For rising step \(j\), the new row is
\[
F'[v]=U\cap\operatorname{Rot}_{2v}\bigl(F[v-j]\cup F[v+j]\bigr).
\]
The starting state and all moves are equivariant under \((v,t)\mapsto(-v,-t)\). Consequently the seam condition \((v,t),(v,2v-t)\in F\) is equivalent to a nonempty intersection of \(F[v]\) with \(\operatorname{Rot}_{2v}F[-v]\). This avoids reversing a bitset or inspecting the individual terminal residues.

The entire frontier at step 5005 equals the frontier at step 10010, not just in cardinality. The step increments are periodic modulo 5005, so all subsequent frontiers repeat. Every one of the initial 10010 steps passed the exact seam test. At the inactive 3-wheel take the actual starting label nonzero and actual first half-gap zero modulo 3; all successive half-gaps remain zero there. CRT combines these with the normalized residues modulo 5005. The initial gap can then be increased by a multiple of 15015 to make the chosen signed finite profile positive. No common witness across *different* widths is needed.

The replay also certifies all-width survival for the listed proper subsets and several triples involving 17 or 19 (with 3 adjoined when the scale is a positive power of 3). Controls reproduce the known complete-walk cutoffs 31 and 71 for the unit wheels 105 and 3003.

```js
function lattice(ps,B){
 const P=ps.reduce((a,b)=>a*b,1),one=1n,mask=(one<<BigInt(P))-one;
 let units=0n;
 for(let j=P-1;j>=0;j--) units=(units<<one)|BigInt(+ps.every(p=>j%p));
 const neg=Array.from({length:P},(_,v)=>(P-v)%P);
 const shift=Array.from({length:P},(_,v)=>BigInt(2*v%P)), rest=shift.map(x=>BigInt(P)-x);
 const rot=(x,v)=>((x<<shift[v])|(x>>rest[v]))&mask;
 const init=Array.from({length:P},(_,v)=>{const b=rot(units,v);return units&b&rot(b,v)});
 let F=init, G=new Array(P), last=0, gone=0, equalAt=0, misses=[], sample=[];
 let prev=init;
 for(let j=1;j<=B;j++){
  const h=j%P;
  let hit=false,nonzero=0;
  for(let v=0;v<P;v++){
   let a=v+h,b=v-h;if(a>=P)a-=P;if(b<0)b+=P;
   G[v]=rot(F[a]|F[b],v)&units;
   if(G[v])nonzero++;
  }
  for(let v=0;v<P;v++)if(G[v]&rot(G[neg[v]],v)){hit=true;break;}
  if(hit)last=j;else misses.push(j);
  if(j%25===0||j===B)sample.push([j,nonzero,hit]);
  if(!nonzero){gone=j;break;}
  if(j%P===0){
   const same=G.every((x,i)=>x===prev[i]);
   if(same){equalAt=j;break;}
   prev=G.slice();
  }
  [F,G]=[G,F];
 }
 return {P,last,gone,equalAt,misses,sample};
}
for(const [ps,last,dead,repeat] of [
 [[3,5,7],31,37,0], [[3,7,11,13],71,97,0],
 [[5,7,11],770,0,770],[[5,7,13],910,0,910],[[5,11,13],1430,0,1430],
 [[7,11,13],2002,0,2002],[[5,7,11,13],10010,0,10010],
 [[5,7,17],1190,0,1190],[[5,11,17],1870,0,1870],[[5,13,17],2210,0,2210],
 [[7,11,17],2618,0,2618],[[7,13,17],3094,0,3094],[[11,13,17],4862,0,4862],
 [[5,7,19],1330,0,1330],[[5,11,19],2090,0,2090],[[5,13,19],2470,0,2470],
 [[7,11,19],2926,0,2926],
]){
 const z=lattice(ps,repeat||dead);
 if(z.last!==last||z.gone!==dead||z.equalAt!==repeat||(repeat&&z.misses.length))throw Error(ps);
 console.log(ps,z.last,z.gone,z.equalAt);
}
```
