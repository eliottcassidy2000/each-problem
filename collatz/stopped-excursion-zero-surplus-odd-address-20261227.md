# Complete INTO-1 excursion: zero surplus letter value-floor window

Along a proper positive shortcut excursion stopped at first 1, all preterminal states are distinct. The port product in [L297](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallb/excursion/L297_excursion_ledger/_proof.md) concerns the odd states only. The [previous suffix replay](https://github.com/eliottcassidy2000/each-problem/commit/a872d5d793114e6a1f52fa701fd192ad06803a86) checked all starts <=X=2^24 to first 1 and gives odd reciprocal charge <0.689864. We bound the high prefix before first entry <=X.

## Odd-to-odd exact shell comparison
Let A_n count high-prefix odd values <=2^n. For each n>=25 shift r>=1 odd visits forward in that prefix; at most r terminal inputs cannot be shifted. If start x<=2^n and landing odd y>=2^(n-1), the total positive halving exponent E satisfies
2^E <= 2(3+1/X)^r,
by the exact port identity using x_i>X for all r source visits. Put K=floor(log2(2(3+1/X)^r)).
A specified positive valuation word of r letters summing to E fixes exactly one odd residue mod2^(E+1). Indeed the exact first valuation means 3x+1=2^e mod2^(e+1), and specifying the next odd residue modulo a higher power fixes a unique extension because 3 is odd. Induct on the letters. Thus each of binom(E-1,r-1) words has at most max(1,2^(n-E-1)) representatives in [1,2^n]. The shift is injective on indices, giving
A_n-A_(n-1) <= v(n,r)=r+sum_{E=r..K} binom(E-1,r-1) max(1,2^(n-E-1)).
Take the minimum over r within 10 of floor(n log_3 2) for 25<=n<=600.

Odd 3-units are residues 1,5 mod6. The j-th such integer in (L,2L], L=2^(n-1), is >=L+3j-3, from the alternating gaps 2,4. All odd values except possibly the initial odd are 3-units. Hence the shell reciprocal mass is at most
1/L + (1/3)log(1+3v/(L-3)).
The extra 1/L allows a nonunit initial odd. Integrate each interval of length 3 before summing. We use the rational fifth-degree upper log polynomial z-z²/2+z³/3-z⁴/4+z⁵/5, valid for all z>=0 by differentiation, with z rounded upward to a multiple of 2^-50. Exact n=25..600 summation is <3.345 (actual rational upper 3.344213086), 1,409,676 coefficient checks.

## Tail certificate
For n>=601 choose r=floor(n log_3 2), so r-1>=.63n-2, verified from 3^63<2^100. Since (3+1/X)^1000<3^1001, K-1<=(1.001)n. With z=12/7, bound binom(E-1,r-1)<=(1+z)^(E-1)z^(1-r). If E<=n-1 use the normalized multiplicity 2^-E; otherwise use 2^(1-n). In either case the normalized coefficient is <=2z² B^n<6*(.97)^n, where B=(19/7)^1.001*(12/7)^(-.63)/2<.97. The latter is the integer inequality
19^1001 * 7^630 *100^1000 <14^1000 *7*12^630 *97^1000.
There are <2n terms. The high tail, using even the crude v/L shell mass rather than harmonic refinement, is bounded by 12 sum_{n>=601} n(.97)^n + sum_{n>=601}2n/2^n <0.002843. Therefore high odd reciprocal charge <3.347843.

Full proper excursion odd charge <3.347843+0.689864=4.037707<6 ln2. Its port product is <4, uniformly in length. If u_l<4^l/(2*3^l), then 2^E<2^(2l+1), giving **E<=2l**, closing the surplus-letter gap in the sufficient value-floor window. This DOES NOT prove X_+(l)>=2l: one must still exclude all deep ends below the floor in that window (and the known depth-22 diagonal break remains). Neither does it prove arbitrary convergence. It is a finite-window improvement from 85 to 2, 1, now zero extra letters.

## Exact reproducible certificate
```js
const X=2n**24n,Q=2n**50n,den=60n*Q**5n;let num=0n,tests=0;
for(let n=25;n<=600;n++){
 const lo=2n**BigInt(n-1);
 let r0=0;while(3n**BigInt(r0+1)<=2n**BigInt(n))r0++;
 let best=null;
 for(let r=Math.max(1,r0-10);r<=r0+10;r++){
  let rhs=2n*(3n*X+1n)**BigInt(r),scale=X**BigInt(r),K=0;
  while(scale*2n**BigInt(K+1)<=rhs)K++;
  let comb=1n,sum=BigInt(r);
  for(let e=r;e<=K;e++){
   if(e>r)comb=comb*BigInt(e-1)/BigInt(e-r);
   sum+=comb*(n-e-1>=0?2n**BigInt(n-e-1):1n);tests++;
  }
  if(best===null||sum<best)best=sum;
 }
 let z=(3n*best*Q+(lo-3n)-1n)/(lo-3n);
 let poly=60n*z*Q**4n-30n*z*z*Q**3n+20n*z**3n*Q**2n-15n*z**4n*Q+12n*z**5n;
 num+=poly/3n+1n+(den+lo-1n)/lo;
}
if(num*1000n>=3345n*den)throw Error("finite");
if(3n**63n>=2n**100n)throw Error("theta");
if((3n*X+1n)**1000n>=3n**1001n*X**1000n)throw Error("exponent");
if(19n**1001n*7n**630n*100n**1000n>=14n**1000n*7n*12n**630n*97n**1000n)throw Error("ratio");
console.log(tests); // 1409676
```

Archive bridges: [composition-balanced dyadic blocks](https://github.com/eliottcassidy2000/math/commit/0b54bf74cb4535a8e4a6b40c5cdfec16fcfe60a6) explains composition counts; [reciprocal-odd cumulants](https://github.com/eliottcassidy2000/math/commit/5ce9e76d23b04a4260bf07f2a97cd9074ba7d144) motivate port charge; [L980 occupancy](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g2_divergence/L980_divergent_occupation_exponent/_proof.md) supplies shift injectivity. The odd-index address keeps actual odd returns rather than charging even states. The shell ordering retains literal 3-unit positions.
