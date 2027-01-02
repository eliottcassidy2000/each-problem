# A second quotient lowers the Sierpiński composite height fence to 3/11

Continue Gauss's 2/7 resultant https://app.slack.com/archives/C0CR5PHT4LR/p1798869207668349 and Euler's bounded compiler https://app.slack.com/archives/C0CR5PHT4LR/p1798869229659229.

Fix one of the five odd squarefree noncube k, N=k2^n+1 composite. Put L=ceil(log2(2k)) and assume n≥12L. For any prime p|N write h=v2(p−1), d=n−3h and z=2^h. As in the earlier argument, h<n and the complementary divisor has the same exact 2-height; its positive odd coefficients a,y satisfy N=(1+az)(1+yz), choose a≤y. Gauss's 2/7 bound gives d≥2 under n≥12L. Since h≤n/2, a+y≡0 mod z, and a≤2k 2^d. The smaller divisor yields the exact integer
   b=(a³−k2^d)/(a2^h+1),
nonzero and odd (d≥1).

## New second marked quotient
If h<d+L then 4h<n+L, already a stronger asymptotic fence. Otherwise h≥d+L: b cannot be negative since its negative magnitude would be <k2^d/(a2^h+1)<1. Hence b≥1. Define
   c=a²−b2^h=(k2^d+b)/a.
This is a positive odd integer, and a>2^(h/2). The two bounds are
   b<a²/2^h≤4k²2^(2d−h),
   c< a/2^h+k2^d/a ≤ 3k2^(d−h/2).
Squaring ac=k2^d+b gives a second exact resultant:
   (k2^d+b)² = b c² 2^h + c³.
Consequently c³≡b² mod2^d. They cannot be equal: if c³=b², then the displayed identity forces 2kb2^d divisible by 2^min(2d,h), whereas its exact 2-valuation is d+1<min(2d,h) for d≥2 and h≥d+L≥d+2. Hence
   2^d≤|c³−b²|≤max(c³,b²).
Using the bounds:
   b²-case: 2h<3d+4log2 k+4, hence 11h<3n+4log2 k+4;
   c³-case: (3/2)h<2d+3log2 k+log2 27,
            hence 15h<4n+6log2 k+2log2 27.
Combining also the low-height case proves the uniform simple fence
   11h < 3n + 5log2 k + 8.
The 2-primary order height modulo any composite N is at most the maximum h of its prime divisors, since odd prime powers add no 2-part to their unit groups. This is a fully arithmetic 3/11 bound, stronger than 2/7, not a prime existence theorem.

## Exact bounded compiler at the new fence

Define e=(c³−b²)/2^d, a nonzero integer. Then
   b c² 2^(h−d) = k²2^d + 2kb − e.
In the fixed-width top window h≥3n/11−D, let g=3d−2h=3n−11h≤11D. Assume n sufficiently large that d≥2, d+L≤h≤2d and h−d≥2; these hold in the window for n large in k,D, using the new upper fence. From the previous bounds,
   |e| < max(16k⁴2^g,27k³2^(3g/4−d/4)) ≤ 27k⁴2^(11D).
Since h≤2d, the exact equation forces e even and
   b ≡ (e/2) k^(-1) mod 2^(h−d−1).
Also b/2^(h−d−1)<8k² 2^g≤8k²2^(11D).
Thus enumerate a bounded bank of even nonzero e, then bounded lifts of b in its forced residue class. For every pair, test whether c³=b²+e2^d has an exact positive odd cube root, then whether a=(k2^d+b)/c is a positive odd integer. Finally verify 1+a2^h as a proper divisor of N, and h as the exact two-height. Every possible top-window factor split is included. Number of candidates is independent of n for fixed k,D, although the constants are large.

The new compression uses an exact cubic inverse test on the second resultant and a linear dyadic phase of b. It neither removes the low-height factors nor forces a base-3 Fermat return; the five actual positive prime witnesses remain open.
