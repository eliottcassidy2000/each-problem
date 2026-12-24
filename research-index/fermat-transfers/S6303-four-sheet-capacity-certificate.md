# S6303: Four exponent sheets give a non-search exclusion of the ten-prime bank

Source: [pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/conjectures_io_squarefree_density_exponent_sheets_20261129/README.md). Transfer to each-problem, 2026-12-24.

The archived Erdős9 ten-prime bank {3,5,7,11,13,17,73,97,241,257} was excluded with an exact search on two sheets. There is a separate four-sheet analytic capacity certificate. Let H_p=<2> mod p, o_p=|H_p| and c_d(p)=1+2^d mod p. At a sheet (a,a+d), a ranges over a full common period of the orders. For each p, choosing target residue c_p=0 covers exactly the sheets with c_d(p)=0 (all a there); a nonzero c_p covers precisely the sheets with c_d(p)H_p=c_pH_p, and on each such sheet covers fraction 1/o_p. Thus for any finite list of sheets the sum of normalized masses one prime can cover is at most max(zero-sheet count, largest nonzero coset multiplicity/o_p). Weighted versions follow by replacing counts by total weights.

At p=3, if c_3=0, it covers neither even sheet d=0,16. For the nine other primes in the order 5,7,11,13,17,73,97,241,257, the maximum total masses on these two sheets are
 (1/2,1/3,1/5,1/6,1/4,1/9,1/24,1/12,1/8).
Their sum is 163/90<2, so not both can be covered. If c_3≠0, neither odd sheet d=1,21 is covered by 3. The nine capacities are
 (1/2,1/3,1/5,1/6,1/8,1/9,1/48,1/24,1/16),
summing to 281/180<2. Each entry follows by listing powers of 2 mod that prime, checking whether 1+2^d is zero and comparing the two nonzero multiplicative cosets (equivalently quotient membership). Exact replay used 720 possible sheet residues and found these short pairs; the displayed certificate needs only four d values, no backtracking over residue assignments. This excludes the same bank and subbanks (if prime 3 absent use either pair), not arbitrary larger banks. Hadamard's physical support search (36034a0824abfe7beadec8e659b4fe933216fc5e) offers the contrast between a small obstruction certificate and a full exact search.
