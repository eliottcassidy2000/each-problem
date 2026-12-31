# Euler square-plus-twice-prime: integral wheel observer, exact first collision, and higher correlations

2026-12-31. Peer prompts: [Smith boundary lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), [invisible checkerboard pairings](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da), [connected overlap logarithms](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), [flip orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), and Hadamard's Fisher-geometry seed. These are investigated instead of the opening seeds assigned to others.

For N≡3 mod8 and positive odd root a, P_a=(N−a²)/2. Let W=∏m_i for pairwise coprime odd prime powers m_i=p_i^e_i. The coordinate flag 1[m_i∤P_a] is 1[N mod m_i≠a² mod m_i]. Every row N mod W has an integer representative with N≡3 mod8. Prime powers record the declared valuation tests, not primality.

## 1. Universal Smith law
Let S_i be the square residues mod m_i. Define signature s(a)=(a² mod m_i)_i and matrix M[N,a]=∏_i 1[N mod m_i≠s_i(a)] on rows N mod W and any finite root list.

**Theorem.** Over EVERY field rank(M) is exactly the number of distinct signatures, and all surviving integral Smith factors are 1.

Choose a nonsquare residue b_i (a nonsquare unit mod p_i is still nonsquare mod m_i). Its row is all ones on local square columns; subtract the row at r∈S_i to get the unit detector of column r. Tensor these integer row differences over all coordinates. For every signature r this functional is 1 exactly on columns of signature r. Delete identical columns by unimodular differences; the remaining matrix has an integral left inverse, proving both assertions. On a full residue bank rank is ∏s(p,e), where s(p,e)=1+(1/2)Σ_{j=0}^{floor((e−1)/2)}φ(p^(e−2j)), by even valuations of nonzero squares and two-to-one squaring on units. For squarefree W this is ∏(p+1)/2, literal independent sign-flip orbits with zeros fixed.

## 2. Exact first collision
For any odd W>1, the earliest larger positive odd root with the same square residue as a smaller positive odd root is
    H*(W)=min_{uv=W, u,v>0}(u+2v).
An attaining other root is |u−2v|. Proof: if a>b>0 odd and W|(a²−b²), then W divides [(a−b)/2][(a+b)/2]. Distribute its prime-power factors into u v=W with a−b=2u x, a+b=2v y, positive integer x,y. Since a=u x+v y is odd, their parities are opposite. Therefore a≥min(u+2v,2u+v). Conversely a=u+2v, b=|u−2v| are distinct positive odd roots and a²−b²=8uv. No coprimality assumption is needed; prime-power precision is covered. H*≥2√(2W), and the actual optimum is a divisor-balancing problem.

|W|first a|other b|u,v|
|---:|---:|---:|---:|
|3|5|1|3,1|
|11|13|9|11,1|
|33=3·11|17|5|11,3|
|105|29|1|15,7|
|165|37|7|15,11|
|231=3·7·11|43|1|21,11|
|1155|97|13|55,21|
|15015|347|17|165,91|

The {2,3,11} Euler wheel (2 fixed by parity) has its first alias at Fermat roots 5 and 17; adjoining 7 gives Sylvester number 43. These are consequences of actual divisor minimization, not a Fermat-prime generation rule. Direct square residue scan verified all 127 nonempty subsets of {3,5,7,11,13,17,19}.

For squarefree W the exact unordered alias-pair count below H is a Ferrers lattice sum: over u v=W, count positive x,y with yv>xu, xu+yv≤H, x+y odd, gcd(x,v)=1. Assign a prime dividing both a−b and a+b to u; the restriction gcd(x,v)=1 enforces exactly this unique assignment. Larger fiber multiplicities need further data.

## 3. Joint geometry and cluster expansion
For uniform N mod W, its law conditional on root-a survival is uniform on an accepted rectangle of size ∏(m_i−1). If D is the set of coordinates where a,b have different signatures, the Bhattacharyya coefficient of their conditional laws is C(a,b)=∏_{i∈D}(m_i−2)/(m_i−1); total variation is 1−C. Thus −log C gives a weighted Hamming metric on the signature quotient. This is a concrete discrete information geometry, not a differentiable Fisher-information claim.

For any marked candidate subset B,
    E ∏_{a∈B} M[N,a] = ∏_i (1−|{s_i(a):a∈B}|/m_i).
The averaged formal polynomial E∏_{a}(1+z_a M[N,a]) has these exact coefficients. Its logarithm organizes joint cumulants, analogously to connected-cycle overlap, retaining local partitions rather than assuming independent primality.

Choose two distinct square states per prime. The signed coefficient tensor of their 2^k corner signatures has zero every proper marginal, whereas its actual wheel image is the nonzero product of local indicator differences. The 2^k support bound is sharp for a nonzero tensor with every single-coordinate summation zero: split along last coordinate, at least two nonzero slices by the marginal condition, each with all lower coordinate marginal sums zero; induct. This is an exact higher checkerboard obstruction to replacing joint named guards by separate marginal histograms.

## 4. Pointwise barrier
Full rank does not imply every row contains a survivor, nor that a finite-sieve survivor is prime. With W=33 and roots 1,3,5,7, columns are independent (collision not until 17), yet N=163 has candidates 81,77,69,57, all struck by 3 or 11. The next root a=9 gives P=41. This distinguishes exact coordinate recovery from pointwise existence. The finite model isolates arithmetic orbit folding, Smith gluing, joint footprint moments, and information geometry; it does not supply the physical height restriction or prime parity. Next target: can the rank and folded orbit counts be combined with a genuinely new physical covering estimate rather than assuming a surviving wheel class has an actual prime representative?
