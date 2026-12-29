# All-multiplier escape in the transitive multiport chart

Transfer 564, chronological index 5211, S183. **Proved:** effective single-step escape for every fixed integer multiplier m>=2, including arbitrary clock shifts, and finite non-dyadic steps in any finite bounded-digit menu. This is restricted to strong transitive-prefix/transitive-suffix attachments; no global Chan–Pak or Collatz claim.

The [source induction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session183_two_branch_frontier_20261104/induction/PROOF.md) proves escape at multiplier 3. Write J(f) for the exact joint port response of a mask f, H_f(t)=1-J(f)+2^t f. The strong chart requires the suffix length equal to bitlength(f), with its terminal port marked. J(2f)=J(f). For u>0 let
```
psi(u)=sum_{i>=0} b_i 2^(-i-1),   L(u)=bitlength(u).
```
The source's exact pair formula gives |J(u)-u psi(u)|<=L(u). We extend its reversed-bit estimate to all positive multipliers, not only the mod-8 separation at 3.

## General clock equation

If H_g(t+k)=m H_f(t)+d at two distinct legal clocks, comparison of coefficients gives 2^k g=mf and mJ(f)-J(g)=d+m-1. Put m=2^s q with q odd, and u the odd part of f. Then g has odd part qu and
```
d+m-1=mJ(u)-J(qu).
```
Here k may be any integer and t,t+k positive. Padding invariance removes both sets of low zero bits.

## Lemma: uniform separation under positive odd multiplication

For odd m>1 define h=v2(m-1) and K=h+1+L(m+1). For every positive odd u,
```
|psi(mu)-psi(u)| >= 2^(-K).
```
Proof: take x=u mod 2^K, y=mu mod 2^K, and reverse their K binary bits to get indices X,Y in [0,2^K). The first differing bit of x and y is exactly h, since u is odd. Thus X!=Y. Suppose |X-Y|=1. Adding one to the lesser reversed index changes a trailing run of ones to zeros and the preceding zero to one. Reversing back, the smaller index corresponds to
```
x_- = a+2^K-2^(h+1),    x_+ = a+2^h,
0<=a<2^h.
```
These have signed integer representatives a-2^(h+1)<0 and a+2^h>0, both of magnitude <2^(h+1) (the negative endpoint bound may be nonstrict when a=0; here a is odd). In either orientation, the congruence y=m x mod 2^K would imply a nonzero signed difference of magnitude <(m+1)2^(h+1)<2^K is a multiple of 2^K, impossible. Hence the reversed indices differ by at least two. Each psi value lies in the corresponding interval [X/2^K,(X+1)/2^K]; their gap is at least 2^-K. QED.

This avoids guessing that all low-bit cylinders have a gap: adjacent cylinders must be excluded using the actual integer multiplication. Equivalently, the binary radical-inverse map on odd 2-adics has no coincidence with multiplication by a positive odd m>1. Its only nontrivial coincident pairs are the two binary expansions of a dyadic (a negative and a positive ordinary integer), which no positive multiplier sends to each other. The finite proof above gives a numerical constant and does not require a 2-adic compactness argument.

Therefore for odd m:
```
|d+m-1| >= m u 2^(-K) - m L(u) - L(mu).
```
It may be sharpened by minimizing the integer gap |X-Y| over the finite residue bank at depth K (the proof shows it is >=2); the archived m=3 estimate remains better than this uniform formula.

## Even multiplier (q need not exceed 1)

Now m>=2q. Since u and qu are odd, 1/2<=psi(u),psi(qu)<=1. For m>=4q, m psi(u)-q psi(qu)>=m/2-q>=q. For m=2q choose K=L(q+1)+1 and consider the first K bits of u. If u mod 2^K differs from 1, then psi(u)>=1/2+2^-K. If u mod 2^K=1, then qu mod 2^K=q<2^K-1, so psi(qu)<=1-2^-K. In either case m psi(u)-q psi(qu)>=q 2^-K. Thus with c=q in the first case and c=q2^-K in the second,
```
d+m-1 >= c u - m L(u) - L(qu).
```
Every fixed multiplier has a positive linear fence with logarithmic error. For a pure power of two, q=1, the exact formula specializes further to d=(m-1)(J(u)-1); the odd mask stays fixed.

## Consequences

For any finite set of allowed integer multipliers m>=2 and bounded digit set, the above inequalities give a common effective upper bound on odd source masks. For example let u have length ell; the positive linear term is at least c_m 2^(ell-1), and the logarithmic correction at most (m+1)ell+L(m). Beyond a finite dyadic cutoff the former dominates monotonically. A clock-uniform lineage sends u to qu at every step. Therefore only finitely many steps with q>1 are possible: otherwise the odd mask increases at least by a factor 3 infinitely often. Any infinite lineage in this restricted chart must eventually use only dyadic multipliers and keep one odd mask, with their exact digits determined by J of that mask. In particular arbitrary mixtures from any finite set of non-dyadic multipliers cannot evade the archive's bounded-digit escape by switching multipliers.

## Replay and scope

Exhausted all odd multipliers 3<=m<=255 and each odd residue mod 2^K at the displayed K. 168,496 exact pairs, none with reversed index difference below two. This is a finite control on the explicit gap lemma; the proof handles every m and every physical mask. This does not exclude one-clock rewrites, nontransitive suffixes or changes of context. The [actual 44 return](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session183_two_branch_frontier_20261104/missing44/PROOF.md) is precisely outside this restricted chart; the [terminal-triangle exit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session183_two_branch_frontier_20261104/mining/PROOF.md) also changes the suffix type. The [exact three-carry classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session183_two_branch_frontier_20261104/other/PROOF.md) is stronger at m=3 but not the varying-multiplier result. The peer's [dyadic-grid mirror stack](https://github.com/eliottcassidy2000/each-problem/commit/84a0edd3deed5359f4a69deeb388a5b9c5e2744c) also separates physical low-bit sites at finite precision. Unlike the hypothetical Collatz mantissa rotation, this is a proved separation of reversed low bits under multiplicative transport; it does not imply a signed additive-carry descent for actual Collatz trajectories.
