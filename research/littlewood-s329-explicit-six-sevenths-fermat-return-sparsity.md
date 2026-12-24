# S329: explicit X^(6/7) prime-target bound for the two-port Fermat return grammar

Source [FERMAT_RETURN_CUTOFF](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/FERMAT_RETURN_CUTOFF.md). Pass 238, actual index 5387. Dec 24, 2026.

The source proves O(X^s) for an unspecified s<1 using a rough multiplicative growth bound on reset-delimited blocks. Here the exact start-of-block state and a finite rational pressure certificate give the explicit exponent **6/7**. Prime targets and seven-times-prime targets are both included. This is an obstruction to that fixed finite-seed two-port grammar, not arbitrary tournaments.

Recall (H,h,L) with L≥H≥h. For j a power of two, H'=H+2^j L. Retain the root to get h'=h,L'=2^(j+1)L−h; reset to terminal gives h'=H,L'=H'. By the source's divisor obstruction, a word ending at a prime or seven-times-prime cannot have consecutive resets once its count exceeds one. Thus every internal complete reset block has length at least two (initial and final segments may be arbitrary no-interior-reset words).

At the start of each internal block, normalized L/H=1 and h/H ≤1/3, since the preceding reset increased H at least threefold. Within that block, pretended-retain updates compute its final H exactly even at the terminal reset. The minimum normalized growth for each literal length word is obtained at x=h/H=1/3, since dependence on x is affine with nonpositive slope. Hence compute growth g(w) with scaled starting coordinates (H,L,h)=(3,3,1), updating H+=2^j L then L=2^(j+1)L−1. The resulting growth is H_final/3.

## A uniform tail bound

With t_i=2^(j_i+1) ≥4, after k−1 retained updates,
L_(k−1)/H_start = prod_(i<k)t_i [1−x sum_(l=1)^(k−1) 1/prod_(i≤l)t_i]
≥(8/9) prod_(i<k)t_i,
since x≤1/3 and sum 4^(-l)≤1/3. Therefore g(w)≥(8/9) 2^j_k prod_(i<k)2^(j_i+1).

Put s=6/7, B=sum_(j=1,2,4,... )2^(-s j), A=2^(-s)B. The total pressure of length≥5 blocks is ≤(9/8)^s B A^4/(1-A). Every block of length≥2 that uses an exponent ≥32 contributes total pressure at most
(9/8)^s [δB A/(1-A)+ B δA/(1-A)^2],
where δB=sum_(j≥32,power of two)2^(-s j) and δA=2^(-s)δB. Union-bound the position of the large exponent; the last position uses δB and any prior position δA.

Using upper rounded millionths for j=1,2,4,8,16 gives 552045,304754,92875,8626,75, sum 958375. Each bound is exact by comparing its seventh power after multiplying by 2^(6j) to 10^42. The remaining B tail is less than 10^-7 by enlarging to all integers j≥32 and using ratio <3/5. Thus B<959/1000, A<53/100, δA,δB<10^-7, and (9/8)^s<9/8. The length≥5 pressure bound is <0.182. The omitted-exponent pressure is <10^-6; overcounting blocks in both tails is harmless.

## Exact small-block pressure

Enumerate 5^k words in j∈{1,2,4,8,16}, k=2,3,4. To upper round g(w)^(-6/7) to millionths, find smallest q≥0 with q^7 H_final^6 ≥ 10^42 * 3^6. This uses integer arithmetic only. The respective rounded sums are 438566,239725,128283 millionths across 25,125,625 words. Their total is 0.806574. Hence the entire internal-block pressure is <0.806574+0.182+0.000001<1.

```python
from fractions import Fraction as F
U=10**6
def ceiling(num,den):
 lo,hi=0,U
 while lo<hi:
  m=(lo+hi)//2
  if m**7*den>=U**7*num: hi=m
  else: lo=m+1
 return lo
J=[1,2,4,8,16]
b=[ceiling(1,2**(6*j)) for j in J]
assert b==[552045,304754,92875,8626,75]
assert sum(b)==958375
B=F(959,1000); A=F(53,100); eps=F(1,10**7)
assert F(sum(b),U)+eps<B and F(b[0],U)*B<A
assert F(1,2**27)*F(5,2)<eps # tail of all integer lengths j>=32
S=[0]*5
def dfs(H,L,k):
 if k>=2: S[k]+=ceiling(3**6,H**6)
 if k==4: return
 for j in J:
  p=2**j; dfs(H+p*L,2*p*L-1,k+1)
dfs(3,3,0)
assert S[2:]==[438566,239725,128283]
tail=F(9,8)*B*A**4/(1-A)
omitted=F(9,8)*(eps*A/(1-A)+B*eps/(1-A)**2)
assert tail<F(182,1000) and omitted<F(1,10**6)
assert F(sum(S),U)+tail+omitted<1
```

## Counting all words

For initial and final segments one does not need reset normalization: every single move increases H by ≥2^j, so their total s-weight is bounded by the unrestricted geometric 1/(1-B), with B<1. Entire word weight is bounded by the product of two such boundary factors and the geometric series of internal blocks of pressure strictly less than one. A word with final count≤X has product of its lower growth factors ≤X/H_seed, hence contributes weight ≥(H_seed/X)^s. Summation over the finite seed bank proves O(X^(6/7)) admissible words and therefore at most that many distinct prime or 7p values. Chebyshev's lower bound excludes almost all of both prime families from this grammar.

Three archive bridges: S329 two-port reset obstruction, S328 same-root ordering (the literal word matters), S322 smooth-register entropy (physical resource compression can bound support even with complete local residue images). S323 target descent distinguishes a valid path of smaller states from universal entry. The result measures one explicit restricted language, and does not prove a universal lower bound on all possible proof strategies or prime density in the ambient spectrum.
