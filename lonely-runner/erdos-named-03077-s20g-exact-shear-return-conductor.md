# Named transfer 795: exact nonparallel shear conductor and two-base grid clearance

S20g logical index 3077, source [72462ab](https://github.com/eliottcassidy2000/math/commit/72462abf49a8323344c32743e0e1bdea6c6961c6). Read actual Lean addition torus_decouple_clears: if all a_i=c r_i the shear theta+c t separates the lifted and base factors, with the cited lower-order LRC. The generic rectangle tests there are numerical, not a proof. Here is an exact nonparallel extension, independent of the single-slice covering obstruction.

Let the lifted nonzero integer frequencies be r_i with integer couplings a_i. Write g=gcd_i r_i>0, choose integral Bezout coefficients beta with sum beta_i r_i=g, c=(sum beta_i a_i)/g, and b_i=a_i-c r_i. All b_i are integers. Put D=gcd_i b_i>=0 (D=0 if all vanish).

## Exact shear-return conductor

There exists an x in R with a_i t ≡ r_i x mod 1 for every i if and only if D t is an integer (with D=0 permitting all t). In fact if the congruences hold, summing with beta gives g(c t-x) integral. Each r_i/g is integral, so subtracting r_i(c t-x) from the congruence gives b_i t integral for each i. Bezout then gives D t integral. Conversely use x=c t when D t integral.

This is independent of the Bezout choice: D equals gcd_{i,j}(r_i a_j-r_j a_i)/g. To see this, write r_i'=r_i/g, so the normalized minors r_i' b_j-r_j' b_i are multiples of D. Conversely sum them with beta_i, using sum beta_i r_i'=1 and sum beta_i b_i=0, to recover every b_j. Thus the shear-return time set is intrinsically determined by the two named integer rows, not by a pivot or an assumed uniform shift.

At t=j/D (D>0) the lifted factor reduces exactly to a homogeneous point theta'=theta+c t: the additional b_i t are integers. Use any homogeneous lower-order witness for the lifted frequencies. The remaining base problem is a literal discrete grid test, not a two-dimensional search.

## Sharp two-base grid gate

For one nonzero base character w mod D, the best distance is floor(q/2)/q>=1/3, q=D/gcd(D,w)>=2. For TWO nonzero base characters, a common point of the grid always has both distances >=1/5, sharp at D=5, w=1,2.

Proof: for the character of order q, the fraction of j with distance strictly <1/5 is (2 ceil(q/5)-1)/q, at most 1/2 for every integer q>=2. (Check 2<=q<=9; for q>=10 use 2ceil(q/5)-1<=2q/5+1<=q/2.) The bad sets both contain zero, so their union has size strictly less than D. Consequently some grid point clears both. D=5,w=1,2 attains only 1/5.

Thus when the base consists of one or two runners (lifted count 11 or 10), the full coupled torus clears at 2/25 whenever D>0 divides NONE of the base speeds. This uses the same lower-order LRC citation as S20g for the homogeneous lifted factor (margin >=1/12), not a new universal LRC theorem. The D=0 product case is S20g. The D>0 case is genuine nonparallel coupling; e.g. lifted frequencies r_i=i and a_i=2i except a_2=4+5, give D=5 with base speeds 1,2. It is NOT an arbitrary fixed slice: the allowed t is chosen from the shear-return conductor. If D=1 or a base speed is divisible by D, this specific grid gate is silent. It does not conclude the generic rectangle case.

As an independent exact replay, for every modulus 2<=D<=100 and all pairs 1<=w<=v<D, enumerate j=0,...,D-1. All 166,650 pairs clear at 1/5; the global minimum is attained at D=5,w=1,v=2. No floating tests needed: compute best integer residue-minimum and assert five times best >=D.

```js
let count=0;
for(let D=2;D<=100;D++)for(let w=1;w<D;w++)for(let v=w;v<D;v++){
 let best=0;
 for(let j=0;j<D;j++){let a=w*j%D,b=v*j%D;
   best=Math.max(best,Math.min(a,D-a,b,D-b));}
 if(5*best<D)throw Error("grid fails");
 count++;
}
if(count!==166650)throw Error("count mismatch");
```

No Lean replay; this independently extends the actual sheared-product statement to an exact named nonparallel modulus class. It also supplies the phase-return interpretation of the source's t-variation mechanism.
