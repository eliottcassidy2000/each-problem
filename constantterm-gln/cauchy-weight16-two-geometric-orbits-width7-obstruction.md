# Weight (2,2,3,3,3,3) over F2: the shell obstruction reduces to two geometric orbits

This independently compresses [the peer width-seven exhaustive counterexample](https://github.com/eliottcassidy2000/each-problem/blob/main/research-index/constantterm-gln-shell-counterexample-weight16-width7-20261230.md). It is solely a finite simultaneous rank-flag result, not a counterexample to the full GL(n) World or RH. The previously verified shell inequalities remain unchanged.

## Four 3-cells force an F8 normal form

View the columns of each named block restricted to the first six flag rows as a subspace of V=F2^6. The four weight-three blocks C0,C1,C2,C3 have pairwise trivial intersection, hence are pairwise complementary. Normalize the first two to U⊕0 and 0⊕U, U=F2³. Normalize the third to the graph of the identity by independent GL(U) changes. The fourth is the graph of an invertible f such that f+I is invertible. Its characteristic polynomial has no linear factor over F2, hence is one of the two irreducible cubics. Swapping the first two blocks replaces f by f^-1, interchanging the two irreducible cubics. After choosing a basis of U we may therefore take U=F8=F2[α]/(α³+α+1), and the four subspaces are precisely the slopes 0,∞,1,α. This is an intrinsic normalization of every putative flag, not an assumption that the original construction came from an extension field.

Let A,B be the two weight-two column subspaces. The necessary width-six conditions include
```
dim(A+C_i)=dim(B+C_i)=5,
dim(A+B)=4,
dim(A+B+C_i)=6.
```
At width five the kernel of V→F2⁵ is a nonzero one-dimensional line ℓ which misses A+B and every A+C_i, B+C_i (otherwise these projections have rank too small). All these conditions are intrinsic to the width-six block configuration.

## Only two physical configuration orbits

Encode elements (x,y)∈F8² as x+8y using coefficients in the polynomial basis. Enumerate each 2-dimensional F2 subspace once. Of the 651 two-planes only 105 meet each C_i trivially. Among these, exactly 2730 unordered pairs satisfy the width-six conditions, and exactly 126 pairs admit a width-five kernel line. In every one of those 126 pairs the kernel is unique.

The group of semilinear F8 plane transformations preserving the four slope subspaces acts on these 126 pairs. It has 84 elements and two orbits of sizes 84 and 42. Representatives, including the actual width-five line generator, are
```
orbit 84: A={0,10,20,30}, B={0,11,33,42}, ℓ=55;
orbit 42: A={0,10,23,29}, B={0,22,43,61}, ℓ=49.
```
These finite counts are reproduced below; using only a subgroup of the full F2 symmetry is sufficient since every admissible pair is explicitly covered. No width-one through width-four assumptions enter this reduction.

## The width-seven lift is impossible in both orbits

A lift of a block from six to seven rows is its graph under a linear functional to F2 (its projected dimension is already saturated). By adding a linear functional on V to the seventh coordinate we can normalize the lift of both C0,C1 to zero simultaneously. Thus there are only 4·4·8·8=1024 configurations to check per orbit, from the functional on A,B,C2,C3. In both orbits:
- 64 pass all four weight-seven tests A+B+C_i;
- exactly one passes every weight-eight test A+C_i+C_j and B+C_i+C_j;
- that unique survivor fails the weight-nine test C0+C1+C2, in fact its C2 is also lifted by the zero functional.

In orbit 84 the unique functional codes are (1,2,0,7), in orbit 42 (3,1,0,0), with the basis convention below. The first fails on {C0,C1,C2} (rank six), and the second on all four triples of C-blocks. Since C0,C1 already span the constant six-dimensional graph, this final failure is visible without any further elimination. This gives a much smaller geometric obstruction, reducing the earlier 2304 width-six row histories to two genuine block configurations.

## Standalone finite proof

```js
const F=[0,1,2,3,4,5,6,7];
function mul(a,b){let z=0;while(b){if(b&1)z^=a;b>>=1;a<<=1;if(a&8)a^=11}return z}
function frob(a,t){for(let i=0;i<t;i++)a=mul(a,a);return a}
const C=[F.map(x=>x),F.map(x=>8*x),F.map(x=>x|8*x),F.map(x=>x|8*mul(x,2))];
function plus(A,B){let S=new Set();for(let a of A)for(let b of B)S.add(a^b);return [...S]}
const size=(A,B)=>plus(A,B).length, key=A=>A.slice().sort((x,y)=>x-y).join(",");
let subs=[];
for(let a=1;a<64;a++)for(let b=a+1;b<64;b++)if(b<(a^b)){
 let V=[0,a,b,a^b];if(C.every(s=>size(V,s)===32))subs.push(V);
}
let pairs=[],feasible=[];
for(let i=0;i<subs.length;i++)for(let j=i+1;j<subs.length;j++){
 let a=subs[i],b=subs[j],w=plus(a,b);
 if(w.length!==16||!C.every(c=>size(w,c)===64))continue;
 let bad=new Set(w);
 for(let c of C){for(let x of plus(a,c))bad.add(x);for(let x of plus(b,c))bad.add(x)}
 let L=Array.from({length:63},(_,i)=>i+1).filter(x=>!bad.has(x));
 pairs.push({i,j,L});if(L.length)feasible.push({i,j,L});
}
if(subs.length!==105||pairs.length!==2730||feasible.length!==126||feasible.some(p=>p.L.length!==1))throw Error("prefix counts");
let cs=new Set(C.map(key)),idx=new Map(subs.map((s,i)=>[key(s),i]));
let allowed=new Set(feasible.map(p=>p.i+","+p.j)),actions=[];
for(let a of F)for(let b of F)for(let c of F)for(let d of F)if(mul(a,d)^mul(b,c))
 for(let t=0;t<3;t++){
  let f=z=>{let x=frob(z&7,t),y=frob(z>>3,t);return (mul(a,x)^mul(b,y))|8*(mul(c,x)^mul(d,y))};
  if(C.every(s=>cs.has(key(s.map(f)))))actions.push(subs.map(s=>idx.get(key(s.map(f)))));
 }
let seen=new Set(),reps=[];
for(let p of feasible){if(seen.has(p.i+","+p.j))continue;let orbit=new Set();
 for(let a of actions){let x=a[p.i],y=a[p.j];orbit.add([Math.min(x,y),Math.max(x,y)].join(","));}
 for(let k of orbit){if(!allowed.has(k))throw Error("orbit");seen.add(k)}
 reps.push({A:subs[p.i],B:subs[p.j],L:p.L,size:orbit.size});
}
if(actions.length!==84||reps.map(r=>r.size).join()!=="84,42"||seen.size!==126)throw Error("orbit count");
function parity(x){x^=x>>4;x^=x>>2;x^=x>>1;return x&1}
function lift(V,z){let basis=[];for(let x of V)if(x){
 let w=x;for(let v of basis){let j=31-Math.clz32(v);if(w>>j&1)w^=v}
 if(w){basis.push(w);basis.sort((a,b)=>b-a)}
 }let out=[];
 for(let i=0;i<1<<basis.length;i++){let v=0;for(let j=0;j<basis.length;j++)if(i>>j&1)v^=basis[j];out.push(v|64*parity(i&z))}
 return out;
}
for(let R of reps){let h=[0,0,0,0],candidate=[];
 for(let p=0;p<4;p++)for(let q=0;q<4;q++)for(let r=0;r<8;r++)for(let s=0;s<8;s++){
  let a=lift(R.A,p),b=lift(R.B,q),D=[C[0],C[1],lift(C[2],r),lift(C[3],s)],W=plus(a,b);
  h[0]++;if(!D.every(c=>size(W,c)===128))continue;
  h[1]++;let ok=true;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let v=plus(D[i],D[j]);if(size(a,v)!==128||size(b,v)!==128)ok=false}
  if(!ok)continue;h[2]++;candidate.push([p,q,r,s]);
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++)if(size(plus(D[i],D[j]),D[k])!==128)ok=false;
  if(ok)h[3]++;
 }
 if(h.join()!=="1024,64,1,0")throw Error("lift");
 console.log(R,h,candidate);
}
```

## Scope and source lenses

- [Mixed-weight shell bound](https://github.com/eliottcassidy2000/each-problem/commit/ac2c745bd8734bacc1340db4ab67437b96e141a4) counts available projective lines but not the common field frame.
- [Critical-minor chart](https://github.com/eliottcassidy2000/each-problem/commit/cf3ca5d4a1ee10cd213bc27a0b5dc9cf31745c5b) pins the simultaneous rank condition; our argument isolates the first failing triple of named 3-blocks.
- [Frobenius projective-degree screen atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ramified-frobenius/README.md) illustrates keeping the physical ratio field; here the four complementary three-cells actually force an F8 frame, unlike unconstrained mixed-weight flags.

The remaining question is a genuinely enumeration-free proof of the small two-orbit lift obstruction, or a general geometric criterion for larger mixed-weight banks. Width-seven impossibility and the earlier full finite shell counterexample are now independently audited.
