# Independent exact audit and tighter high-density harmonic cutoff

30 December 2026. The [39/40 high-density tariff](https://github.com/eliottcassidy2000/each-problem/commit/9b43c4226a3fc655abfb8527974f40b54faaf36f) passes independent replay. The same positive integer potential and same tilt r=24/25,z=20 already certify the slightly stronger exact cutoff e/d≥97427/100000=.97427. This is a rigorously enlarged sector, not a global Collatz proof.

The upper-enclosed row maximum over all 1458 unit lifts mod2187 is exactly 518853449544/26843545600<19329/1000. This is the upper envelope from the integer rounded recurrence, not the unrounded true operator optimum. The positive potential has range [5893877,1073741824], as in the pinned source. To reproduce the sharpened check, replace the final row inequality in the source's verifier by

```js
if(vis[v]||1000n*W>25n*19329n*BigInt(F[v%N]))throw Error("tight row");
```

and replace its final integer contraction comparison by

```js
const a=100000n,b=97427n;
if(!((3n*19329n)**a*25n**(7n*a/4n)
     <1000n**a*48n**(7n*a/4n)*20n**b))
  throw Error("density contraction");
```

Both exact checks passed. The first check encloses all actual unit-to-unit inverse transitions including all three lift choices. The recurrence H(x/2)=r(H(x)+h(x)) is exact for the infinite geometric tail, and adding r(z−1)h(x) gives the k=1 tilt. The initial bound 24 max F and upward rounding preserve a true upper bound even over arbitrary exponent sizes. A final nonunit inverse source, which cannot occur internally, costs at most B=rz+r²/(1−r), a uniform constant.

For the named physical record path, the existing K≥7d/4 guard implies
G=3^d2^-K≤r^Kz^e[3/(2r)^(7/4)·z^(-97427/100000)]^d
throughout the enlarged density sector. Using row bound R=19329/1000, the total geometric factor is <1 by the exact integer comparison above (numerically about .99999768977). All constants in the per-root sum remain finite; an improved exponent near the pressure boundary may require a larger constant, but is still summable. The uniform physical offset factor and the previous summable no-return seed bank therefore pay these actual record histories, and the prior bounded prehalving charge retains this property for the named actual boundary-failure subset.

This leaves the middle-density sector .30<e/d<.97427 unresolved by these two particular tariffs. No assertion is made that all actual record words meet either density constraint. The result is a small strict strengthening of the existing marked-residue bound, not an assumption that Haar phases model all integer roots.
