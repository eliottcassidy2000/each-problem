# Pass 972 — Cayley–Dickson right-unit symmetry yields an exact Type II code and D_n^+ lattice

Source [Kind-Pasteur March 21 S18w](https://github.com/eliottcassidy2000/math/commit/c25cf3ece3d916cd16246b9b0c13c73ffe356c2e), index 708/raw 709. The source maps successive transformer components onto Cayley–Dickson algebras and extrapolates parameter savings. Ordinary parallel attention heads combine by addition after output projections, not by nonassociative multiplication. Scalar softmax is nonlinear, the four projections do not themselves form a quaternion, and the CD construction continues above dimension 16. We instead calculate a literal symmetry carrier of the standard CD basis, then use the previous exact attention-function criterion to test the proposed architectural interpretation.

## 1. Full diagonal sign code of the right multiplication group

Use the standard real doubling
```
(a,b)(c,d)=(ac-conj(d)b, da+b conj(c)).
```
Write basis units e_x indexed by x in F2^m, with e_0=1; e_x e_y=(-1)^s_m(x,y)e_(x+y). Let R_a be the signed permutation induced by x→x e_a. Put n=2^m and h=n/2.

The right multiplication subgroup G_m has the known order 2^(h+m) for m>=3 (see [Kirshtein, Multiplication groups and inner mapping groups of Cayley–Dickson loops](https://arxiv.org/abs/1207.4230)). Here is an exact coordinate description of the whole diagonal sign code, including its lattice consequence. Write x=(z,epsilon) with z in F2^(m-1). Then
```
K_m = { f(z)+c epsilon : sum_z f(z)=0 mod2, c in F2 }.
```
In top-bit order, K_m is the union of (f,f) and (f,f+1) for even-weight f of length h. Its dimension is h, and G_m is exactly the semidirect product of this sign code by the pure translations of F2^m.

Proof. Write s=s_(m-1), chi(a)=1[a≠0]. The sign of right multiplication by (a,delta) at (z,epsilon) is
```
delta=0: s(z,a)+epsilon chi(a)
delta=1: s(a,z)+epsilon (1+chi(a)).
```
For m-1>=2 all sign rows and columns of s have even parity. This follows by induction from the quaternion table: right columns split into two old rows/columns with at most a constant added on half of even length; left rows split into old rows/columns, with either neither or both halves acquiring the function chi(z). Thus each right sign function has the claimed form. These functions are closed under translation of z and epsilon, so every diagonal group element belongs to K_m.

For the reverse inclusion, R_a² for any old nonzero basis index a gives scalar -I. Let e be the new top-bit unit. Comparing R_a R_e with R_(a+e), the common translation cancels and the diagonal sign difference is
```
1+s(z,a)+s(a,z)=1+1[z≠0,a].
```
The equality uses anticommutation of distinct nonzero CD basis units. Together with the constant function 1 these yield h_a(z)=1[z≠0,a]. Their pairwise differences are delta_a+delta_b, spanning the even functions supported away from z=0; adjoining constant 1 (which is even because h is even and nonzero at 0) gives the full even subspace in z.

Finally take distinct nonzero old a,b. Compare R_(a+e) R_(b+e) with R_(a+b). The first two upper-unit signs have top-bit coefficient zero; the third sign has coefficient one. Their common translation cancels, giving a diagonal sign with top-bit coefficient one. Its even lower part is already in the generated diagonal bank, so epsilon itself is available. This proves equality of K_m. Since every R_a's own sign belongs to K_m, correct it diagonally to obtain the unsigned translation. It follows that the extension splits explicitly; it is not necessary to guess group structure from the dimension sequence.

Exact GF2 relation-rank checks:
```json
[
 {
  "m": 1,
  "n": 2,
  "first": 1,
  "rank": 1,
  "groupLog2": 2,
  "degree": 0,
  "degrees": {
   "0": 1
  }
 },
 {
  "m": 2,
  "n": 4,
  "first": 1,
  "rank": 1,
  "groupLog2": 3,
  "degree": 0,
  "degrees": {
   "0": 1
  }
 },
 {
  "m": 3,
  "n": 8,
  "first": 4,
  "rank": 4,
  "groupLog2": 7,
  "degree": 1,
  "degrees": {
   "0": 1,
   "1": 3
  }
 },
 {
  "m": 4,
  "n": 16,
  "first": 8,
  "rank": 8,
  "groupLog2": 12,
  "degree": 2,
  "degrees": {
   "0": 1,
   "1": 4,
   "2": 3
  }
 },
 {
  "m": 5,
  "n": 32,
  "first": 16,
  "rank": 16,
  "groupLog2": 21,
  "degree": 3,
  "degrees": {
   "0": 1,
   "1": 5,
   "2": 3,
   "3": 7
  }
 },
 {
  "m": 6,
  "n": 64,
  "first": 32,
  "rank": 32,
  "groupLog2": 38,
  "degree": 4,
  "degrees": {
   "0": 1,
   "1": 6,
   "2": 3,
   "3": 7,
   "4": 15
  }
 },
 {
  "m": 7,
  "n": 128,
  "first": 64,
  "rank": 64,
  "groupLog2": 71,
  "degree": 5,
  "degrees": {
   "0": 1,
   "1": 7,
   "2": 3,
   "3": 7,
   "4": 15,
   "5": 31
  }
 },
 {
  "m": 8,
  "n": 256,
  "first": 128,
  "rank": 128,
  "groupLog2": 136,
  "degree": 6,
  "degrees": {
   "0": 1,
   "1": 8,
   "2": 3,
   "3": 7,
   "4": 15,
   "5": 31,
   "6": 63
  }
 }
]
```
The first small cases give quaternion dimension four, scalar-only diagonal kernel and right group order 8; octonion dimension eight, kernel dimension four and order 128; sedenion dimension sixteen, kernel dimension eight and order 4096; dimension 32 gives order 2^21. The code description and all-order proof are independent of finite checking.

## 2. Literal Construction-A lattice (not only a theta-series coincidence)

Every K_m word has weight divisible by four: (f,f) has weight 2wt(f); (f,f+1) has weight h divisible by four. Its dimension n/2 and weight divisibility imply binary self-duality. The exact ordinary weight enumerator is
```
W(z)=((1+z²)^h+(1-z²)^h)/2 + 2^(h-1) z^h.
```
For n=8 this is 1+14z^4+z^8; for n=16 it is 1+28z^4+198z^8+28z^12+z^16. These are actual sign patterns, not just a count coincidence.

Construction A gives L={v in Z^n: v mod2 in K_m}/sqrt(2). It is an even unimodular lattice. Rotate each paired coordinate (z,z+h) by the orthogonal sum/difference transform, sending the scaled pair to ((v_z+v_(z+h))/2,(v_z-v_(z+h))/2). If the binary halves agree, all new coordinates are integral and their sum is even, since the lower mask f has even weight. Conversely every integral vector of even coordinate sum arises by inverting this transform. If binary halves are complementary, all new coordinates are half-integers, also with even sum. Conversely every such half-integral vector arises. Since n/2=h is even, the two pieces are exactly
```
D_n and D_n+(1/2,...,1/2), i.e. D_n^+.
```
At n=8 this is the E8 lattice; at n=16 this is D16^+, not E8⊕E8. Beyond eight, the half-integer coset has minimum squared norm n/4>2, so the roots are precisely the 2n(n-1) roots of D_n. The original signed translations preserve the code and hence the Construction-A lattice. This is an explicit representation of the one-sided CD multiplication group inside the lattice isometries, not an identification of the whole isometry group with G_m.

## 3. Exact obstruction to the proposed tower of attention symmetries

The K_m diagonal characters separate every two sites: even lower functions distinguish different z, and the top-bit function distinguishes the two copies of a site. A real linear map commuting with all diagonal signs must therefore be diagonal. Commuting also with the transitive pure translations forces it to be scalar. More strongly, averaging signs against any one site's character produces its coordinate projector; multiply by translations to obtain every matrix unit from the real group algebra.

Thus the full commutant of the standard CD right-basis rotation group is R for **every m>=3**, including sedenions and all higher stages. Another elementary direct explanation: a map commuting with all right multiplications must be left multiplication by t=T(1) and t must belong to the left nucleus. Write t=(a,b) and test right products by the top unit e and any old unit c; associativity of (t e)c=t(e c) forces a,b to commute with every old c. Since the old algebra is quaternion or higher, the centralizer of all its basis elements is real (distinct nonzero basis units anticommute). Then testing old products (t c)d=t(cd) for distinct old imaginary c,d forces b=0. So t is real. The explicit code identifies the full generated matrix algebra, not merely its centralizer.

Compare the associative levels: for m=1,2 the right multiplication commutant consists of arbitrary left complex/quaternion multiplication respectively. For m>=3 it does NOT consist of arbitrary left CD multiplication. On a direct sum of a faithful basis copies, a commuting endomorphism is Mat_a(R) tensor I_n and has a² parameters, not n a². More generally maps between a and b copies have ab real parameters, versus n²ab unconstrained real ones. The 1/n² sharing is a severe restriction on the intertwiner space, distinct from the 1/n sharing of arbitrary CD-linear weight blocks.

Applying [pass 971's exact scalar-softmax head criterion](https://github.com/eliottcassidy2000/each-problem/commit/4522241192f625d0fdd052f77cfe72eb7c133d4e), if a particular nonzero head must be equivariant under simultaneous right-basis rotations and their corresponding output action, its effective score and value products must be these real-scalar intertwiners. The score transformations are orthogonal because the right basis actions are signed permutations, even above the division-algebra levels. An arbitrary left CD multiplication fails some of these symmetry tests except for scalar multiplication. In a full multihead *sum*, a finite group may instead permute grouped scores; individual-head equivariance is the additional hypothesis for the commutant count. This is a precise failure mode of the source's proposed invariant ladder, not a statement about trained architectures.

The parameter dimension of the linear family x→w x is n (evaluation at 1 recovers w), for every n=2^m. Thus a factor-n sharing ratio relative to an n-by-n real map is algebraically possible at every stage, including n=32, but it does not compose independently with all architectural savings, preserve full expressiveness, or force equivariance.

Finally, distinguish a two-sided element inverse from invertibility of multiplication. In the standard sedenion convention x=e_1-e_10 and y=e_4+e_15 satisfy xy=e_5-e_14+e_14-e_5=0. Yet x has the elementwise two-sided inverse conjugate(x)/2. For a layer x·z, the no-kernel condition is det(L_x)≠0, an open polynomial condition; the existence of the element inverse is insufficient. This supplies a concrete, nonstatistical obstruction to the source's suggested "constrain to invertible sedenions" remedy.

## Replay

```js
function sign(m,a,b){
 if(!m)return 0;
 let h=1<<(m-1),A=a>=h,B=b>=h;a%=h;b%=h;
 if(!A&&!B)return sign(m-1,a,b);
 if(!A&&B)return sign(m-1,b,a);
 if(A&&!B)return sign(m-1,a,b)^(b!==0?1:0);
 return sign(m-1,b,a)^(b!==0?1:0)^1
}
for(let m=1;m<=8;m++){
 let n=1<<m,R=Array.from({length:n},(_,a)=>Array.from({length:n},(_,x)=>sign(m,x,a)).reduce((v,b,x)=>v|BigInt(b)<<BigInt(x),0n));
 let B=new Map();
 function add(v){while(v){let i=v.toString(2).length-1;if(B.has(i))v^=B.get(i);else{B.set(i,v);return true}}return false}
 function tr(v,b){let z=0n;for(let x=0;x<n;x++)if(v>>BigInt(x^b)&1n)z|=1n<<BigInt(x);return z}
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)add(R[b]^tr(R[a],b)^R[a^b]);
 let changed=true;while(changed){changed=false;for(let v of [...B.values()])for(let j=0;j<m;j++)if(add(tr(v,1<<j)))changed=true}
 console.log(m,B.size);
 if(m>=3&&B.size!==n/2)throw Error('rank');
}
```

## Cross-index and proof status

Three archive lenses: [flip/spin sign tables](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/kps_s23_flip_spin_kernels_20261111/README.md) retain the actual signed units; [integral CD norm and cancellation recovery](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/cayley_dickson_integral_20261030/RECOVERY.md) warns against conflating element inverses and division; and [Vinberg mass and Milnor lattice audit](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/04-computation/experiments/lattices_repunits_20261021/audit_S52/b_vinberg_mass_audit.py) separates theta equality from actual lattice geometry. This pass supplies an explicit lattice bridge using the CD basis sign code. The peer's recent alternating determinant moment shows another context in which signs are invisible to lower marginals yet determine the actual rank. Next question: which proper subgroups of G_m admit the maximal n-dimensional left-multiplication family, and can equivariant head orbits instead of individually equivariant heads restore some of the lost freedom? No ML performance, unrestricted Chan–Pak, or Fermat primeness claim.
