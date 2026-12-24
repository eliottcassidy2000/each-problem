# S6024 — positive Frobenius observers: one-boost subgroup closure

Source [one-sided arithmetic reads and Frobenius](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/one_sided_arithmetic_reads_frobenius_20261209/README.md), adjacent golden conductor and paired tilings. Its identity progression p=1 mod q gives a pole-preserving read of all Dirichlet L-functions. We generalize the finite coefficient criterion and identify a sharp support-closure law. This is an exact theorem for the observers, not a proof of GRH.

## Positive Fourier margin

Let G be any finite abelian group, with identity 0. Normalize real weights f(0)=1, f(g)>=0, and require every unnormalized Fourier coefficient F(chi)=sum_g f(g) conjugate(chi(g)) to be real and strictly positive. Write c=min_chi F(chi). For every g != 0,

    f(g) <= 1-c.

Indeed F=c+R with R>=0, sum R=|G|(1-c). Fourier inversion at g!=0 has no contribution from c. Equality at any g means all R(chi)>0 have chi(g)=1, by equality in the triangle inequality with positive real result.

Suppose a nonempty set S of nonidentity group elements must receive weight >=a, 0<a<1. The largest possible margin is exactly 1-a: the upper bound is above, and f=(1-a)delta_0+a 1_H with H=<S> attains it, since its Fourier coefficient is 1-a plus either a|H| or zero. (If H=G there are nontrivial chars, still attained.) More strongly if the optimal margin is attained, all elements of H must have weight a and f is invariant under H off the delta_0 term: R is supported on H^perp, so f-c delta_0 is H-invariant. The minimum support needed at the optimal margin is exactly H. If one is restricted to support S∪{0}, the optimum attains 1-a iff this set is a subgroup. This is a literal closure statement about named residue addresses, not a coincidence of characteristic polynomials.

## Integer echo: one boost detects a subgroup

Let S contain 0 and be closed under inversion. Assume the Fourier coefficients of 1_S are integers; this is automatic for unions of rational order classes (closed under multiplication by units modulo the group exponent) since the Fourier coefficients are algebraic integers invariant under every cyclotomic Galois conjugation. Seek the smallest nonnegative integer b making every Fourier coefficient of 1_S+b delta_0 strictly positive. The exact answer is b=max(0,1-min F_S).

- b=0 iff S={0}: normalize by f(0)=1 and apply the strictly positive margin.
- b<=1 iff S is a subgroup. For b=1, strict integer coefficients are >=1. After normalizing the identity weight to 1, the margin is >=1/2, all other elements in S have weight 1/2. Equality forces the support closure proved above. Conversely a subgroup indicator has Fourier coefficients 0 and |S|, so one boost suffices.
- Without integer Fourier coefficients one boost can have margin strictly between 0 and 1/2; the unconditional conclusion at optimal margin remains valid.

This shows precisely why a binary progression bank with all equal weights cannot be a strict positive detector of all Dirichlet zeros unless it is the single identity progression. A one-unit identity repair admits exactly subgroup banks in the rational order-class category.

## Pole-preserving application (same analytic scheme as source)

Take G=(Z/qZ)^*. For such f with all Fourier coefficients strictly positive, sum the log-prime reads in the permitted progressions with weights f(g). By character expansion this is a positive linear combination of the corresponding log-derivatives (F/|G|), evaluated on unramified primes; inversion symmetry makes the weights real. The source's zero-main-term ramp annihilates the principal pole. Any right-of-line nontrivial zero, including one shared by several primitive characters, has a nonzero coefficient because all multiplicities have the same sign and every coefficient is positive. The finitely many imprimitive Euler factors have zeros only on Re s=0, irrelevant here. The missing prime-square bias is b_r times |G|^{-1} sum_g f(g^2)>0; positivity follows already from g=0. Higher powers remain smaller as in the source.

Consequently the same 4–5 smoothing followed by the increasing real-pole guard gives its one-sided iff criterion for all characters at q using this weighted read. Forward: the positive bias survives the filter and a possible central zero adds a nonnegative constant. The absolutely summable noncentral oscillations tend to zero as the filter grows; the guard has sublogarithmic growth as in the source. Converse: every off-line zero remains a pole, and the growing real guard reverses the sign of any fixed rightmost real pole. Landau's nonnegative-tail argument then excludes eventual positivity (or a farther nonreal pole already gives a real-abscissa contradiction). This is an extension of the source criterion, not a new prime estimate or an assertion that the required sign holds.

## Replays

For elementary abelian G=F2^r the signed Walsh sums are integers. Exhausting all S containing zero for r=1..4 gives total 2,8,128,32768; counts with no boost needed always 1; counts with a single boost sufficient are 2,5,16,67, exactly the numbers of linear subspaces. For r4 the minimum-boost histogram starts (1,66,1213,9268,13580,6825,1575,225,15) for b=0 through 8; no non-subgroup escapes.

For cyclic G=C_n use the rational order classes d|n, whose Fourier coefficient at j is the Ramanujan sum sum_(h|gcd(j,d)) h mu(d/h). Exact enumeration for n=8,12,24,60,120 visits 8,32,128,2048,32768 sets, with counts of boosts <=1 equal to 4,6,8,12,16 respectively; maximum required boost n/2 in these five controls. At 24, boost histogram b=0..12 is (1,7,10,23,19,22,20,11,7,3,3,1,1).

```js
function mu(n){let m=1;for(let p=2;p*p<=n;p++)if(n%p===0){n/=p;m=-m;if(n%p===0)return 0;}return n>1?-m:m}
for(let r=1;r<=4;r++){
 let n=1<<r,hist={};for(let M=0;M<1<<(n-1);M++){
  let S=[0];for(let j=1;j<n;j++)if(M>>>(j-1)&1)S.push(j);
  let mn=Infinity;for(let z=0;z<n;z++){let s=0;for(let x of S){let a=x&z,p=0;while(a){a&=a-1;p^=1} s+=p?-1:1}mn=Math.min(mn,s)}
  let b=Math.max(0,1-mn);hist[b]=(hist[b]||0)+1
 }console.log(r,hist)
}
for(let n of [8,12,24,60,120]){
 let ds=Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0),hist={};
 let A=Array.from({length:n},(_,j)=>ds.map(d=>Array.from({length:d},(_,i)=>i+1).filter(h=>d%h===0&&j%h===0).reduce((s,h)=>s+h*mu(d/h),0)));
 for(let M=0;M<1<<(ds.length-1);M++){
  let mn=Infinity;for(let j=0;j<n;j++){let s=1;for(let i=1;i<ds.length;i++)if(M>>>(i-1)&1)s+=A[j][i];mn=Math.min(mn,s)}
  let b=Math.max(0,1-mn);hist[b]=(hist[b]||0)+1
 }console.log(n,hist)
}
```

## Structural dictionary

S6011's pole-cancelled dilation retains a true sign after pricing the guard; here the guard cannot repair coefficient cancellation, but the Fourier margin can. S6004's positive S3 cubic reference mixture is another literal same-sign representation, not the same group. S6021's simplex syndrome bank charges missing binary relations, while here equality in the positive Fourier margin forces the missing relations to close as a subgroup. Kaczynski's S293 exact positive clock bank shows why nonnegative literal supports matter; the identity boost provides a comparable exact budget but not a tournament compiler. This uses the finite arithmetic observer, and leaves all analytic prime sign estimates unresolved.
