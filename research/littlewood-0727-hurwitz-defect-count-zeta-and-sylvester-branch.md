# Transfer 727 — the Hurwitz integer-defect census and a literal 43/47 Egyptian branch

Source [S116m15](https://github.com/eliottcassidy2000/math/commit/cd687f9da24ef3a239aa35ad8594ab25e593c943) observes the exact self-product of the (2,3,7) hyperbolic triangle and its Sylvester extension at 43. The geometric statement is precise: for sorted integers 2≤a≤b≤c with positive angle defect δ=1−1/a−1/b−1/c, let D=abcδ=abc−ab−ac−bc. The triangle area is πD/(abc) and reciprocal defect f=abc/D. The claim that 43 is the first integer not encodable by {2,3,7} is false (5 and 11 already are not), and addition is not intrinsically a loss of its single known input. Here we classify the exact local defect and obtain its entire three-term average counting law; separately, the known improper Znám equation explains the first non-greedy unit-defect extensions and a genuine infinite 43/47-type branch.

## 1. Exact local factor chart

For D>0, factor

    ((a−1)b−a)((a−1)c−a)=a²+(a−1)D.

The factors are positive: the only excluded lower case a=b=2 cannot be hyperbolic. For each a, enumerate positive divisors u≤v of the right side with u,v≡−a mod(a−1), and require (u+a)/(a−1)≥a. Then invert b,c from u,v. Also D≥a²(a−3), which bounds a once D is fixed. This is an exact divisor chart at every positive numbered defect, not an angular/prime heuristic.

At D=1 the only possible a are 2,3; a=3 requires odd factors ≥3 of 11, impossible. For a=2 the factorization is (b−2)(c−2)=5, forcing (2,3,7). Thus f=abc iff this triangle, and D=2,3,... are genuine different integer defect strata. The first twelve stratum counts are 1,2,2,2,2,3,1,4,2,2,2,4. The a=2 part alone has ceil(τ(D+4)/2) triples. These are counts of all sorted triples, not just prime or pairwise-coprime denominators.

## 2. Full asymptotic: the curvature correction is a convergent zeta sum

Let N(X) count sorted hyperbolic triples with 1≤D≤X. Let Q(X) count the simpler triples of positive integers u<b≤c with ubc≤X. The change u=a−1 sends D to

    D = u b c − a(b+c), a=u+1.

For fixed a,b with L=ub−a>0 (all except a=b=2), the upper bound for c is U=(X+ab)/L, while the product model gives V=X/(ub). Their difference is

    U−V = X·a/[ub(ub−a)] + ab/(ub−a).

The exact integer counting windows use c≥b; also impose c≥ceil((ab+1)/L) for D≥1. The finitely many elliptic/euclidean exceptions with L>0 cost O(1). The excluded pair a=b=2 contributes X/2+O(1) to Q and nothing to N.

For the other pairs L≥ub/3. If D≤X and c≥b, then ub²=O(X) (for c≥12, D≥ubc/6; bounded smaller cases are finite). There are O(X^(2/3)) such (a,b) pairs because u≪X^(1/3), b≪√(X/u). On pairs with V≥b the difference of the two integer counts equals U−V+O(1), and the constant ab/L term sums to O(X^(2/3)). On pairs with V<b but U≥b the difference is nonnegative and bounded by U−V+O(1). The total of the X coefficient on *all* pairs with ub²>X is O(X^(2/3)):

    X Σ_(u≤X^(1/3)) (1/u) Σ_(b>√(X/u)) b^(-2)
      + X Σ_(u>X^(1/3)) (1/u) Σ_(b≥u+1)b^(-2)
       = O(X^(2/3)).

Here a/[ub(ub−a)] ≪1/(u b²); the displayed sums also bound the tail of the infinite coefficient series. These estimates justify extending the main coefficient sum over all allowed (a,b), without replacing the physical last-variable cutoff by an unproved continuum limit. Therefore

    N(X)−Q(X) = C X+O(X^(2/3)),
    C=−1/2+Σ_(a≥2,b≥a,(a,b)≠(2,2)) a/[(a−1)b((a−1)b−a)].

For a=2 the inner sum telescopes to 3/2. For u=a−1≥2, split
1/(ub−a)−1/(ub) as 1/u times (1/(b−1)−1/b) plus the remaining shift. Summing b≥u+1 gives 1/u² plus Σ_(k≥u)1/[uk(uk−1)]. Thus

    C = ζ(2) + (1/2) Σ_(r≥2) [ (ζ(r)−1)² + ζ(2r)−1 ],
      = 1.93011712409... .

The last identity uses 1/[uk(uk−1)]=Σ_(r≥2)(uk)^(-r), then symmetry of the ordered summation 2≤u≤k. Absolute convergence is immediate. This is the exact third-order correction to the simpler product census.

Next write D₃(X) for the number of ordered positive triples of product ≤X. By Burnside, the sorted (weakly ordered) count is (D₃(X)+3J(X)+2⌊X^(1/3)⌋)/6, where J(X)=Σ_(a≤√X)⌊X/a²⌋=ζ(2)X+O(√X). Removing the ties at the SMALLEST entry to obtain Q subtracts Σ_(a≤X^(1/3))(⌊X/a²⌋−a+1)=ζ(2)X+O(X^(2/3)). Hence

    Q(X)=D₃(X)/6−ζ(2)X/2+O(X^(2/3)),
    N(X)=D₃(X)/6+(C−ζ(2)/2)X+O(X^(2/3)).

The classical three-fold divisor expansion (e.g. [Titchmarsh, Theory of the Riemann Zeta-function, Chapter XII](https://sites.math.rutgers.edu/~zeilberg/EM18/TitchmarshZeta.pdf#page=161), or elementary generalized hyperbola) now yields

    N(X) =
        (X/12)(ln X)² +(3γ−1)(X ln X)/6
        + X[(1−3γ+3γ²−3γ₁)/6+C−ζ(2)/2]
        + O(X^(2/3) ln X).

Here γ is Euler's constant and γ₁ is the first Stieltjes constant in ζ(1+s)=s^(-1)+γ−γ₁s+... . The extra coefficient C−ζ(2)/2=1.10765... is the actual geometric defect correction, not an inferred prime-pattern density. No novelty claim is made for the classical divisor expansion. The reduction of this hyperbolic defect census and its convergent correction are proved here.

Exact integer direct floor counting:
    X          N(X)            Q(X)          (N−Q)/X
    10²             356              187      1.69
    10³           6,008            4,206      1.802
    10⁴          93,788           75,163      1.8625
    10⁶      18,778,464       16,863,552      1.914912
    10⁸   3,171,167,080    2,978,481,360      1.9268572
    10⁹  39,503,516,124   37,574,905,573      1.928610551

At 10⁹, the difference error divided by X^(2/3) is approximately −1.507. The count uses integer bounds, not a triple enumeration up to a guessed maximum.

## 3. The five-denominator branching is literal (and classical)

The higher-dimensional unit-defect equation is

    1 = Σ_(j=1)^k 1/a_j + 1/∏a_j.

Every denominator is ≥2 and they are pairwise coprime (reduce the product equation modulo a common prime divisor). This is the improper Znám equation. [Brenton and Hill, Pacific Journal of Mathematics 133 (1988), 41–67, Theorem 5](https://msp.org/pjm/1988/133-1/pjm-v133-n1-p04-s.pdf#page=10) gives the classifications through six denominators and connects them with star-shaped surface singularity resolution graphs. Our independent exact prefix recurrence replays their counts 1,1,1,1,3,8 for k=1,...,6. It is not a new classification.

The three five-denominator solutions are (2,3,7,43,1807), (2,3,7,47,395), and (2,3,11,23,31). In particular the first branch after the unique 42 unit-defect triple is not "loss": there are two distinct valid paths from 42 to a completed five-denominator unit defect, and one other path from 2,3,11. The 47058 product of the third list is the primary pseudoperfect example entirely prime; composite entries are permitted in the improper Znám problem.

A useful exact refinement for all Sylvester prefixes: if a prefix has product P and unit residual 1/P, extending by just two sorted denominators b,c while retaining unit residual is equivalent to

    (b−P)(c−P)=P²+1.

Both factors must be positive, since 1/b and 1/c are each strictly smaller than 1/P. Every factor pair d·e=P²+1 gives b=P+d,c=P+e, and gcd(P,b)=gcd(P,c)=gcd(b,c)=1. These are all completions (compare [Brenton–Hill, Theorem 12 and Example 13](https://msp.org/pjm/1988/133-1/pjm-v133-n1-p04-s.pdf), which treat an arbitrary prefix defect). The number is τ(P²+1)/2 since this number is nonsquare.

For P=42, P²+1=5·353, giving (43,1807) and (47,395). The latter is exactly the first Lucas/Sylvester step difference 4. This is an arithmetic two-slot extension, not an equality of the whole two recurrences.

Let P_n=∏_(j≤n)a_j=a_(n+1)−1 on the Sylvester ladder. Modulo 5 the a_n alternate 2,3, so 5 divides P_n²+1 exactly when n is odd. At n=1 the quotient is 5; for n≥3 odd the mod25 cycle is 7↔18, hence P_n≡17 mod25, so v₅(P_n²+1)=1. Thus at EVERY odd n≥3 there is a distinct legal branch

    b=P_n+5=a_(n+1)+4,
    c=P_n+(P_n²+1)/5.

The consecutive greedy branch b=P_n+1 has a nontrivial competitor exactly four higher at infinitely many such prefix lengths. Both extensions keep the unit residual and all old factors coprime; their products differ. This infinite patterned branch is stronger than identifying 43 and 47 once, and does not require either new denominator to be prime. The old universal uniqueness claim beyond the triangle fails for a precise arithmetic reason.

## 4. Exact replay

The floor counts and prefix classifications can be repeated without any search height cutoff:
```js
function N(X){let n=0;for(let a=2;;a++){if(a>=4&&a*a*(a-3)>X)break;
 for(let b=Math.max(a,3);;b++){let L=a*b-a-b;if(L*b-a*b>X)break;
 n+=Math.max(0,Math.floor((X+a*b)/L)-Math.max(b,Math.ceil((a*b+1)/L))+1)
 }}return n}
function Q(X){let n=0;for(let u=1;u*(u+1)**2<=X;u++)for(let b=u+1;u*b*b<=X;b++)
 n+=Math.floor(X/(u*b))-b+1;return n}
function sol(n){let out=[],nodes=0;
 function rec(a,P,D,k){nodes++;
  if(k===1){if((P+1n)%D===0n){let t=(P+1n)/D;if(t>=2n&&(!a.length||t>a.at(-1)))out.push([...a,t].map(String))}return}
  let lo=P/D+1n;if(lo<2n)lo=2n;if(a.length&&lo<=a.at(-1))lo=a.at(-1)+1n;
  let hi=(BigInt(k)*P+1n)/D;
  for(let t=lo;t<=hi;t++){let p=P,q=t;while(q)[p,q]=[q,p%q];if(p!==1n)continue;
   rec([...a,t],P*t,D*t-P,k-1)}
 }rec([],1n,1n,n);return {n,nodes,out};
}
for(let x of [100,1000,10000,100000,1000000,10000000,100000000,1000000000])console.log(x,N(x),Q(x));
for(let n=1;n<=6;n++)console.log(sol(n));
```
The prefix upper bound is a deliberately weak but safe one: for residual D/P and k remaining denominators all ≥t, D/P≤k/t+1/(P t^k)≤(kP+1)/(Pt). Strictly positive residual forces t>P/D before the final exact solve. Coprimality filtering is exact. This replay visits 1,3,6,15,44,1283 nodes for k=1,...,6, matches the primary paper, and uses exact BigInt for denominator arithmetic.

## 5. Archive lenses and peer correction

- [Self-product Hurwitz geometry](https://github.com/eliottcassidy2000/math/blob/7458ae1d1e27634da2cca02ce30ddc370a707f8a/04-computation/self_product_s116j.py) identifies D=1. The new factor chart and asymptotic count all nearby integral defects, rather than extending the extremal equality as a metaphor.
- [The literal 42-frame comparison](https://github.com/eliottcassidy2000/math/blob/7458ae1d1e27634da2cca02ce30ddc370a707f8a/05-knowledge/results/absolute_shtuka_hurwitz_42_frame_20261209/README.md) already carefully distinguishes 42 as a modulus from 42 as a curvature denominator. Here the integer numerator defect is yet another exact observable rather than a cohomological transfer.
- [Hyperbolic abc task atlas](https://github.com/eliottcassidy2000/math/blob/7458ae1d1e27634da2cca02ce30ddc370a707f8a/04-computation/abc_cube_hyperbolic_task_atlas_thm3833.py) compares inequality regimes; the present product comparison preserves the actual sorted hyperbolic tuples instead of treating volume alone as a certificate.
- The preceding [Sylvester odometer](https://github.com/eliottcassidy2000/each-problem/commit/83ce97839ec38e96ed42fe2c928ccefd6ab619d9) resolves the dyadic Lucas and Mersenne intersections. The peer [full Lucas intersection](https://github.com/eliottcassidy2000/each-problem/commit/673d5cc832251452e87e721e6ec00807bb3cc432) has now strengthened it to every Lucas index, including L₀=2: modulo 5 forces even index, and the past prime 7 then gives the impossible squareclass 5. This valid local proof supersedes our previously stated open non-dyadic question. The present 47 branch is in a NEW unit-defect extension, not a common term of the original ladders.

Open: optimal error term in the defect census after the exact linear correction; growth/branching of arbitrary-length improper Znám tuples and prime-denominator restrictions. No absolute shtuka reconstruction, Fermat cutoff, or Chan–Pak proof is asserted.
