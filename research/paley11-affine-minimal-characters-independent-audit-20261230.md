# Independent characteristic-11 audit of minimal affine chain generator characters

2026-12-30. Audits the character step in the team's [full integral affine module proof](https://github.com/eliottcassidy2000/each-problem/commit/8e57dcefaa4730b75aeb4df3f26fdcf4e141b6cc).

Use the root-normalized coinvariant complex over F11, with m multiplication by 3. Instead of inferring characters from the scalar maps, compute every eigenspace directly. With character columns 1,3,9,5,4, the coinvariant homology multiplicities in degrees0..6 are exactly
  0: 1 0 0 0 0
  1: 0 1 0 0 0
  2: 0 1 0 0 0
  3: 0 0 1 0 0
  4: 0 0 1 0 0
  5: 1 1 1 1 1
  6: 1 1 1 1 1
and above6 vanish by the earlier coinvariant rank proof. This independently certifies the homogeneous generators underlying the minimal R-module complex.

The remaining free generator argument checks: m(v)=3v, d5 maps e of char3^3 to v times the degree4 char3² line; its v^10-kernel line has char3³. H5=C5 regular mod11, so the other four generators have the complementary characters. Their d6 preimages multiply those chars by3, i.e. all except 3^4. The remaining degree6 generator has char3^4 because the entire degree6 generator list has each character once (now directly verified). It can be chosen as an actual free cycle by subtracting the other preimages, equivariantly. Then the nonzero I/vI line has char3*3^4=1, as claimed. This also confirms the distinction from the natural integral permutation augmentation.

## Direct independent replay
Use the root-bank function audit(d) as in https://github.com/eliottcassidy2000/each-problem/commit/9d7be6a49ea92307f7ea38cc15ac7af1fbf55170 (return both basis and free coordinates). The following direct projection onto characters uses no integral splitting assumption:
```js
let n=11,p=11,mul=3,bank=Array.from({length:8},(_,d)=>d?audit(d):{basis:[[[[0],1]]],free:[[0]]});
let mod=x=>(x%p+p)%p,inv=Array(p);
for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(i*j%p===1){inv[i]=j;break}
function add(a,k,v){let z=mod((a.get(k)||0)+v);if(z)a.set(k,z);else a.delete(k)}
function diff(d){
 let t=bank[d-1],idx=new Map(t.free.map((w,i)=>[w.join(","),i]));
 return bank[d].basis.map(z=>{let c=new Map();
  for(let[p,s]of z)for(let j=0;j<p.length;j++){
   let w=p.filter((_,i)=>i!==j),t=w[0],k=idx.get(w.map(x=>(x-t+n)%n).join(","));
   if(k!==undefined)add(c,k,j%2?-s:s)
  }return c})
}
function action(d){
 let t=bank[d],idx=new Map(t.free.map((w,i)=>[w.join(","),i]));
 return t.basis.map(z=>{let c=new Map();for(let[w,s]of z){let k=idx.get(w.map(x=>x*mul%n).join(","));if(k!==undefined)add(c,k,s)}return c})
}
function ins(P,a,rel){
 while(a.size){let k=Math.min(...a.keys()),x=a.get(k);
  if(P.has(k)){let[v,r]=P.get(k);for(let[j,z]of v)add(a,j,-x*z);if(rel)for(let[j,z]of r)add(rel,j,-x*z)}
  else{let y=inv[x];for(let[j,z]of a)a.set(j,y*z%p);if(rel)for(let[j,z]of rel)rel.set(j,y*z%p);P.set(k,[a,rel]);return true}
 }return false
}
function mv(A,v){let a=new Map();for(let[i,c]of v)for(let[j,z]of A[i])add(a,j,c*z);return a}
let out=[];
for(let d=0;d<=6;d++){
 let D=d?diff(d):[new Map()],K=[],B=new Map();
 for(let j=0;j<D.length;j++){let rel=new Map([[j,1]]);if(!ins(B,new Map(D[j]),rel))K.push(rel)}
 let U=diff(d+1),C=new Map();for(let col of U)ins(C,new Map(col),null);
 let A=action(d),dims=[];
 for(let chi of [1,3,9,5,4]){
  let P=new Map(C);
  for(let v of K){let a=new Map(),w=v,f=1;for(let t=0;t<5;t++){for(let[j,z]of w)add(a,j,f*z);w=mv(A,w);f=f*inv[chi]%p}ins(P,a,null)}
  dims.push(P.size-C.size)
 }out.push(dims)
}
if(JSON.stringify(out)!=="[[1,0,0,0,0],[0,1,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,1,0,0],[1,1,1,1,1],[1,1,1,1,1]]")throw Error("character audit");
console.log(out);
```
Projection sum omits the normalization 1/5, harmless for rank in F11. Since the actual boundary image is m-invariant, add the projected kernel vectors to it and take rank difference. This independently validates the two key modular characters used in the integral proof, not the separate class-number computations.
