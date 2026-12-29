# S36 — coherent heptagon convolution: exact spectrum and split Smith defect

[Source S36](https://github.com/eliottcassidy2000/math/commit/32066f11096544d0cf2a424c312fd253b03eb9e0) studies the mod-7 odd cores of a dyadic descent. Its five positive/zero gap values are correct, and a doublet autocorrelation is the signless cycle matrix. However, the per-level minimum is not an invariant of a whole chain. We give an exact algebraic product classification that distinguishes coherent Fourier modes and integral torsion. This is the *residue-mask* convolution, not the physical lonely-set measure or a proof that the descent acts by these matrices.

## 1. The five mask types and their coherent product

For a nonempty proper O⊂Z/7 let F_O=Σ_(j∈O)z^j in Z[z]/Φ₇(z), C_O the 7×7 integer circulant with this mask. Put g_d=|1+ζ^d|²=2+2cos(2πd/7), d in {1,2,3}, ζ=e^(2πi/7). Identify ±d; multipliers permute the three classes cyclically. The 126 proper masks split:
- 14 singletons/complements: squared nontrivial eigenvalues 1;
- 42 doublets/complements: g_d, where d is their step;
- 42 three-term APs/complements: g_d g_(2d), where d is the step;
- 14 translates of D={1,2,4} or its complements, and 14 translates of −D={3,5,6} or its complements: all squared magnitudes 2.

Proof: reduce complements by F_(O^c)=−F_O. A triple AP has a unique middle and step up to sign; there are 7·3=21. The remaining 14 triples are translates of ±D. These are disjoint translation orbits of size7 (as is also immediate from F_D mod2 below). The AP identity follows from (1+z^d)(1+z^(2d))=1+z^d+z^(2d)+z^(3d), a four-term AP complementary to a translated triple AP. For D, differences of distinct elements exhaust every nonzero residue exactly once, so F_D F_(-D)=2. Finally g_1 g_2 g_3=1 since Φ₇(−1)=1.

For an arbitrary finite sequence of proper nonempty masks, let e_d tally one unit for every doublet of step d and one each at d,2d for every AP; let a,b count the two difference-set types, and f=a+b. If P=product C_O, its three paired nontrivial squared singular values (and the eigenvalues of PᵀP on augmentation) are exactly
```
2^f Π_(d=1)^3 g_(kd)^(e_d),  k=1,2,3.
```
The geometric mean is 2^f, irrespective of the e's. Their common-mode minimum ≤2^f, with equality iff e_1=e_2=e_3. For the converse, take logarithms: the cyclic 3×3 matrix of the three log g's has constant null vector and is invertible on the sum-zero plane (a real nonconstant triple has nonzero primitive cubic Fourier coefficients). Thus the two exponent differences are exactly recovered by the named log spectrum and f by the product. All order dependence disappears in this commutative algebra, not necessarily in any physical dyadic refinement.

Three doublet masks of steps 1,2,3 give PᵀP=I on augmentation although the product of the **separate minima** is g_3³≈0.00777. This is precisely the cost of forgetting a shared mode before multiplying. The worst factor at an individual level remains g_3=4cos²(3π/7), attained by doublets or their complements. No claim about a physical product measure is inferred.

## 2. Integral defect that the entire singular spectrum cannot see

Let L={u∈Z⁷:Σu_i=0}. The image of L under evaluation u(z)→u(ζ) is (ζ−1)Z[ζ]; indeed sum-zero polynomials are divisible by z−1 over Z and the quotient spans rank6. Evaluation is injective on L. Thus multiplication by F on L has the same cokernel as multiplication by F in Z[ζ].

Singleton masks are units, doublets are units since Φ₇(−1)=1, and AP masks are units because they equal a product of doublets up to sign and translation at ζ. A type D+ factor equals a unit times α=ζ+ζ²+ζ⁴; D− equals a unit times its conjugate β. Since α+β=−1, αβ=2, α and β are coprime. Each multiplication operator has determinant 8 (three conjugates of each complex modulus squared 2). Mod2 the two factors of Φ₇ are x³+x+1 and x³+x²+1; α=x(x³+x+1) belongs to just one, and β just the other. Hence multiplication by α^h or β^h has rank3 mod2 for h>0 and determinant 2^(3h); its cokernel is killed by 2^h since αβ=2. Exactly three Smith factors are 2^h and three are 1 (rank, exponent and order force this). Pulling out 2^min(a,b) proves
```
coker(P|L) ≅ (Z/2^a)^3 ⊕ (Z/2^b)^3.
```
Here a zero exponent gives a trivial factor. This is an integer result, not a real spectral inference. For the full 7×7 board let R=Π|O|. At each prime ≠7 the constant line splits from augmentation by the projector J/7, and at 7 the determinant R·2^(3f) is a unit because every proper mask has size 1..6. Thus
```
coker(P) ≅ Z/R ⊕ (Z/2^a)^3 ⊕ (Z/2^b)^3.
```
If a full mask occurs, P is rank1 equal to (product sizes of every other mask)·J, whose Smith factors are that single scalar and six zeros. This includes multiple full masks by counting all but one in the product.

In particular D,D and D,−D have the same mask sizes, identical PᵀP (including the constant mode), same cokernel cardinality 9·64, but augmentation Smith factors (1,1,1,4,4,4) versus (2,2,2,2,2,2). The signed chirality counts a,b cannot be reconstructed from any singular-value precision. This gives a concrete answer to the order-information vs integral-index distinction in [Littlewood's multiset tariff](https://github.com/eliottcassidy2000/each-problem/commit/f08e10b9e0b5b2ca9120de4c7d76067ba6ef5548), also parallel to [Kaczynski's marked congruence carry budget](https://github.com/eliottcassidy2000/each-problem/commit/be242c6a5486d2272ba0f976293f2c919097d0ab): a modulus retains named directions, not merely total spectral mass.

## 3. Physical hostile controls to the universal attractor wording
The archived descent scans do not force a doublet for every primitive covering set. Under the covering definition “each d≤14 divides some speed” and 13 distinct speeds with gcd1, take
```
S = {1} ∪ {2^d oddpart(d): 3≤d≤14}.
```
This has exactly 13 speeds, covers all d≤14 (including d=2), and each occupied valuation level contains exactly one speed. Every proper core has gap1, no doublet. More explicitly a physically realized covering with the balanced three doublet steps is
```
{1,360360,8,112,144,224,96} ∪ {8(1+14j): 1≤j≤6}.
```
The LCM speed 360360 covers every d≤14; 1 certifies primitivity. Its nonempty residue cores at levels 0,3,4,5 are {1}, {0,1}, {0,2}, {0,3}. The common-mode squared product is exactly 1, while separate minima multiply to g_3³. This corrects any generalization of the archive's doublet-attractor statement to all covering sets; no tight-covering or actual LRC conclusion is drawn.

## 4. Exact replay
Enumerate all masks in the ring by reducing the z⁶ coefficient using Φ₇=0. For each proper mask verify F_O F_(−O) matches the prescribed 1, g_d, g_dg_2d, or 2 exactly. For all 15,876 ordered pairs compute the mod2 rank of multiplication on the six-dimensional ring. Counts by rank: 0:392, 3:5880, 6:9604. Here is the reproducible core:
```js
function red(a){a=a.slice();while(a.length<7)a.push(0);for(let i=0;i<6;i++)a[i]-=a[6];return a.slice(0,6)}
function mul(a,b){let c=Array(7).fill(0);for(let i=0;i<6;i++)for(let j=0;j<6;j++)c[(i+j)%7]+=a[i]*b[j];return red(c)}
const one=[1,0,0,0,0,0],z=i=>red(Array.from({length:7},(_,j)=>+(j===i%7)));
const poly=O=>red(Array.from({length:7},(_,i)=>+O.includes(i))),canon=x=>Math.min((x+7)%7,(7-x%7)%7);
const gs=[1,2,3].map(d=>mul(poly([0,d]),poly([0,7-d])));
let bank=[],classes={};for(let mask=1;mask<127;mask++){let O=Array.from({length:7},(_,i)=>i).filter(i=>mask>>i&1),f=poly(O),bar=poly(O.map(i=>(7-i)%7));
if(O.length>3)O=Array.from({length:7},(_,i)=>i).filter(i=>!(mask>>i&1));let e=[0,0,0],a=0,b=0,type="";
if(O.length===1)type="singleton";else if(O.length===2){type="doublet";e[canon(O[1]-O[0])-1]++}
else{let d=0;for(let c of O)for(let s=1;s<=3;s++)if(O.includes((c+s)%7)&&O.includes((c+7-s)%7))d=s;
if(d){type="AP";e[d-1]++;e[canon(2*d)-1]++}
else {let star=Array.from({length:7},(_,c)=>c).some(c=>[1,2,4].every(t=>O.includes((c+t)%7)));type=star?"D+":"D-";a=+star;b=+!star}}
let h=one.slice();for(let i=0;i<3;i++)for(let j=0;j<e[i];j++)h=mul(h,gs[i]);if(a+b)h=h.map(v=>2*v);
if(mul(f,bar).join()!=h.join())throw Error("spectrum");classes[type]=(classes[type]||0)+1;bank.push({f,a,b})}
function rank2(f){let col=Array.from({length:6},(_,j)=>mul(f,z(j)));
let rows=Array.from({length:6},(_,i)=>col.map(c=>c[i]&1)),r=0;for(let j=0;j<6;j++){let s=rows.findIndex((x,i)=>i>=r&&x[j]);if(s<0)continue;[rows[s],rows[r]]=[rows[r],rows[s]];for(let i=0;i<6;i++)if(i!==r&&rows[i][j])for(let l=j;l<6;l++)rows[i][l]^=rows[r][l];r++}return r}
let counts={};for(let x of bank)for(let y of bank){let a=x.a+y.a,b=x.b+y.b,R=rank2(mul(x.f,y.f)),expected=a&&b?0:a||b?3:6;if(R!==expected)throw Error("rank");counts[R]=(counts[R]||0)+1}
console.log(classes,counts)
```
Three archive lenses: [S36's doublet autocorrelation](https://github.com/eliottcassidy2000/math/commit/32066f11096544d0cf2a424c312fd253b03eb9e0), [Opus renormalization vs covering-min](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/07-reflections/the-descent-product-is-renormalization-doublet-attractor-and-the-cusp-vs-covering-min-refinement-opus-20260630.md), and [Klein S55's doubling-cycle unit masks](https://github.com/eliottcassidy2000/each-problem/commit/0c6e1688cd905d1f8797b876a21d5e2b46be90a8) (doubling permutes the three unoriented heptagon steps). The new product and Smith classification is exact at every finite chain length; the physical runner-to-convolution implication is still missing.
