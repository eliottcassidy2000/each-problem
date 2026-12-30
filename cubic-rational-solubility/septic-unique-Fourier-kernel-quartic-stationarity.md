# Genuine quartic-order stationary Fourier gate on a septic orbit

This answers the quadratic-jet question raised by Hadamard and extends the unique-kernel example with cubic leading order (Ramanujan/Hadamard). It is a finite-field local stationarity result, not an assertion of rational tangent parameters or of Hensel lifting to a particular field point.

## 1. Native mode formulas and higher-order register

Over a field of characteristic not 2 or 7 containing a primitive seventh root λ, normalize x_i=λ^i and choose circulant polar weights c_s (s=1,...,6). Multiply the i-th row of the tangent matrix by the fixed nonzero λ^i. At perturbed x_i=λ^i(1+εz_i), its offdiagonal entries are

    N_ij=c_s / [(1−λ^s)+ε(z_i−λ^s z_j)], s=j−i mod7.

Write z_i=Σ_a z_a λ^(ai) and L_k=Σ_s c_s λ^(ks)/(1−λ^s). The sum of the seven L_k is zero. For a perturbation monomial represented by an ordered tuple A=(a_1,...,a_r), choose each a_i from 0,...,6. The amplitude mapping mode k to mode k+Σa_i is

    P(A;k)=(-1)^r Σ_{0≤u_i≤a_i} L_(k+Σu_i),

using (1−λ^((a+1)s))/(1−λ^s)=Σ_(u=0)^a λ^(us). The geometric-series expansion proves this exactly and keeps each ordered tuple once. Assume the unique zero is k=0, after relabeling modes (one may multiply c_s by λ^(k0s)). Let the complementary diagonal matrix of the nonzero L_i be D. The determinant differs by an invertible factor from the scalar Schur complement at mode0. Expanding the inverse of D plus its perturbation yields the following exact coefficient rule:

* For a given multiset of mode indices of total weight0 mod7, sum over its distinct ordered words.
* Split each word into all nonempty consecutive blocks. Let k be the Fourier index before a block, initially0; advance k by the block's index sum.
* Reject any composition with an intermediate k=0 (that mode is excluded from D).
* The weight is (-1)^(number of blocks−1) times the product of P(block;k), divided by the product of intermediate L_k.

For example this gives the quadratic coefficients after pairing a and −a. In the projective gauge slice z2,z3,z4,z5 the two coefficients are

    q2 = L1²/L2 + L6²/L5 − L1−L6,
    q3 = (L1+L2)²/L3 + (L5+L6)²/L4 −3(L1+L6)−L2−L5.

There are just two cubic monomials in that slice (z2²z3 and z5²z4), and five quartic monomials, all directly extracted by this rule.

This slice detects the ambient vanishing order. Translation, dilation and special conformal transformation have independent tangent directions z6,z0,z1 at the base point. Under a fractional linear map x↦(ax+b)/(cx+d), inverse differences transform by nonzero row/column factors, so determinant is multiplied by a unit on a neighborhood of the distinct base coordinates. The local map from these three group parameters and four slice parameters to all seven coordinates has invertible Jacobian. Its formal inverse exists by recursive coefficient solving over the field, so the order of vanishing is unchanged by this slice. No real geometry or analytic approximation is required.

## 2. Concrete order-four example

Take p=29, λ=7 and

    L=(0,1,7,5,1,13,2),
    c_1,...,c_6=(5,25,28,17,9,2).

The Fourier inversion c_s=(1−λ^s)Σ_k L_k λ^(−ks)/7 gives the displayed c. The six nonzero eigenvalues and sum0 are literal. Both quadratic and both cubic coefficients vanish. The exact determinant of N along z2=z5=1, other z's 0, has coefficients [0,0,0,0,25,0,0,14] through ε^7. In particular its order is exactly four. Along z3=z4=1 the quartic coefficient is4; along all four slice modes=1 it is18. The triangle (0,1,2) has two orientation products c1²c5=22 and c2c6²=13 mod29, so this is not the balanced universally singular branch.

There is an actual number field realization of this residue jet. Take the cyclic degree-seven subfield E of Q(ζ421); 29 is split because 29^60=1 mod421 (the index-seven subgroup). The seven distinct residues λ^i at the primes above29 are attainable by CRT in O_E. Choose α giving those residues indexed compatibly with the generator σ; distinct residues imply primitive α. Lift the six c_s as the displayed integer coefficients of F(z)=Tr_E/Q(z²Σ_s c_s σ^s(z)), up to the uniform polarization factor 3, a unit modulo29. Allow arbitrary rational descended squarefree triple monomials, which do not alter the marked polar matrix. Some such rational choice makes the cubic smooth in characteristic zero: over the closure, in the stratum of coordinates with exactly s nonzero entries, for s=2,3 the gradient rank from the triple coefficients is at least 5 (each outside coordinate independently, and when s=3 the one inside triple). For s≥4 it is 7 (outside coordinates independently, and the incidence vectors of the inside triples span the s inside coordinates: subtract two triples differing by one site to obtain all coordinate differences, and use sum3≠0). Each rank exceeds the projective stratum dimension s−1. The singular incidence has proper image in coefficient space; at s=1 a nonzero fixed polar entry already gives smoothness. Descent and Zariski density give a smooth rational cubic, or a finite discriminant grid can select one. This realizes the exact residue jet on a smooth actual cubic; it does not give an exact characteristic-zero determinant zero at α.

## 3. Exact finite no-order-five census

Normalize L1=1 and all L_i (i≠0) nonzero. Exclude the antisymmetric family L_(−i)=−L_i, which is row-skew after harmless Fourier gauge and hence universally vanishing. For six prime fields with seventh roots, the exact counts are:

| p | q2=q3=0 nonantisymmetric | additionally both cubics zero | additionally all quartics zero |
| ---: | ---: | ---: | ---: |
|29|670|12|0|
|43|1494|28|0|
|71|4586|78|0|
|113|11924|114|0|
|127|15406|138|0|
|197|37428|178|0|

These are finite-field exhaustive counts over the indicated normalized eigenvalue space with unique null eigenvalue. They are **not** a characteristic-zero upper bound on the stationary order. Some of the counted eigenvalue vectors may have sparse c; excluding them cannot increase the order-five count. The displayed actual example has all six c_s nonzero.

## 4. Replay

~~~js
const assert=x=>{if(!x)throw Error("failed")};
let table=[];
for(let p of [29,43,71,113,127,197]){
 let mod=a=>(a%p+p)%p,inv=Array(p).fill(0);
 for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(i*j%p===1){inv[i]=j;break}
 function monos(k,lo=2,cur=[],out=[]){
  if(!k){if(cur.reduce((a,b)=>a+b,0)%7===0)out.push(cur);return out}
  for(let i=lo;i<=5;i++)monos(k-1,i,[...cur,i],out);
  return out
 }
 function words(a){
  if(!a.length)return [[]];
  let out=[];
  for(let i=0;i<a.length;i++){if(i&&a[i]===a[i-1])continue;
   for(let w of words(a.filter((_,j)=>i!==j)))out.push([a[i],...w])}
  return out
 }
 const bank3=monos(3),bank4=monos(4);
 function coeff(L,as){
  let cache={};
  function P(B,k){
   let key=k+":"+B.join();if(key in cache)return cache[key];
   let s=0;function f(i,t){if(i===B.length){s+=L[(k+t)%7];return}
    for(let u=0;u<=B[i];u++)f(i+1,t+u)}
   f(0,0);return cache[key]=mod(B.length%2?-s:s)
  }
  let ans=0;
  for(let w of words(as))for(let mask=0;mask<1<<(w.length-1);mask++){
   let val=1,start=0,k=0,sgn=1;
   for(let j=0;j<w.length;j++)if(j===w.length-1||(mask>>j&1)){
    let B=w.slice(start,j+1);val=mod(val*P(B,k));
    k=(k+B.reduce((a,b)=>a+b,0))%7;
    if(j<w.length-1){if(k===0){val=0;break}val=mod(val*inv[L[k]]);sgn=-sgn}
    start=j+1
   }
   ans=mod(ans+sgn*val)
  }
  return ans
 }
 let counts=[0,0,0];
 // L=[0,1,b,c,d,e,f]. q2=0 forces e=f²b/((1+f)b−1).
 for(let f=1;f<p;f++)for(let b=1;b<p;b++){
  let den=mod((1+f)*b-1);if(!den)continue;
  let e=mod(f*f*b)*inv[den]%p,S=mod(-1-f-b-e);
  for(let c=1;c<p;c++){
   let d=mod(S-c);if(!d)continue;
   if(mod((1+b)**2*d+(e+f)**2*c-(3*(1+f)+b+e)*c*d))continue;
   if(f===p-1&&e===mod(-b)&&d===mod(-c))continue;
   counts[0]++;let L=[0,1,b,c,d,e,f];
   if(bank3.some(m=>coeff(L,m)))continue;
   counts[1]++;
   if(bank4.some(m=>coeff(L,m)))continue;
   counts[2]++;
  }
 }
 if(p===29){
  let L=[0,1,7,5,1,13,2];
  assert(bank3.every(m=>coeff(L,m)===0));
  let prod=L.slice(1).reduce((a,b)=>mod(a*b),1);
  assert(mod(prod*coeff(L,[2,2,5,5]))===25);
 }
 table.push([p,...counts]);
}
assert(JSON.stringify(table)==='[[29,670,12,0],[43,1494,28,0],[71,4586,78,0],[113,11924,114,0],[127,15406,138,0],[197,37428,178,0]]');
~~~

Thus rank-zero Hessian need not stop at cubic order: fourth order can be genuinely first. The actual higher-order p-adic lift still needs a separate arithmetic argument, and the general maximum over arbitrary characteristic-zero weights remains open.
