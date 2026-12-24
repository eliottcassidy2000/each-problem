# Nov10 Opus S91: explicit odd-modulus mixing and a growing-modulus F1 theorem

Archive pass 137/5413, index 5286. [THM-5128](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md) proves fixed-modulus by-value equidistribution with nonexplicit constants from the spectral radius; its odd prime-power extension is already credited to [THM-5134/S92](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md) addendum. The uniform-in-modulus problem HYP-9660(B) remains open. Here a simple exact singular value bound supplies an explicit, weaker m-dependent gap and a nontrivial growing-modulus range. No uniform constant spectral gap is claimed.

Use the source notation q(2h)=q(h), q(2h+1)=q(h)+ceil(h/2), y=2h+1, x=y-2q. For odd m the digit matrix T_k on (eta,beta)∈Z/m ×{0,1} has entries 1 at successor (2eta,0) and e(k(eta+beta)/(2m)) at (2eta+1,1), where division by2 is interpreted modulo m. More precisely write a=k*2^-1 mod m, zeta=e(1/m); phase is zeta^(a(eta+beta)). Let P_k=T_k/2.

## 1. Exact singular values, no unknown Gelfand constant

Fix nonzero k mod m. Rows indexed by (eta,0),(eta,1) share their two successor columns; any different eta has disjoint columns because 2 is invertible modulo m and the successor parity marks the column. Their row Gram is

    (1/4) [[2,1+zeta^(-a)],[1+zeta^a,2]].

Every block has eigenvalues (1±|cos(pi*a/m)|)/2, independent of eta. Hence if t=distance(a/m,Z) in (0,1/2],

    ||P_k||_2 = cos(pi*t/2) <= exp(-pi² t²/8)
             <= exp(-pi²/(8m²)).

The cosine bound follows by differentiating log cos x and using tan x>=x. Thus the normalized spectral radius has an explicit gap of order at least m^-2, and every operator power has the same norm bound raised to its power. The source's exact dyadic unitarity is the corresponding orthogonal-row case at phase -1; here the two rows are not orthogonal at an odd modulus.

For a binary cell with r free digits and arbitrary fixed top and bottom digits, the initial row is a unimodular coordinate vector and the final column of any terminal character has l2 norm sqrt(2m), since each fixed-digit matrix has one unimodular entry per row. Therefore any character involving q with k nonzero has normalized magnitude <=sqrt(2m) exp(-pi² r/(8m²)). For k=0, nontrivial h-character is a geometric sum with ratio zeta^(l2^j)≠1 where j is the bottom length; its normalized magnitude <=m/2^r. Fourier inversion and Parseval/Cauchy–Schwarz now give, for the joint (h,q) residue distribution in the cell,

    TV(U_m²) <= (m/2) max(sqrt(2m) exp(-pi² r/(8m²)), m/2^r).

The affine (h,q)->(x,y) map is bijective mod odd m, so the same bound holds for actual one-apex states. In particular the constants depend at most polynomially on m.

## 2. Uniform regions and weight bounds

As in S91 B3/B4, on an n-digit binary block, cutting by an interval and by ax+by<=X, b>=a>0, cuts at most C2^j cells with j top and j bottom digits prescribed; each has 2^(n-2j) points. This is the source's elementary two-end digit rectangle bound, whose constant is absolute in a,b,X. Take j=floor(n/(4m²)); if j=0 the following bound is trivial after enlarging C. Boundary costs O(2^(n-j)), uncut cells use r=n-2j>=n/2. The error in any residue-set count compared with its uniform fraction of the entire region is bounded by

    C m² 2^n exp(-n/(8m²)) = C m² 2^(n(1-delta)), delta=1/(8m² ln2).

This holds simultaneously as a total-variation bound on the unnormalized counting measures, because the estimate applies with identical constant to every residue subset. The same freezing-in-cells proof applies to a weight with sup norm W and oscillation O(W2^-j) per cell (S91 B4(iii)), multiplied by W. The trivial bound W2^n is always available.

## 3. Growing-modulus by-value F1 sheets

F1 counts ordered triples h1,h2,s with N=x1 x2+2^s y1 y2-[s=0]<=X. Consider either sheet (s=0 or s>=1). Let mu_m be the law of u dot v mod m for independent uniform u,v∈(Z/m)^2, shifted by -1 on the head sheet s=0 and unshifted on tail sheet. Coefficient 2^s is a unit and does not change that uniform law. It is the class-density product from S91/S92, not a multiplicity distribution of distinct N.

**Theorem (uniform, in TV).** For odd m>=3 and X sufficiently large, the residue law of the F1 ordered triples by height on either sheet differs from mu_m by at most

    C [m² log(m+1)/log X + m⁴ X^(-1/(16m² ln 2))/log X + X^(-1/4)/log X],

with one absolute constant and bound truncated at 1 if necessary. In particular uniformly for odd m <= (log X)^(1/2-epsilon) for any fixed epsilon>0, the error is O_epsilon((log X)^(-2epsilon) loglog X), tending to zero. This is a genuine growing-modulus theorem from an explicit polynomial mixing gap; not the stronger uniform gap conjecture.

Proof: order the two words with h1<h2; diagonal pairs contribute O(sqrt X) after summing s. At a fixed s put Y=(X+[s=0])/2^s. The larger word lies below O(Y/y1), and y1<=sqrt Y. The region bound of section2 summed over its digit lengths gives total-variation error O(m²(Y/y1)^(1-delta)) in replacing its residue law by uniform. Sum over smaller state h1: integral comparison of y1^(-1+delta) costs <=C (sqrtY)^delta/delta, so the error is O(m⁴Y^(1-delta/2)). The s sum on the tail is geometric because 1-delta/2>1/2.

It remains to uniformize the smaller state's own distribution weighted by its number G of eligible larger words. Use the exact inherited S91 D1 region approximation G=X' w_s(h1)-Xi_X+O((Y/y1)^(1/2)+1), X'=X+[s=0], where

    w_s=(1/x1) ln((x1+2^s y1)/(x1/2+2^s y1)),
    0<=Xi_X<=max(h1,1).

The approximation is independent of m; summed over h1<=O(sqrtY), its error is O(Y^(3/4)) and Xi_X totals O(Y). On the n-digit block w_s is O(2^(-s-n)) and varies by O(2^(-s-n)2^-j) per top/bottom cell (the source D2 weight lemma, following from x/y's binary radical inverse approximation). By section2 the weighted discrepancy for every residue subset, restricted to the appropriate smaller-word interval, is O(2^-s min(1,Cm² exp(-n/(8m²)))). The sum over n>=0 is O(2^-s m² log(m+1)): split where n is about 16m² log(m+1), then sum the geometric tail. Multiplication by X' and summation over s gives O(X m² log(m+1)) discrepancy. Consequently the joint law of the two states under this ordered restriction is, in total variation for each fixed s, within the sum of the two error bounds (unnormalized) of independent uniform residue vectors. Pushing through the bilinear readout cannot increase total variation. The diagonal and swapping h1,h2 cost only the already bounded O(sqrtX) term; the readout is symmetric.

Finally each sheet has total order X ln X with positive leading constant by S91 D1 (for tail use the s=1 subfamily as a lower bound). Divide and absorb the geometric errors. At m <= log^(1/2-eps) X, m² log(m+1)/log X=O(log^(-2eps)X loglog X), while the second term is exponentially small in log^(2eps) X, proving the assertion.

For completeness the limiting product measure mu_m has local p^k density relative to uniform on Z/p^k at v=min(v_p(c-c_s),k),

    (1-p^-2) sum_{i=0}^{min(v,k-1)} p^-i + [v=k] p^-k.

This comes from the smaller uniform vector having gcd valuation i with probability (1-p^-2)p^-2i, or identically zero with probability p^-2k. The linear form is then uniform on multiples of p^i. CRT gives the product. The fixed-modulus result is known from S92; the new statement is explicit uniformity up to a growing cutoff, with no nonexplicit matrix norms.

## Exact controls

The row support separation and relative phase congruences were checked at 226 nonzero characters across eight odd moduli, 15,286 row pairs. Literal word counts on six full boxes of length18 provide finite empirical TV comparisons (the simple spectral bound is deliberately conservative, and values >1 are vacuous). The proof of the exact Gram identity, not the empirical values, certifies mixing.

{
  "tests": 226,
  "overlap": 15286,
  "rows": [
    {
      "m": 3,
      "n": 18,
      "tv": 0.0384580824110243,
      "bound": 0.27587875332184614
    },
    {
      "m": 5,
      "n": 18,
      "tv": 0.003983917236328124,
      "bound": 3.203714954645633
    },
    {
      "m": 7,
      "n": 18,
      "tv": 0.19878223964146208,
      "bound": 8.29157706723369
    },
    {
      "m": 9,
      "n": 18,
      "tv": 0.05476431199062018,
      "bound": 14.493558499910554
    },
    {
      "m": 15,
      "n": 18,
      "tv": 0.129147457546658,
      "bound": 37.21175667066914
    },
    {
      "m": 31,
      "n": 18,
      "tv": 0.08637982228544072,
      "bound": 119.258034963055
    }
  ]
}

## Dictionary and limits

S91 two-sided top/bottom cells, S237 minimal tail memory, S236 four-letter pressure, S228 synchronized CRT: transfer singular values give explicit arithmetic readout cost, separate from real height. Hadamard's mixed-modulus physical compiler likewise retains both rails; here we bound an actual sampling law rather than construct a prescribed total. The modulus range is far smaller than a power of X, and neither local equidistribution nor a fixed-bank mean implies exact integer occupancy. A uniform spectral gap or much stronger modulus range, multiple root changes and Chan–Pak remain open.
