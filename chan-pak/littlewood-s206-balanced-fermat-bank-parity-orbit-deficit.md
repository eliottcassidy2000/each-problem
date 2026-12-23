# S206: exact partial-converse phase law and an infinite Fermat-bank obstruction

**Proved.** The root converse yields a sharp log-periodic correction to the parameter-capacity bound for *balanced* O/Z seeds R=2d with e nonzero. It excludes an infinite physical bank of the root together with **all Fermat-rung balanced seeds** d=F_j=2^(2^j)+1 (including composite Fermat numbers). In the odd residue class 1 modulo 3 this bank misses at least (.00482329…−o(1))X values <=X. This is an obstruction to this specific infinite bank, not to arbitrary banks, not a claim about the number of Fermat primes, and not the Chan–Pak theorem.

Primary archival sources: [S206 exact parameter capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/parameter-capacity/PARAMETER_CAPACITY.md), [root converse and d=1 collapse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/root-oz-noncofiniteness/ROOT_OBSTRUCTION.md), [modular root capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/root-residue-capacity/ROOT_RESIDUE_CAPACITY.md), [KPS S13 partial involution](https://github.com/eliottcassidy2000/math/commit/85ded70955a2546465dc151e4cd839cdab79a0ef). S13 already notes partial symmetry at R=2d; here we quantify its height-conditioned orbit cost.

## 1. The same-parity subset has a new exact phase

Let H(m)=1+2m−Q(m) be the root count, Q(2m)=Q(m), Q(2m+1)=Q(m)+m+(m mod2). The S206 involution on m>=1, m=2^k+a, 0<=a<2^k, is T(m)=2^(k+1)−1−rev_k(a). It preserves H, and has O(sqrt X) fixed points with H<=X.

For b=0,1 let B_b(X) count m>=2 with H(m)<=X and m mod2=T(m) mod2=b. The most significant digit of the k low bits is the complement of T(m)'s parity, so the simultaneous parity marks simply restrict two endpoint coordinates.

In block [2^k,2^(k+1)) put x=m/2^k and y=2−u(m), where u(m)=rev_(k+1)(m)/2^(k+1). Then both coordinates lie in [1,2] and the root count is 2^k xy+O(k+1). Also y=T(m)/2^k+O(2^-k). Parity b=0 of m fixes y∈[3/2,2], and parity0 of T fixes x∈[3/2,2]. Similarly b=1 fixes x,y∈[1,3/2]. Endpoint conventions change only the negligible boundaries.

Write F_(a,c)(z) for the area in [a,c]^2 with xy<=z. Elementary horizontal integration gives:
- 0 for z<=a²;
- z ln(z/a²)−z+a² for a²<=z<=ac;
- z−2ac+a²+z ln(c²/z) for ac<=z<=c²;
- (c−a)² for z>=c².

The balanced top/bottom digit grid argument of S206 or S82 gives a uniform block error O(2^(k/2)): one point per balanced Hammersley rectangle and the monotone boundary crosses O(2^(k/2)) cells; an O(k+1) count perturbation costs O(k+1+2^(k/2)) by the same boundary-strip area estimate. Summing relevant blocks gives

    B_b(X)=Σ_(k>=0) 2^k F_b(X/2^k)+O(sqrt X),
    F_0=F_(3/2,2), F_1=F_(1,3/2).

This is a *height-conditioned* same-parity count. It is not one-half of the scalar parity total.

Set X=2^K t, 1<=t<2. Extend the geometric sum to negative k with O(1) error. Then B_0(X)=X L_0(t)+O(sqrt X), B_1(X)=X L_1(t)+O(sqrt X), where

    L_0(t) = [1/8+ F_0(2t)/2]/t,
    L_1(t) = [1/8+ F_1(2t)/2+F_1(t)]/t.

All earlier blocks are full (area 1/4), all later blocks empty, which proves the displayed formulas. Substitute the piecewise area explicitly:

    L_0(t) =
      1/(8t),                              1<=t<=9/8;
      ln(8t/9)−1+5/(4t),                   9/8<=t<=3/2;
      1+ln(2/t)−7/(4t),                    3/2<=t<2.

    L_1(t)=L_0(t)+ln(9/8)                  throughout [1,2).

The common minimum phases occur at t=5/4, the common maximum at t=7/4. Indeed the derivative of the middle piece is (t−5/4)/t² and the last (7/4−t)/t². Direct comparisons of endpoints complete the extrema. Thus

    min L_0=ln(10/9), max L_0=ln(8/7);
    min L_1=ln(5/4),  max L_1=ln(9/7).

The constant difference between the parity-square masses is exact at leading order for *every* phase. The 5/4 and 7/4 phase positions are geometry of a dyadic hyperbolic cutoff, not numerical speculation.

## 2. Odd residue marks survive the new correction

Fix an odd modulus p and a root count residue r. Then

    B_(b,r)(X)=B_b(X)/p + o_p(X),

uniformly along the moving dyadic phase. This follows from the S206 primitive chain for (m mod2p,Q mod p) with uniform stationary law. Fix L top digits and L bottom digits: each permitted endpoint box has free middle digits converging uniformly to stationary; the bottom block preserves uniform Q conditional on m residue. Fix b and T parity b via these endpoints. Apply the same clipped-cylinder argument as in S206 root-residue proof, intersecting the two parity-square edges in addition to the single height boundary. The normalized boundary loss is O(2^-L) plus a negligible small-height exclusion; hence let X→∞ first, then L→∞. The result is uniform in the height phase because the boundary estimate is uniform. Equivalently the quantitative contraction from [KPS S13 continuation](https://github.com/eliottcassidy2000/each-problem/commit/fd54da0140bbb397c20165ae34d63ed2008525a3) yields a fixed-modulus power saving.

## 3. Partial-converse capacity for R=2d

For a physical balanced seed s=(h,2d,e,d), H_s(m)=(h−d)+dH(m)−e(m mod2). Restrict each parity b independently: outputs are affine copies of root counts on that parity. Every two-element T-orbit of the B_b subset gives only one distinct count; its fixed points cost O(sqrt X). Thus for root cutoff Y the parity image count is at most

    A_b(Y)−B_b(Y)/2+O(sqrt Y).

Here A_0(Y)=ln(4/3)Y+O(sqrt Y), A_1(Y)=ln(3/2)Y+O(sqrt Y) from S206. In particular the uniform upper coefficients after subtraction are
    C_0=ln(4/3)−ln(10/9)/2,
    C_1=ln(3/2)−ln(5/4)/2,
    C=C_0+C_1=ln2−ln(25/18)/2 = .5288951470...

rather than ln2 before the orbit correction. At each particular Y one can use the sharper phase-dependent L_b(Y/2^floor(log2 Y)). If p is fixed and coprime to d, and an output residue is prescribed, the preceding modulo-p law subtracts B_b(Y)/(2p) from the corresponding parameter count, giving upper coefficient C_b/p for that root-scaled cutoff. We make no claim that the remaining T-classes all have distinct counts.

## 4. An infinite physical Fermat-rung bank

The edge grammar starts t=(1,2,0,1); J(h,R,e,d)=(h−e+R,h+R,h−e,h), Z(h,R,e,d)=(h−e+R,2R−d,d,d). After a first J the state is (3,3,1,1). Repeating Z k−1 times (k>=1) keeps h=R=2^k+1, e=d=1. A final J yields

    J Z^(k−1) J : (h,R,e,d)=(2d−1,2d,d−1,d), d=2^k+1.

All are literal physical seeds, with exact tail readout dH(m)+(d−1)(1−b). Choose k=2^j, so d=F_j for every j>=0. This is an infinite bank, regardless of which F_j happen to be prime.

The rung F_0=3 gives outputs 0 or 2 modulo3, thus none at residue1. Every F_j for j>=1 is 2 modulo3, so when targeting 1 modulo3 the corresponding root residue is uniquely fixed for each parity. By section 3 for a fixed rung its distinct output count <=X is at most (C/(3F_j))X+o_j(X), because the root cutoffs differ from X/F_j by at most 1. The root itself contributes at most ln2·X/6+o(X) by the full converse S206 theorem.

To pass to the infinite bank, fix J first. For j>J use the trivial parameter count <=X/F_j+1 by H(m)>=m+1 and the nonnegative shift, with no outputs for F_j>X. The number of remaining rungs is O(log log X), and Σ1/F_j converges; hence after dividing by X, the tail limsup tends to zero as J→∞. Therefore the entire infinite bank represents at most

    X/3 [ln2/2 + C Σ_(j>=1) 1/F_j] + o(X)

distinct odd values in residue1 mod3. This coefficient is strictly <1/6. For a completely rational verification, ln2<.694 from its atanh series; ln(25/18)>14/43 from the first positive atanh term; Σ_(j>=1)1/F_j<.264 by summing the first four terms and bounding the double-exponential tail geometrically. Then the bracket is <.347+(.694−7/43)*.264<.5. Numerically the sum is .262729838784..., bracket .4855301270..., so the missing proportion within all integers is at least

    (1/3)(1/2−ln2/2−C Σ_(j>=1) 1/F_j) = .004823290998...

in that one odd class alone. The uncorrected capacity coefficient for the upper rungs is ln2 Σ1/F_j (rather than C Σ1/F_j), and would not exclude this bank by this same residue calculation. The positive result comes from the partial converse on each parity, not from Fermat primality or a conjectural collision distribution.

## Replay

Direct Q recursion up to 2^22 and the literal second-most-significant-bit test at n=12,16,20,21 and X=2^n·{1,5/4,7/4}. At n=21:
- phase1: B0=262143, B1=509175 (ratios .12499952,.24279356);
- phase5/4: B0=276192, B1=584949 (ratios .10535889,.22314034);
- phase7/4: B0=490061, B1=922327 (ratios .13353103,.25131416).

All counts integer exact; no primality test was needed for the infinite Fermat family. Replay:
```js
const max=2**22,Q=new Uint32Array(max+1);
for(let m=1;m<=max;m++){let j=m>>1;Q[m]=Q[j]+((m&1)?j+(j&1):0)}
for(let n of [12,16,20,21])for(let r of [1,1.25,1.75]){
 let X=2**n*r,B=[0,0];
 for(let m=2;m<=X;m++){if(1+2*m-Q[m]>X)continue;
   let b=m&1,k=31-Math.clz32(m),s=m>>(k-1)&1;if(b===1-s)B[b]++;
 }
 console.log(n,r,B,B.map(x=>x/X))
}
```

Three archival roots: S206 converse, weighted parity capacity, exact modular image; KPS S13 partial balanced involution; S82 Hammersley and S84 micro/macro symmetry. The Fermat sequence enters as an actual reachable-state family, not an assertion that all later Fermat numbers are composite. Hardy's S269 arithmetic dyadic switch lifts are an analogous marked modular controller; the present example shows a cofinite failure even though many individual rungs have rich congruence images. Next investigate non-Fermat rungs d=2^k+1 and whether other balance classes improve or remove this positive deficit.
