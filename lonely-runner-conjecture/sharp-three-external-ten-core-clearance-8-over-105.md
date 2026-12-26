# Sharp three-external-speed clearance: 8/105 on ten-core sets

2026-12-26. Answers the three-train question following the [sharp two-external theorem](https://github.com/eliottcassidy2000/each-problem/commit/8eff66df6f6124f95b735897d95e75a6de9e636b). Let S be any ten-element subset of {1,…,13}, and let 14≤x<y<z be integers. Write M(V)=max_t min_(v∈V)||vt||. Then
```
M(S∪{x,y,z}) ≥ 8/105.
```
Equality occurs only for S={1,…,13} minus {4,6,13}, with (x,y,z)=(17,19,104). The time 8/105 is an exact witness at equality. This solves the specified continuous ten-core problem, not the unrestricted 13-speed problem or a bounded-denominator CRT variant.

## A uniform three-train component lemma

For 0<λ<1/6, use closed forbidden intervals |vt−k|≤λ. By the two-train lemma any connected component of the y,z union has length at most 4λ/y. It cannot bridge the gap (1−2λ)/x between two consecutive x-intervals, since 4λ/y≤4λ/x<(1−2λ)/x. Each component of all three trains therefore contains at most one x-interval. If it does, at most one component of the faster union can protrude from either endpoint. Its total length is at most 2λ/x+8λ/y≤10λ/x. If it does not, the faster-union bound applies. This is uniform in y/x and z/x. The same argument gives 22λ/x for four trains if λ<1/12; a sharp four-external classification would still need a new replay.

## Finite compiler and equality

Use λ=8/105. A strict interval of width w supplied by the ten-speed core survives the three additional trains if x>10λ/w. For the remaining two and one trains use their corresponding 4λ and 2λ cutoffs divided by the current strict width. The exact minimum widths over the encountered cores, one-extension cards, and two-extension cards are 29/4620, 3/1225, and 1/1260. All are positive, so no singleton-only intermediate case needs an unbounded search. The resulting successive ceilings are 121,124,192; keeping each card's own width reduces the actual tested counts to 7,662, 16,437 and 13,453. Every final card except the displayed equality card has a positive strict interval.

The code scales time by 210 so interval endpoints have integer numerators and small positive integer denominators. Merging closed forbidden intervals leaves exactly its strict good gaps on [0,1/2]; reflection covers the other half period. Strict-width zero on the last card proves no time has value greater than λ. Integer residues at time 8/105 prove the lower bound there.

```js
const run=(D=105,L=8)=>{
function width(V){let ls=[];for(const v of V)for(let k=0;2*k<=v;k++){let l=Math.max(0,2*(D*k-L)),r=Math.min(D*v,2*(D*k+L));ls.push([l,r,v]);}
ls.sort((a,b)=>a[0]*b[2]-b[0]*a[2]);let x=0,y=1,best=[0,1];function check(l,q){let p=l*y-x*q,d=q*y;if(p*best[1]>d*best[0])best=[p,d];}
for(const [l,r,v] of ls){if(l*y>x*v)check(l,v);if(r*y>x*v){x=r;y=v}}check(D,1);return best;}
const [F,N]=[Math.floor,13],cut=(L,w)=>w[0]?F(L*w[1]/w[0]):Infinity;
let counts=[0,0,0,0],maxes=[0,0,0],ties=[],mins=[[D,1],[D,1],[D,1]];
function pull(i,w){if(w[0]*mins[i][1]<mins[i][0]*w[1])mins[i]=w;}
for(let a=1;a<=N;a++)for(let b=a+1;b<=N;b++)for(let c=b+1;c<=N;c++){
const S=Array.from({length:N},(_,i)=>1+i).filter(t=>t!==a&&t!==b&&t!==c);counts[0]++;
const w=width(S);pull(0,w); const X=cut(20*L,w);maxes[0]=Math.max(maxes[0],X);if(!Number.isFinite(X))throw Error("core-zero");
for(let x=14;x<=X;x++){counts[1]++;let u=width([...S,x]);pull(1,u);const Y=cut(8*L,u);maxes[1]=Math.max(maxes[1],Y);if(!Number.isFinite(Y))throw Error("one-zero "+[a,b,c,x]);for(let y=x+1;y<=Y;y++){counts[2]++;let v=width([...S,x,y]);pull(2,v);const Z=cut(4*L,v);maxes[2]=Math.max(maxes[2],Z);if(!Number.isFinite(Z))throw Error("two-zero "+[a,b,c,x,y]);for(let z=y+1;z<=Z;z++){counts[3]++;if(!width([...S,x,y,z])[0]){ties.push([a,b,c,x,y,z]);if(ties.length>100)throw Error("ties");}}}}
}
return {counts,maxes,ties,mins};
};
const result=run();
if(String(result.counts)!=="286,7662,16437,13453"||
   String(result.maxes)!=="121,124,192"||
   String(result.ties)!=="4,6,13,17,19,104")throw Error("census");
const X=[1,2,3,5,7,8,9,10,11,12,17,19,104];
if(Math.min(...X.map(v=>{const r=8*v%105;return Math.min(r,105-r)}))!==8)
  throw Error("witness");
console.log(result);
```

Three archive lenses: the [exact three-speed ellipsoid audit](https://github.com/eliottcassidy2000/math/commit/e992d4902693884f291c04546f921f2e021fd4bd) motivates keeping equality separate from a sufficient relaxed certificate; [rare Platonic four-error neighbors](https://github.com/eliottcassidy2000/math/commit/cc63c9b81dd12a8cd4e33c4e29cd0a97d056f893) distinguish a rare literal residual from near agreement in aggregate geometry; the [marked Klein middle](https://github.com/eliottcassidy2000/math/commit/d4f0bad0b451087f7d147c3e2e1dc398e1b2b333) illustrates why the shared named interior, here the single slow component, survives changes of orientation.
