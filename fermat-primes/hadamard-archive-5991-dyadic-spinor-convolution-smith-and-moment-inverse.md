# Dyadic Gaussian packet convolution: exact Smith defect and an even-moment inverse (S5991)

Pinned source: [Fermat triangle bands and the 3-by-5 Petersen atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_dyadic_triangle_bands_petersen_spin_20261209/README.md), whose binary slope convolution records the first band and retains all deeper orientation correlations. Neighbors: [S5990 order-spinor cut](https://github.com/eliottcassidy2000/each-problem/commit/eaae63bb6822abe5911628f90fcaccd67d5801cc), [factor-seven depth Farey seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_factor_seven_depth_farey_20261209/README.md).

## 1. The exact operator, not merely its support

For Fermat N split into r Gaussian prime-power packets, the source identifies the slope group on 4Z_2 under tangent addition with Z_2 via the generator slope 4. Write a_i in Z_2 for the log address of the ith normalized Gaussian packet, so the canonical slope is at A=sum a_i. Switching packets changes A to A−2 sum_{i in S} a_i. We can analyze a general integral cyclic register at any depth, taking w_i=−2a_i (or dividing by their common power of two to zoom to the active band). Let n=2^k, P the cyclic translation matrix, and

M_k=prod_i (I+P^{w_i}).

The columns record the physical orientation-count convolution at each starting phase; canonical translation is a permutation and doesn't affect any Smith invariant. Let h_i=v2(w_i), with h_i=∞ allowed for a zero address, m_h=# packets of depth h, and J the subset of missing depths j in [0,k−1] (m_j=0). Define R=1+sum_{j in J} 2^j and W=sum_i 2^min(h_i,k).

**Theorem.** The whole 2-adic Smith normal form depends only on the multiset of the h_i truncated at k, not on the odd parts of the physical packet addresses. Its rational rank (and Q_2 rank) is R. Its rank mod2 is max(0,2^k−W). Its nonzero Smith factors have total 2-adic valuation exactly

L_k = R sum_{h≥k} m_h + sum_{0≤h<k, m_h>0} (m_h−1)(1+sum_{j in J} 2^min(h,j)).

In particular the convolution is uniform on all n residues exactly when every level 0,...,k−1 is present. In that case there is one nonzero Smith factor, 2^(r−k), as required by total mass. If the occupied levels below k are all simple and no packet lies at depth ≥k, every nonzero Smith factor is a unit. Repeated levels may be invisible to the rational rank while still creating integral torsion.

### Proof

Work over Z_2[X]/(X^n−1). For h<k replace w_i by its representative 2^h u, u odd, without changing P^w; the factor 1+X^(2^h u) is (1+X^(2^h)) times the alternating geometric quotient. This quotient is a unit over the completed group algebra: reduction mod2 sees an odd number of terms and evaluates to 1 at X=1, the unique root of X^n−1 mod2. For h≥k the factor is 2. This proves Smith invariance under all the odd-part changes and gives a canonical product of dyadic cyclotomic factors.

A factor 1+X^(2^h) kills exactly the complex roots of order 2^(h+1), of which there are 2^h. The surviving roots are X=1 and the missing levels J, proving R. In characteristic two each factor is (X+1)^(2^h) times a unit when h<k; h≥k annihilates the whole ring mod2. Since X^n−1=(X+1)^n mod2, multiplication has rank max(0,n−W).

For the determinant length, let D be the product of the *distinct* occupied cyclotomic factors and C=(X^n−1)/D. Write the canonical product M=D E, where E is the product of the repeated residual factors and the scalar factors 2. In R0=Z_2[X]/(X^n−1), the ideal (D) is saturated because R0/(D) is free over Z_2. Multiplication by D identifies Z_2[X]/C with (D); hence torsion in R0/(DE) is exactly the finite cokernel of E on Z_2[X]/C. Here C has no common root with E. Its length is the 2-adic valuation of Res(C,E). A scalar 2 costs deg C=R. A repeated level h costs 1 at X=1; each missing level j contributes 2^min(h,j), because the resultant of two dyadic cyclotomic polynomials of distinct orders 2^(h+1),2^(j+1) has absolute value 2^(2^min(h,j)). This last formula is immediate by evaluating the higher-order polynomial at roots of the lower-order polynomial (each value is 2); resultant symmetry exchanges the roles if needed. This proves L_k exactly. Rank one means each translated column is identical, hence uniform; and conversely a nonuniform convolution has another nonzero Fourier coefficient.

These are ranks and determinant length, not a claim that L_k alone identifies the whole Smith list. The canonical product with repeated dyadic factors gives the entire list without any odd-part dependence.

### Controls

400 exact matrix Smith computations at k=1,...,5 tested up to ten physical packet weights, compared each entire valuation list to its dyadic-normalized product, and checked all three displayed formulas. For example at k=3, w=(1,1,4) has rank3, mod2 rank2, and total length2; the nonzero Smith valuations are (0,0,2). At the same k, w=(1,4) still has rank3, but no torsion and mod2 rank3. This is an actual repeated packet invisible to rational rank.

A compact exact replay:
```js
const V=x=>{if(!x)return 1000;let r=0;while(!(x&1n)){x>>=1n;r++;}return r};
const mask=(1n<<80n)-1n;
function invodd(a){let z=1n;for(let i=0;i<7;i++)z=z*(2n-a*z)&mask;return z}
function smith(k,weights){let n=1<<k,co=Array(n).fill(0n);co[0]=1n;
 for(let w of weights){let z=co.slice();for(let i=0;i<n;i++)z[(i+w)%n]+=co[i];co=z;}
 let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>co[(i-j+n)%n])),vs=[];
 for(let s=0;s<n;s++){let v=1000,pi,pj;for(let i=s;i<n;i++)for(let j=s;j<n;j++){let t=V(A[i][j]);if(t<v){v=t;pi=i;pj=j;}}
 if(v>=80)break;[A[s],A[pi]]=[A[pi],A[s]];for(let i=0;i<n;i++)[A[i][s],A[i][pj]]=[A[i][pj],A[i][s]];
 let inv=invodd(A[s][s]>>BigInt(v));for(let i=s+1;i<n;i++){let b=(A[i][s]>>BigInt(v))*inv&mask;for(let j=s;j<n;j++)A[i][j]=(A[i][j]-b*A[s][j])&mask;}vs.push(v)}return vs}
let tests=0;for(let k=1;k<=5;k++)for(let z=0;z<80;z++){let r=1+z%10,ws=Array.from({length:r},(_,i)=>{let h=(z*17+i*11+(i*z)%7)%(k+2);return (1<<h)*(1+2*((z+i*3)%11))});
 let hs=ws.map(w=>V(BigInt(w))),J=[...Array(k).keys()].filter(h=>!hs.includes(h)),R=1+J.reduce((a,h)=>a+(1<<h),0),W=hs.reduce((a,h)=>a+(1<<Math.min(h,k)),0);
 let L=hs.filter(h=>h>=k).length*R;for(let h=0;h<k;h++){let m=hs.filter(x=>x===h).length;if(m)L+=(m-1)*(1+J.reduce((a,j)=>a+(1<<Math.min(h,j)),0));}
 let a=smith(k,ws),b=smith(k,hs.map(h=>1<<h));if(a.join()!=b.join()||a.length!==R||a.reduce((a,v)=>a+v,0)!==L||a.filter(v=>!v).length!==Math.max(0,(1<<k)-W))throw Error("Smith");tests++}console.log(tests)
```

## 2. What a richer signed observer can recover

**Moment theorem.** For a fixed known number r of actual packets, the first r even moments of the signed slope address S=sum_i epsilon_i a_i (independent fair signs) as exact Q_2 values determine the unordered multiset of a_i². This statement is at *all precision*, not a claim that r low-bit measurements suffice. Passing to unsigned triangles via simultaneous conjugation does not affect even moments: odd-real normalization gives slope up to sign, and the tangent-log respects sign.

Proof: the formal moment series E exp(t S)=prod cosh(a_i t) in Q_2[[t]]. Taking log makes it additive. The coefficient of t^(2j) is c_j sum a_i^(2j), with all c_j nonzero. Indeed derivative log cosh= tanh, satisfying y'=1−y², y(0)=0; its odd rational coefficients alternate strictly in sign by induction and are never zero. The first r even raw moments determine these first r log coefficients. Newton identities give the elementary symmetric functions of a_i², hence the monic polynomial with these roots and their multiplicities. In Q_2 a square has at most two square roots and these differ by sign. Thus this richer observer recovers each packet address up to sign and permutation.

The final physical conversion is exact in principle: the tangent generator log is an isomorphism on 4Z_2, so each recovered ±a_i gives ± slope; for the genuine Gaussian packets this is a rational slope with odd denominator, whose reduced numerator and denominator are the primitive Gaussian coordinates. Their squared norm is the original rational prime-power packet. A packet is primitive because only one Gaussian prime direction above a rational prime was selected. Thus the unordered prime-power factorization is recovered by the exact all-depth moments. This does not manufacture those moments without knowing or sampling the physical marked family, and is not an efficient factorization algorithm. Contrast the rank-only observer, which never sees the odd parts of the addresses.

Even abstractly the r-moment count cannot generally be reduced: choose r distinct nonzero square roots in Z_2. Perturb only the constant coefficient of their squared-root polynomial by a sufficiently small nonzero 2-adic integer; Hensel lifts each simple root close to its old square, where being a nonzero square is an open condition. The first r−1 symmetric functions and therefore first r−1 even moments are unchanged, while the last changes. This is a control on arbitrary p-adic weights, not an attainable counterexample within the Fermat factor family.

## Structural transfer

The first missing slope level is literally a cyclotomic zero of a convolution matrix. The hidden repeated packet is an integral torsion contribution, exactly as the S5982 golden matrix retains extension data at the ramified prime. The old 64-tiling six-bit metagraph and Rule90 XOR Sierpinski triangles both use the characteristic-two powers of X+1; here repeated factors reduce rank at weight W rather than losing a mysterious bit. The prior F=U+S divisor board distinguishes incidence rank and prime-exponent weight; our formula separates distinct valuations from repeated ones via resultants. Noether's recent S267 quadratic moment bank and Littlewood's S266 multiplicatively independent electrical library are close structural parallels: a scalar spectral margin misses named multiplicity while full moments or a suitable product observable retain it. The 3-by-5 spin atlas still provides orientation geometry, not a proof that every Fermat rung must have multiple primitive packets.
