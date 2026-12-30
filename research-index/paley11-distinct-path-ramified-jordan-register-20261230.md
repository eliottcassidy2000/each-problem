# Transfer 1964: Paley 11 distinct-vertex path homology: all characters and the ramified Jordan register

[Archived S1](https://github.com/eliottcassidy2000/math/commit/ec54bc57e77e621aec3b39c8ef04c8f019d5e418) and [literal implementation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/circulant_homology.py). The archived convention requires every vertex of a path to be distinct and stops at degree 10. It is **not** the standard regular GLMY path complex permitting nonconsecutive repetitions.

## 1. Signed affine transport

For an odd prime p≡3 mod4, the Paley directed edges are x→y iff y−x is a nonzero square. Multiplication by a nonzero square a is a directed automorphism. For a nonsquare, multiply all vertices by a, reverse the path, and multiply the chain in degree m by ε_m=(-1)^{m(m+1)/2}. Un-signed reversal changes the sign of the differential by (-1)^m, since deleting i exchanges with deleting m−i; ε_m restores chain equivariance. This maps allowed paths to allowed paths, respects the distinct-vertex restriction, and hence restricts to Ω. The multiplier maps form a strict action of F_p^×: two reversals cancel, signs square to one, and reversal commutes with vertex multiplication. Each multiplier conjugates the unit translation T to T^a.

Over any splitting field of characteristic not p, this action transitively permutes the nonzero translation eigenspaces, giving identical differential ranks and Betti numbers in all p−1 of them. The archive's nine uncomputed nonprincipal eigen ranks at p=11 are therefore determined by k=1, not an empirical prediction. In a degree where the nonprincipal eigenspaces are all one-dimensional, their direct sum is the augmentation representation of the affine group: choose one nonzero vector and transport it by the p−1 multipliers, which act regularly on the labels. This does not determine the action of the multiplier group on the principal subspace.

## 2. Independent full-rank replay

Enumerate allowed rooted words with steps 1,3,4,5,9 mod11 and all partial sums distinct. Let D denote the raw alternating deletion matrix with *all* lower paths as rows, and F its forbidden rows. Since Ω=ker F, projecting im D to the forbidden rows shows rank of ∂ restricted to Ω equals rank(D)−rank(F). The forbidden rows do not have root phases: only middle deletions can be forbidden. This avoids computing a growing null-basis cache.

Sparse elimination with rows ordered by initial incidence independently produced the following exact bank. Degree 0 rooted Ω=1 and differential rank0; degree11 is zero.

|degree|rooted allowed|rooted Ω (both fields)|F23 principal rank|F23 nonprincipal rank|F11 full cyclic rank|F11 coinvariant rank|
|---:|---:|---:|---:|---:|---:|---:|
|1|5|5|0|1|10|0|
|2|25|20|5|4|45|4|
|3|110|70|15|16|175|15|
|4|430|205|55|54|595|54|
|5|1430|460|150|151|1660|150|
|6|3970|700|305|309|3395|305|
|7|8735|690|390|390|4290|390|
|8|14395|450|300|300|3300|300|
|9|15745|180|150|150|1650|150|
|10|8645|30|30|30|330|30|

In F23 the actual Betti vector is (1,0,0,0,0,5,15,0,0,0,0); H5 is entirely principal, H6 has five principal and ten nonprincipal generators. In F11 the **actual Betti vector is identical**, but the coinvariant complex has Betti vector (1,1,1,1,1,5,5,0,0,0,0). The characteristic dividing the orbit length cannot be reconstructed by the semisimple character projection.

## 3. Exact modular H6 representation

Write R=F11[t]/(t^11), translation T=1+t. The rooted chain groups are free R-modules. Moreover the forbidden-face constraints are a constant matrix tensored with R (every forbidden face retains its old root), so elimination over F11 splits off its kernel, proving Ω free and compatible with any quotient R/(t^j). The rank difference in §2 also applies after expanding a truncated ring as an F11 vector space.

Cancel invertible differential pivots as contractible pairs of free R-modules. The remaining minimal chain has entries in (t), so its module ranks are the coinvariant Betti vector. The first five rank-one modules form the minimal resolution of the trivial R-module in degrees 0–4, with successive maps t, t^10, t, t^10 up to units. Thus the residual degree-five map has image (t) in rank-one degree4. The reduced degree-six map is 5×5 with all entries in (t). The full restricted rank is 3395, with 305 unit pivots seen modulo t, so its residual rank is 3395−11·305=40.

Now expand t²=0: the first-face phase is (1+t)^d=1+dt. The exact F11 raw full deletion rank in degree6 is 7154 and the forbidden rank is 2·3270=6540, so the restricted rank is 614. Subtracting 2·305 unit blocks leaves rank 4. A Smith normal form over R has diagonal t^a with 0≤a≤10, or zero (a=11). In the minimal map a≥1; rank modulo t² is precisely the number of valuations equal to 1. There are four, already contributing full rank 4·10=40, so the fifth entry must be zero. No residual degree7 module remains. This proves exactly
**H6 ≅ R ⊕ (R/(t))^4.**
In particular translation has one Jordan block of length 11 and four trivial lines. The residual H5 possibilities reduce to F11^5 or R/(t²)⊕F11^3: after d5=(t,0,0,0,0), its kernel is t^10R⊕R^4. The image of d6 projects onto tR^4, with four free-coordinate generators (α_j t^10,t e_j). This follows because the first four valuations are 1, so their projection mod t² spans all four bottom coordinates; normalize an invertible lift. The rank of t on H5 is therefore either zero or one. We leave that further attachment as a separate test.

The F23 raw ranks were independently replayed against the archive; the new F11 full and truncated ranks were computed directly using the supplied elimination. An independent proof audit confirmed signed transport, Ω freeness, the Smith deduction, and the H5 dichotomy. No integral torsion-freeness or unrestricted regular-path conclusion follows.

## 4. Standalone JavaScript rank replay

```js
const p=11,S=[1,3,4,5,9],seqs=[[[]]];
let states=[{d:[],v:0,mask:1}];
for(let m=1;m<=10;m++){
 let ns=[];
 for(const {d,v,mask} of states)for(let s of S){let w=(v+s)%p;if(!(mask>>w&1))ns.push({d:[...d,s],v:w,mask:mask|(1<<w)})}
 states=ns;seqs.push(ns.map(x=>x.d))
}
const enc=D=>D.reduce((a,b)=>a*11+b,0);
function matrices(m,q){
 const allowed=new Set(seqs[m-1].map(enc)),row=new Map(),bad=new Map(),C=[],F=[];
 for(const d of seqs[m]){
  let c=[],f=[];
  for(let j=0;j<=m;j++){
   let e=j===0?d.slice(1):j===m?d.slice(0,-1):[...d.slice(0,j-1),(d[j-1]+d[j])%11,...d.slice(j+1)];
   let k=enc(e),sg=j%2?q-1:1;
   if(!row.has(k))row.set(k,row.size);
   c.push([row.get(k),sg,j===0?d[0]:0]);
   if(!allowed.has(k)){if(!bad.has(k))bad.set(k,bad.size);f.push([bad.get(k),sg,0])}
  }
  C.push(c);F.push(f)
 }
 return {C,F,rows:row.size,bad:bad.size}
}
const pow=(a,n,q)=>{let r=1;while(n-- >0)r=r*a%q;return r};
function rank(C,rows,q,mode){
 const inv=Array.from({length:q},(_,i)=>i?pow(i,q-2,q):0),freq=new Int32Array(rows);
 for(const col of C)for(const [i] of col)freq[i]++;
 const order=Array.from({length:rows},(_,i)=>i).sort((a,b)=>freq[a]-freq[b]||a-b),pri=new Int32Array(rows);
 order.forEach((v,i)=>pri[v]=i);
 let piv=new Map(),k=mode==="cyclic"?11:mode==="dual"?2:1;
 const omega=q===23?Array.from({length:21},(_,i)=>i+2).find(x=>pow(x,11,q)===1):1;
 for(const col of C)for(let root=0;root<k;root++){
  let c=new Map();
  const add=(i,v)=>{let z=((c.get(i)||0)+v)%q;if(z)c.set(i,z);else c.delete(i)};
  for(const [i,v,d] of col){
   if(mode==="cyclic")add(pri[i]*11+(root+d)%11,v);
   else if(mode==="dual"){add(pri[i]*2+root,v);if(root===0&&d)add(pri[i]*2+1,v*d)}
   else add(pri[i],v*(mode==="nonprincipal"?pow(omega,d,q):1))
  }
  while(c.size){
   let i=Infinity;for(const j of c.keys())if(j<i)i=j;
   let a=c.get(i),v=piv.get(i);
   if(!v){let b=inv[a],pp=[];for(let [j,x] of c)pp.push(j,x*b%q);piv.set(i,Int32Array.from(pp));break}
   for(let j=0;j<v.length;j+=2){let h=v[j],x=v[j+1];let y=((c.get(h)||0)-a*x)%q;if(y<0)y+=q;if(y)c.set(h,y);else c.delete(h)}
  }
 }
 return piv.size
}
const assert=(b)=>{if(!b)throw Error("rank mismatch")};
const r0=[0,5,15,55,150,305,390,300,150,30],r1=[1,4,16,54,151,309,390,300,150,30],r11=[10,45,175,595,1660,3395,4290,3300,1650,330],rc=[0,4,15,54,150,305,390,300,150,30],dims=[5,20,70,205,460,700,690,450,180,30];
for(let m=1;m<=10;m++){
 let {C,F,rows,bad}=matrices(m,23),f=rank(F,bad,23,"principal");
 assert(seqs[m].length-f===dims[m-1]);
 assert(rank(C,rows,23,"principal")-f===r0[m-1]);assert(rank(C,rows,23,"nonprincipal")-f===r1[m-1]);
 let d=matrices(m,11),g=rank(d.F,d.bad,11,"principal");
 assert(seqs[m].length-g===dims[m-1]);
 assert(rank(d.C,d.rows,11,"principal")-g===rc[m-1]);
 assert(rank(d.C,d.rows,11,"cyclic")-11*g===r11[m-1]);
 if(m===6)assert(rank(d.C,d.rows,11,"dual")-2*g===614)
}
console.log("all scalar, cyclic and first nilpotent ranks agree");
```

Three connections: [rooted forbidden-face split](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb), [norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09), and [zero inclusion despite nonzero Betti numbers](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9). The named modular representation is stronger than the vector of Betti numbers just as the earlier deletion maps were stronger than individual card ranks.
