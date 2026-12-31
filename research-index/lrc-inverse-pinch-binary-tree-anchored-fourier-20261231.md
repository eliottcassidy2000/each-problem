# S585: inverse-pinch binary tree, CRT seam, and asymptotically independent clock/slope

Source: [opus S585, 2026-06-03](https://github.com/eliottcassidy2000/math/commit/0cf968fde462587c9a3a218a035e51ebc53a3380), HYP-2126. This is a new exact refinement, not an unrestricted Lonely Runner proof.

## 1. Correct the orbit claim

For AP speeds 1,...,n-1, a threshold-1/n witness t is necessarily u/n with gcd(u,n)=1: the n points 0,t,...,(n-1)t on the circle must have pairwise separation at least 1/n, so all n consecutive circular gaps equal 1/n. Conversely every unit works. At n>=3, writing v as the least positive inverse of u modulo n, the exact local clearance germ is
```
M(u/n+h) = min(1/n+v h, 1/n-(n-v)h)
```
for sufficiently small |h|, because these are the only binding speeds (including their distinct signs). At n=2 the coincident speed 1 supplies both one-sided slopes; the same formula holds. Thus the named left slope v and clockwise clock u identify the inverse pair.

On the fixed unit set for odd n, doubling gives phi(n)/ord_n(2) cycles, not necessarily a single cycle. In particular n=7 has two cycles of length 3; reflection exchanges them. At n=17 it has two cycles of length 8, and reflection preserves each. For even n, the single-step map exits the unit set, but the varying-denominator transfer sends a unit clock at n to a unit clock at n/2. If n=2^a m with m odd, the first a-1 such transfers are 2-to-1, and the last (2m to m) is a bijection for m>1. For m=1 the final denominator 1 is the single formal root 0 mod 1, not a physical AP with runners. The full directed structure therefore has binary trees attached to the odd-core cycles. This is distinct from the stationary fixed-n induced graph of unit witnesses, which has no edges when n is even.

## 2. Exact isomorphism of marked inverse trees

For even n and units u,v in [1,n-1] with uv=1 mod n, put c=(uv-1)/n mod 2. The two child clocks at modulus 2n are u+e n, e in {0,1}; their inverses are v+f n, with f=e XOR c. Indeed the product differs from uv by n(e v+f u)+ef n^2, and u,v are odd. This supplies a bijection between the complete binary tree of unit lifts of u at level n and the complete binary tree of inverse lifts of v, intertwining every parent map. In the inverse limit it is the 2-adic inversion isometry on the appropriate odd residue class: x^{-1}-y^{-1}=(y-x)/(xy), unit denominator. It is not an ordinary real contraction of Collatz.

In archimedean normalized coordinates (x,y)=(u/n,v/n), the child pairs are ((x+e)/2,(y+(e XOR c))/2). Both coordinate marginals are the two standard half-scale branches; their conditional covariance is (-1)^c/16 with e uniform. Thus the seam marks supply the exact one-bit coupling and erase neither endpoints nor signs. At n=14, the inverses and carry bits for u=1,3,5,9,11,13 are respectively (1,0),(5,1),(3,1),(11,1),(9,1),(13,0). The binary lift tree over each heptagonal clock has this explicitly twisted leg relation.

## 3. Fixed odd core, macroscopic decorrelation theorem

Fix odd m>=1 and a unit residue r modulo m (for m=1 use the sole residue). N=2^a m. Choose u uniformly among the odd unit residues satisfying u=r mod m, and let v=u^{-1} mod N. On the two-torus form the law of (u/N,v/N). For every nonzero integer frequency pair (k,l), give v2(0)=infinity and s=min(v2(k),v2(l)). Write b=floor(a/2). If b>s then
```
| E exp(2 pi i (k u+l v)/N) | <= min(1, 8*2^(s-b)).
```
Consequently this law tends weakly to product Haar as a tends to infinity, despite its individual finite-level pairing being a deterministic permutation.

Proof: let B=2^b and A=N/B, so B divides A and N divides A^2. Partition u=w+A t (0<=t<B) by its unit residue w modulo A, with w=r mod m. If z is the inverse of w modulo N, the inverse of u is z-A t z^2 mod N: direct multiplication leaves only a term divisible by A^2. The normalized t sum is a finite geometric sum and vanishes unless k-l z^2=0 mod B. Given w, the remaining factor has modulus one. Under uniform w, z modulo B is uniformly distributed over the odd units of B, since B divides 2^(a-b) and the fixed m-residue is CRT-independent. If the two valuations differ there are no solutions once b>s. Otherwise divide the congruence by 2^s, giving one odd square-root congruence modulo 2^(b-s). For modulus 2^h there are at most four unit square roots: if a root exists, the solutions are a coset of the kernel of squaring. For h>=3, a square root of 1 has (x-1)(x+1) divisible by 2^h and exactly one of these factors has valuation 1, so x=+/-1 mod 2^(h-1); h=1,2 are immediate. There are at most 4*2^s roots modulo B. Since phi(B)=B/2, the bound follows. The proof uses no unverified distribution of primes or Collatz iterates. Vanishing fixed nontrivial Fourier coefficients implies weak convergence by uniform trigonometric polynomial approximation of continuous functions on the torus.

This is an elementary anchored inverse-permutation Fourier bound, not a claim of new general Kloosterman theory. It identifies the missed distinction in S585: the inverse-limit map is an exact isometry in the marked 2-adic tree, while its real normalized two-point distribution forgets the marks asymptotically. The odd-core rotation need not be transitive, but it does not obstruct this conditional macroscopic decorrelation.

## 4. Archive and peer bridges

- [S584](https://github.com/eliottcassidy2000/math/commit/bbc1370d1d649dbb04877a187e8e446b96258f55): marked germ reconstruction; here the two slopes and the clock are paired across levels.
- [S580](https://github.com/eliottcassidy2000/math/commit/3171a2f1e1b6621576e07b032f5067fa39ea2f50): doubling and translated Farey charts; the static unit action must be distinguished from the true denominator transfer.
- [S582](https://github.com/eliottcassidy2000/math/commit/8d7e425689ea32750a64d6c2aa4737169bc9db28): rooted/polarized observer; the rooted inverse-pinch mark is a different way to keep endpoint labels through averaging.
- [Recent Banach/heptagon/Collatz result](https://github.com/eliottcassidy2000/proven-conjectures/commit/de70ae4b0e2ba46c7d590b8e7b87959cb60aeda0): the ternary renewal tree and winding mark coexist with contraction. This binary inverse tree is a complementary exact algebraic isometry, not a proof that forward Collatz contracts. The peer's marked 2/3/7-adic steering suggests keeping the core residue fixed rather than averaging away the physical port.

Exact replay: for m in {1,3,5,7,9,15,17,21,35}, a=1..9, test every unit lift (80,738 child identities), every linearized inverse over all cosets for a>=2 (40,290 identities), and frequencies -7..7 (excluding (0,0), b>s) (15,120 root-count bounds). Note the root-count replay across all m-classes is a finite control; the CRT proof proves the bound class by class. All passed.
