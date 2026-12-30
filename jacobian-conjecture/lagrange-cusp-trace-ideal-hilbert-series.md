# Exact Hilbert series and triangular colengths of the cusp trace ideals

This refines Heraclitus's pole-bounded three-row recurrence (following [Euclid's first-map monomial trace-pole theorem](https://github.com/eliottcassidy2000/each-problem/commit/a1b51497067a191520bb9a97c12509347a9547f7)). The cusp order of a trace ideal only gives its first nonzero ordinary degree. Here we calculate its entire weighted quotient and exact local length.

Let R=Q[P,Q], weights wt(P)=2, wt(Q)=3, and A=R[t]/(t³+Pt+Q). Put W=3t²+P, D=4P³+27Q². For m>=0 let
```
B_m=D^floor(m/2) (Tr W^(-m),Tr tW^(-m),Tr t²W^(-m)),
I_m=(the three entries of B_m) in R.
```
The identity D/W=4P²−9Qt+6Pt² and its square give the simplification D/W²=H=4P+3t². Write H^k=a_k+b_k t+c_k t². Multiplication recursion is literal:
```
(a',b',c')=(4Pa−3Qb, Pb−3Qc, 3a+Pc).
```
Residue trace ℓ(h)=Tr(h/W)=[t²]h in the cubic quotient. Thus
```
B_(2k+1)=(c_k,b_k,a_k−Pc_k),
B_(2k)=(3a_k−2Pc_k, −2Pb_k−3Qc_k, −2Pa_k−3Qb_k+2P²c_k).
```
These are polynomial identities, obtained first at D!=0 and then extended. In particular odd I is the coefficient ideal of H^k, not just an estimate on its order.

## Theorem (characteristic zero)
For every k>=1 the Hilbert series of the weighted quotients are exactly
```
Hilb(R/I_(2k+1);z) =
 [1−z^(2k−2)−z^(2k−1)−z^(2k)+z^(3k−2)+z^(3k−1)] / [(1−z²)(1−z³)].

Hilb(R/I_(2k);z) =
 [1−z^(2k)−z^(2k+1)−z^(2k+2)+z^(3k+1)+z^(3k+2)] / [(1−z²)(1−z³)].
```
Consequently the exact finite local lengths at the cusp (P,Q)=(0,0) are k(k−1)/2 and k(k+1)/2, respectively; I_0=I_1=R. Thus dim R/I_(2k)=dim R/I_(2k+3), and the adjacent parity difference is k. For k=1..6, odd lengths 0,1,3,6,10,15; even 1,3,6,10,15,21. This is stronger than the previous cusp-order law, and is not a claim about pole composition or the Jacobian conjecture.

### 1. Three physical root differences
In the split-root ring S=Q[r_1,r_2,r_3]/(r_1+r_2+r_3), the symmetric ring is precisely R, with P=Σ r_i r_j and Q=−r_1r_2r_3 (ordinary root degree equals the stated weights). The other two root difference satisfies
```
 H(r_i)=−(r_j−r_l)^2.
```
Set F_i=(r_j−r_l)^(2k). The symmetric group S3 permutes these three forms without a sign, since the exponents are even. Their syzygies over the two-variable polynomial ring S form a free rank-two graded module with relative generator degrees k,k.

Indeed a linear change and constant scalings convert the generators to x^(2k),y^(2k),(x+y)^(2k). There is NO nonzero relation with coefficients of homogeneous degree <k: dehomogenize y=1, and if A x^(2k)+B+C(x+1)^(2k)=0 with all coefficient degrees <=k−1, differentiate k times. The B term disappears; the derivative of C(x+1)^(2k) is divisible by both x^k (from the A term) and (x+1)^k, yet has degree <=2k−1. It is zero, forcing C=0 and then A=B=0. The three generators have a height-two ideal in S. The two-variable Hilbert–Burch resolution yields two homogeneous syzygy generators with total degrees summing to 6k; neither can be below 3k, so both are 3k. This also shows no hidden common factor and the resolution is exact at that degree.

The two-dimensional generator space is the standard representation of S3. To see this, take the degree-3k map from Sym^k(V)⊗permutation_3 to Sym^(3k)(V), where V is the two-dimensional root-coordinate standard representation. It is onto by the resolution. The kernel trace at a transposition is 1_{k even}−1_{3k even}=0 (permutation trace=1); at a 3-cycle it is 0−1=−1 (permutation trace=0 and symmetric degree 3k trace=1). Dimension two and these traces identify the standard representation. Because both generators have the same degree, the syzygy module is S⊗V with the indicated shift, equivariantly.

### 2. The two symmetry readings of the SAME syzygy module
Invariant vectors of S⊗V form a free R-module generated in degrees 1 and 2. An elementary proof avoids any general invariant theory: view V as the sum-zero subspace of the permutation representation. Invariant triples (h_i) correspond to a polynomial h(r_i) in the S2-invariant ring fixing root i, which is R[r_i], free over R with basis 1,r_i,r_i². The sum-zero condition is 3a−2Pc=0 for h(t)=a+bt+ct². Thus b,c are arbitrary in R and the two generators have degrees 1,2. The sign-isotypic part has the same degrees because V tensor sign is isomorphic to V (equivalently use its determinant alternating form). Therefore invariant AND alternating syzygy triples of the F_i have relative generator degrees k+1,k+2.

For I_(2k), a homogeneous relation of weighted total degree s among the three entries B_j is Tr(h H^k)=0 with h of weighted degree s−2k and three coefficients in R. Split roots convert this to Σ h(r_i)F_i=0, the equivariant/invariant syzygy triple. Conversely the component for i is fixed by the other-root swap and lies in R[r_i], so every invariant syzygy arises this way. Relative generator degrees k+1,k+2 give total relation degrees 3k+1,3k+2.

For I_(2k+1), use Tr(h H^k/W)=0 with h of degree s−2k+2. Multiply through by Vandermonde V_0=Π_(i<j)(r_i−r_j). It becomes a syzygy triple with coefficients (V_0/W(r_i)) h(r_i), total relative degree s−2k+3, now *alternating* under S3. Conversely an alternating component at i changes sign under swapping the other two roots, hence is divisible by their difference, which is V_0/W(r_i) up to sign. The quotient is invariant under that swap, hence belongs to R[r_i]. The three quotients are equivariant; division therefore yields precisely such h. The alternating syzygy generator degrees k+1,k+2 give relation degrees 3k−2,3k−1. This exact division by a NAMED complement root difference is why even and odd pole modules have different lengths.

### 3. Hilbert series and length
The three generator weights are 2k,2k+1,2k+2 for even and 2k−2,2k−1,2k for odd, and the relation modules have just been proved free at the two respective degrees. Subtract their shifts in the Hilbert series of R to obtain the displayed formulas. At the origin the trace ideals have finite colength: off D=0 the algebra is etale and H is a unit, so the trace pairing and the residue pairing cannot annihilate it; on a nonzero discriminant cusp point the polynomial has roots (r,r,−2r), r!=0. H takes nonzero value −9r² at the repeated root. The odd coefficient ideal cannot vanish there; the even first trace is 2(−9r²)^k, nonzero. Hence origin is the only possible support. In either series the numerator has a double zero at z=1, and its second derivative divided by 12 gives the stated triangular length.

## Exact finite replay (mod 1009, k=1..24; 2136 weighted-degree checks)
```js
const MOD=1009, mod=x=>(x%MOD+MOD)%MOD, key=(a,b)=>a+128*b;
const poly=(v,a=0,b=0)=>new Map(v?[[key(a,b),mod(v)]]:[]);
const sum=(...ps)=>{const r=new Map;for(const p of ps)for(const [k,v] of p){let w=mod((r.get(k)||0)+v);if(w)r.set(k,w);else r.delete(k)}return r};
const times=(p,c,a=0,b=0)=>new Map([...p].map(([k,v])=>[k+key(a,b),mod(c*v)]).filter(x=>x[1]));
const mon=d=>{let a=[];for(let j=0;j*3<=d;j++)if((d-3*j)%2===0)a.push(key((d-3*j)/2,j));return a};
const dim=d=>d<0?0:mon(d).length;
const pow=(a,b)=>{let r=1;for(;b;b>>=1,a=mod(a*a))if(b&1)r=mod(r*a);return r};
const rank=(rows,n)=>{let r=0;for(let j=0;j<n;j++){let i=rows.findIndex((v,k)=>k>=r&&v[j]);if(i<0)continue;[rows[r],rows[i]]=[rows[i],rows[r]];let inv=pow(rows[r][j],MOD-2);for(let k=j;k<n;k++)rows[r][k]=mod(rows[r][k]*inv);for(let i=r+1;i<rows.length;i++)if(rows[i][j]){let s=rows[i][j];for(let k=j;k<n;k++)rows[i][k]=mod(rows[i][k]-s*rows[r][k]);}r++;}return r};
let a=poly(1),b=poly(0),c=poly(0),checks=0;
for(let k=1;k<=24;k++){
 [a,b,c]=[sum(times(a,4,1),times(b,-3,0,1)),sum(times(b,1,1),times(c,-3,0,1)),sum(times(a,3),times(c,1,1))];
 const odd=[c,b,sum(a,times(c,-1,1))],even=[sum(times(a,3),times(c,-2,1)),sum(times(b,-2,1),times(c,-3,0,1)),sum(times(a,-2,1),times(b,-3,0,1),times(c,2,2))];
 for(const [name,ps,gs,ss] of [["odd",odd,[2*k-2,2*k-1,2*k],[3*k-2,3*k-1]],["even",even,[2*k,2*k+1,2*k+2],[3*k+1,3*k+2]]]){
 let total=0;for(let d=0;d<=3*k+6;d++){let ms=mon(d),rows=[];for(let j=0;j<3;j++)for(let e of mon(d-gs[j]))rows.push(ms.map(m=>ps[j].get(m-e)||0));let h=ms.length-rank(rows,ms.length),expected=dim(d)-gs.reduce((s,v)=>s+dim(d-v),0)+ss.reduce((s,v)=>s+dim(d-v),0);if(h!==expected)throw Error(JSON.stringify({k,name,d,h,expected}));checks++;total+=h;}
 console.log(k,name,total);
 }}
console.log(checks);
```

Three archive links: [cusp character versus cusp localization](https://github.com/eliottcassidy2000/abstract-structures/commit/2f18f09107adff9059fa66875f9b8ed3c1ef3c83) distinguishes symmetry type from local mass; here the alternating syzygy is not the invariant one until the complement-root divisor is explicitly divided out. [Weighted Hilbert growth](https://github.com/eliottcassidy2000/math/commit/6d4c30834fe0c7332afa919dc443aaa8afee85a3) motivates keeping the whole weighted quotient rather than a first cutoff. [Fixed-threshold Farey cusp slope](https://github.com/eliottcassidy2000/abstract-structures/commit/c2b399dc067bfdadfe36b5e94b0a4133a48d9f3c) also separates cusp width from multiplicity. The three root differences form a literal A2 reflection arrangement, so this is an exact root-system connection to the tournament and Dynkin themes, not a claim about unresolved cubic rational solubility.
