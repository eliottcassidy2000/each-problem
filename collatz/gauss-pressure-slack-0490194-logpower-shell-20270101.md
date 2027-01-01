# Reuse the .49 Collatz certificate at .490194; thin odd shells at a log-power width

January 1, 2027. Inputs are Lagrange's actual 3^13 residue certificate (985446ece79494970b312f063ed85932247daf8f), and corrected thin odd-shell compiler (ee955c746d7c7bf4ffcd7dc9d3455486e2e27e06). This does NOT rerun or independently kernel-verify the large certificate; it proves two quantitative consequences of its reported exact integer bounds.

## Pressure-slack conversion without a new residue pass

The old positive vector V has maximum <=P=10^7 and min unit entry v=840670. At s0=49/100 every true row sum is >=R=10013837126/10^10, since the certificate's approximate weights were rounded DOWN. For a unit parent let a_k=V(child)/V(parent)*(3/2^k)^s0. Choose any subweights b_k<=a_k summing exactly R (scale the row). Every b_k <= (P/v)(3/2^k)^s0. Write L_k=log(2^k/3). For any integer threshold K>=2,

    sum b_k L_k <= R L_K + (P/v) sum_(allowed k>K) (3/2^k)^s0 (k-K)log 2.

The allowed exponents are a fixed parity and exclude one class modulo six on that parity rail, with 2<=k<=45. This remains true for every physical marked parent, not merely an averaged row.

For the six parity/forbidden-class pairs (even,0),(even,2),(even,4),(odd,1),(odd,3),(odd,5), choose K=8,10,8,9,7,9 respectively. The upper bounds on the displayed weighted derivative are ALL strictly <7.130, by the integer replay below. Numerically rounded upward they are 6.995,7.130,6.769,6.957,7.011,6.796. Using e^(-x)>=1-x for x>=0 gives the true row at s=s0+194/10^6:

    sum a_k exp(-.000194 L_k) >= R-.000194*7.130 > 1.

Indeed the slack remaining is >0.0000004926. Thus the existing V certifies s=.490194, with unchanged 2<=k<=45 alphabet. The stopping proof telescopes exactly as before, with constant v/P=.084067 and exponent s. The source's grouped and off-ray bounds also transfer by replacing s in their geometric rail factor B_s=(1+2^(-2s))/(1-2^(-6s)). This is a strict numerical gain without touching 3^13 rows.

### Exact compact replay

Use log2<693148/10^6 and log3>1098612/10^6, seen by the atanh series 2 sum_(j>=0) x^(2j+1)/(2j+1) with x=1/3 and 1/2 respectively (20 terms and geometric tail). W_k is now an UPWARD rounding for the derivative tariff, not the original downward certification weight.

```js
const Q=10n**10n,R=10013837126n,P=10000000n,vmin=840670n,D=1000000n;
let W=[];
for(let k=2;k<=45;k++){let lo=0n,hi=Q;while(hi-lo>1n){let m=(hi+lo)/2n;if((m**100n<<BigInt(49*k))>=Q**100n*3n**49n)hi=m;else lo=m;}W[k]=hi;}
let idx=0;
for(let p=0;p<2;p++)for(let ban=p;ban<6;ban+=2){
let K=[8,10,8,9,7,9][idx++];
let n=R*BigInt(K*693148-1098612)*vmin;
for(let k=K+1;k<=45;k++)if(k%2===p&&k%6!==ban)n+=P*W[k]*BigInt(k-K)*693148n;
let d=Q*vmin*D;
if(n*1000n>=7130n*d)throw Error("derivative bound");
}
if((R-Q)*1000000n*1000n<=194n*7130n*Q)throw Error("pressure");
```

## Stronger shrinking shell by a fixed-log Diophantine bound

The actual corrected thin odd-shell compiler locks the mark 1 mod 9, fills its allowed integer total-index interval and uses rotation alpha=log_64(4/3). It applies unchanged at the improved exponent above. Its elementary shrinking width was 1/sqrt(log log(X/y)) because its elementary rotation-net cost was exp(O(1/epsilon)). We can obtain some absolute eta>0 such that widths epsilon=(log(X/y))^(-eta) still support (X/y)^(s-o(1)) starts, separately in both mod-three unit classes, all inverse exponents <=45.

Use the classical effective lower bound for fixed logarithms of algebraic numbers, e.g. [Matveev, 2000](https://www.mathnet.ru/links/11696330cc866d273c92c771a63da235/im314_eng.pdf): there exist constants c>0,A>0 such that ||q alpha||>=c q^-A. Indeed multiply the defining nearest-integer expression by log64; the resulting form is (2q-6p)log2-q log3, nonzero by unique factorization. Its integer coefficients have magnitude O(q). No numerical value for A is asserted.

For a target arc of length delta proportional to epsilon, Dirichlet pigeonhole gives 1<=q<=O(1/delta) with 0<||q alpha||<=delta/4. Consecutive multiples of q alpha up to ceil(1/||q alpha||) form a delta-net on the circle, whose times are <=O(delta^(-A-1)). Hence any interval of that many consecutive phase indices contains a hit, uniformly in the starting phase. The source's choice of b=log64(X/u) needs an interval of h indices [b/4,b/3] of this size, and its stopping scale D therefore satisfies log D=O(epsilon^(-A-1)). The separate u>=10/epsilon constraint is smaller. Choose eta<1/(A+1); then log D=o(log(X/y)) for epsilon=(log(X/y))^-eta. The source's stopped antichain construction loses only D^s=(X/y)^o(1). The actual affine endpoint correction and first-crossing condition (use epsilon<=1/5) are already handled by the pinned compiler. Thus the improved exponent and a log-power shrinking physical shell follow with no new residue-bank replay. It remains a restricted inverse growth law, not Collatz convergence or full density.

Three archival source lenses:
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/collatz-two-phase-return-clock-temporal-and-odd.md (physical odd clock versus elapsed shortcut time)
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/collatz-synchronized-collar-closest-cooling-phase-lattice-20261225.md (integer log-phase lattice retaining actual collar counts)
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/kaczynski_erdos50_two_tier_renewal_interval_floor_20261211.md (strict pressure surplus supplies a stronger renewal floor).
