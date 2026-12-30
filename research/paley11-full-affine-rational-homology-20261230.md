# Rational full affine homology representation of Paley11

2026-12-30. Follow-up to the [integral C11 module theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/0fd37adec09cb1446553f96293c940e257d3c5f1). Let G=C11⋊C5, multiplier generator m=3 mod11. The result is
 H5_Q ≅ Q[C5] inflated along G→C5,
 H6_Q ≅ Q[C5] ⊕ W,
where W is the dimension10 irreducible rational affine augmentation representation of C11⋊C5 (the deleted permutation representation of its 11 points). Thus H6 translation-invariants H6^C11 are a regular rational C5 module, and the nontrivial translation part is the standard 10-dimensional rational augmentation module. In particular over Q, the previously found regular C11 summand extends to the natural permutation module on 11 points plus a 4-dimensional inflated cyclotomic C5 module. The integral full affine gluing is not asserted.

## Explanation and trace calculation
The exact integral Betti proof gives H5=Z^5 and H6=Z^15, with translation trivial on H5 and regular⊕trivial^4 on H6 as C11 modules. In characteristic zero the translation coinvariant complex computes coinvariant homology. Use characteristic 101, prime not dividing 55, and exploit the integer full homology theorem to obtain the reduction of the integral translation-invariant homology lattice. All boundaries and actions of the multiplier on root banks are explicit from earlier unit-pivot bases.

For multiplier m=3, on the normalized root chain modules at degrees1..10 the traces are ALL zero; at degree0 trace1. On the translated coinvariant boundaries im d_(j+1) for j=0..9, ranks 0,5,15,55,150,305,390,300,150,30; traces ALL zero mod101. Therefore H5 and H6 translation-coinvariant multiplier traces are both 0 mod101. Those are reductions of integer rational traces with absolute value <=5, so both exactly zero over Q. Since C5 has only its trivial and its irreducible dimension4 rational representations, a rational dimension5 module of generator trace0 must be one trivial plus the dimension4 irreducible, i.e. Q[C5].

The rational nontrivial C11 component of H6 has dimension10 and is the field E=Q(ζ11). A multiplier acts semilinearly for the Galois automorphism σ:ζ→ζ³. It is of form x→c σ(x) with norm_(E/E^σ)c=1 because multiplier order5. Hilbert90 gives an E-linear rescaling to the standard σ action. This proves W is rationally the augmentation of the natural permutation module on 11 points. No integral norm-unit choice assumed.

## Replay
Reuse the [full homology audit](https://github.com/eliottcassidy2000/each-problem/commit/0ea0b499874f8ecde5df8eb1408b971a5af61eb2), modifying its tail starting at "let D=[];" to return {basis:[...basis.values()],free:[...basis.keys()].map(i=>P[i])}; as in the modular proof. The free word coordinate of a root basis vector equals its parameter, so it reads any invariant root chain's coefficient directly. Then run:
```js
const n=11,p=101,mul=3,bank=Array.from({length:11},(_,d)=>d?audit(d):{basis:[[[[0],1]]],free:[[0]]});
let mod=x=>(x%p+p)%p,inv=Array(p);
for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(i*j%p===1){inv[i]=j;break}
function diff(d){
 let t=bank[d-1],idx=new Map(t.free.map((w,i)=>[w.join(","),i]));
 return bank[d].basis.map(z=>{
  let c=new Map();for(let[p,s]of z)for(let j=0;j<p.length;j++){
   let w=p.filter((_,i)=>i!==j),t=w[0],k=idx.get(w.map(x=>(x-t+n)%n).join(","));
   if(k!==undefined){let v=mod((c.get(k)||0)+(j%2?-s:s));if(v)c.set(k,v);else c.delete(k)}
  }return c
 })
}
function action(d){
 let t=bank[d],idx=new Map(t.free.map((w,i)=>[w.join(","),i]));
 return t.basis.map(z=>{let c=new Map();for(let[w,s]of z){
  let k=idx.get(w.map(x=>x*mul%n).join(","));
  if(k!==undefined){let v=mod((c.get(k)||0)+s);if(v)c.set(k,v);else c.delete(k)}
 }return c})
}
function insert(P,a){
 while(a.size){let k=Math.min(...a.keys()),x=a.get(k);
  if(P.has(k)){for(let[j,v]of P.get(k)){let z=mod((a.get(j)||0)-x*v);if(z)a.set(j,z);else a.delete(j)}}
  else{let y=inv[x];for(let[j,v]of a)a.set(j,v*y%p);P.set(k,a);return}
 }
}
function matvec(A,v){let a=new Map();for(let[i,c]of v)for(let[j,z]of A[i]){
 let x=mod((a.get(j)||0)+c*z);if(x)a.set(j,x);else a.delete(j)
}return a}
function imTrace(d){
 let P=new Map();for(let a of diff(d+1))insert(P,a);
 let A=action(d),tr=0;
 for(let[k,v]of P){let x=matvec(A,v);while(x.size){
  let j=Math.min(...x.keys()),z=x.get(j);if(j===k)tr=mod(tr+z);
  if(!P.has(j))throw Error("not invariant");
  for(let[l,w]of P.get(j)){let t=mod((x.get(l)||0)-z*w);if(t)x.set(l,t);else x.delete(l)}
 }}
 return {rank:P.size,tr}
}
let tr=[];for(let d=0;d<=9;d++)tr.push(imTrace(d));
let H5=mod(0-tr[4].tr-tr[5].tr),H6=mod(0-tr[5].tr-tr[6].tr);
let ctr=bank.map((_,d)=>mod(action(d).reduce((v,c,i)=>v+(c.get(i)||0),0)));
if(H5!==0||H6!==0||String(ctr)!=="1,0,0,0,0,0,0,0,0,0,0")throw Error("trace");
console.log(tr,ctr);
```

The finite field computation is used only for traces of integral homology at a good prime, not to imply rational or integral rank without proof. Integral torsion-free homology from the peer ensures reduction; the C11 invariants commute with reduction at 101 by the integral idempotent after inverting11. This is a full rational affine representation statement; the integral C5 action and modular characteristic5 gluing remain separate.
