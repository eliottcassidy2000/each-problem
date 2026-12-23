# S143: cyclic adjacency has an integral 3+1 Smith decomposition

Rotation 53/5413. Source [S143 final arithmetic correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session143_magic_square_cyclic_bridges_20261103/README.md) distinguishes ordinary polynomial recovery, index11 at order5, from full labeled adjacency recovery. Here the exact finite abelian cokernel extends to every prime length q>3. In particular the old index11 is the first, entirely unramified case of a uniform rule. This is not a global shtuka or magic-square-of-squares result.

## 1. Full group ring and cyclotomic suborder

Let q>3 be prime, R=Z[X]/(X^q−1), R*=Z[X]/Φ_q(X)=Z[ζ_q], P=X in either ring, A=P+P². Write finite additive groups

    G=R/Z[A],  K=R*/Z[ζ_q+ζ_q²].

Then there is a finite abelian group L such that

    K ≅ L⊕L⊕L,
    G ≅ Z/((2^q+1)/3) ⊕ L⊕L⊕L.                        (1)

This is an abstract additive isomorphism, not a canonical splitting of rings. Moreover each prime ℓ dividing |G| is distinct from q and has ODD multiplicative order f=ord_q(ℓ). At each ℓ, every exact elementary-divisor multiplicity in G is a multiple of f and in K a multiple of lcm(3,f). For Fermat prime q>3, all primes dividing |G| are therefore 1 mod q.

Proof follows in four steps.

### Distinct complex eigenvalues and tame local Smith

For distinct q-th roots x,z,

    (x+x²)−(z+z²)=(x−z)(1+x+z).                         (2)

The second factor can vanish in C only if the distinct x,z are the nontrivial cube roots (unit vectors summing to −1); impossible at q>3. Hence powers of A span the full Q algebra, and the two cokernels are finite.

For ℓ≠q, use the unramified extension O of Z_ℓ containing all q-th roots of unity, with residue degree f. The x-roots are separated by units. Under evaluation, R⊗O=O^q and R*⊗O=O^(q−1); Z_ℓ[A]⊗O is the polynomial evaluation lattice on eigenvalues a_x=x+x². Distinct residue eigenvalue clusters are comaximal by unit differences (the monic root polynomials of the clusters are pairwise relatively prime over O). The map x↦x+x² has fibres of size at most two over a field, even in characteristic2. Thus each cluster consists of a singleton (zero defect) or a pair. A pair's evaluation lattice is exactly {(u,v):v−u divisible by a_z−a_x}, by division of any polynomial difference and the affine two-point interpolation. Its quotient is O/(a_z−a_x)=O/(1+x+z). All valuations use v_ℓ(ℓ)=1. We obtain exact elementary-divisor exponents v_ℓ(1+x+z) for the unordered distinct root pairs with positive valuation. Unramified base change preserves the multiset of Smith exponents, with no artificial f-fold replication. This proves the local rule for full and reduced root sets.

At ℓ=q, reduction R/qR=F_q[t]/t^q, t=P−1, and a−2=3t+t². Since 3 is a unit the truncated substitution is invertible, by solving each coefficient successively; the same works in F_q[t]/t^(q−1) for R*. Both cokernels have zero q-primary component.

### Three normalized triangles and the extra single register

Within the nontrivial root set, an unordered pair {x,z} defines the distinct triple {1,x,z}. Normalize by each of its three entries:

    {x,z}, {x^(-1),z/x}, {z^(-1),x/z}.

They form an equivalence class of size exactly three. Equality between two normalizations would give a nonidentity multiplicative translation stabilizing a three-element subset of the group C_q; no such translation exists since its order q>3. The three sums 1+x+z differ only by multiplication by x^(-1) or z^(-1), hence have identical valuation at EVERY prime above ℓ. The local elementary divisors for K thus occur in triples, not merely a divisible total determinant. This yields K≅L³.

The remaining pairs for G contain 1 and have sums 2+z. Over the residue field at most one root z can equal −2. The product over all z≠1 is Φ_q(−2)=(2^q+1)/3, since q odd. Thus the extra local component is precisely one cyclic factor of that valuation, or zero. These pairs cannot overlap another collision cluster because fibres have size at most two. Putting all ℓ-primary factors together gives (1).

### Frobenius orientation and even-order exclusion

For any ℓ≠q, Frobenius permutes collision pairs by (x,z)↦(x^ℓ,z^ℓ); all valuations are preserved. If f=ord_q(ℓ) is even, ℓ^(f/2)≡−1 mod q, since C_q's unit group is cyclic and has a unique element of order2. A collision in residue would have x+z=−1 and x^(-1)+z^(-1)=−1. Division of the first equation by xz then gives xz=1, whence x²+x+1=0. This implies x³=1 and, since q coprime3, x=1=z, contrary to distinctness (also covers ℓ=3). So no defect. For odd f, each positive collision pair has Frobenius orbit size f: a shorter orbit would either fix both (at least one primitive q-root) or interchange them (requires an even orbit). The valuation multiplicities of G are multiples of f; for K they are also multiples of three from the normalized triples. At Fermat prime q, q−1 is a power of two, so odd order means f=1.

### Exact dyadic correction

At ℓ=2 write X,Z for the Teichmüller q-roots lifting a residue pair, and S=1+X+Z. When x+z=1, S is even. Unramified Frobenius σ gives

    S²−σ(S)=2(X+Z+XZ).

Since x+z+xz=1+xz cannot vanish (else x,z are nontrivial cube roots), the right hand side has valuation exactly one. S² has valuation≥2, so v₂(σ(S))=v₂(S)=1. Therefore EVERY dyadic Smith factor has order precisely two.

The number r of factors is half the number of x∈μ_q with x+1∈μ_q in characteristic2. The pair containing 1 never contributes. If q=2^d−1 is a Mersenne prime >3 then μ_q=F_(2^d)^×, and all x except1 qualify; r=(q−1)/2. If q>3 is a Fermat prime then ord_q(2) is even; r=0. More generally even binary order suffices for vanishing, not its converse. A non-Mersenne example q73 has r=9. This shows a precise algebraic difference between the two prime ladders, not a restriction on how many Fermat primes exist.

## 2. Exact computation without large matrices

With y=x+x², reduce x^n=a_n(y)x+b_n(y), a_0=0,a_1=1, a_(n+1)=−a_n+y a_(n−1), b_n=y a_(n−1). In the free rank-two Z[y] module with x²+x−y=0, impose x^q−1. Its ideal as Z[y] module is generated by (b_q−1,a_q) and (ya_q,b_q−1−a_q). Mod out the constant polynomial row to get the exact additive presentation

    G ≅ Z[y]/(a_q,b_q−1).

a_q is monic of degree (q−1)/2, so the index can be computed with a determinant of that half-size on the power basis. This also works for nonprime odd n (finite index when 3∤n), but the prime-local theorem above is only claimed at prime q. All powers of A in the full group ring and reduced cyclotomic ring independently confirm the elementary rank test in every finite case below.

| q | cyclic register (2^q+1)/3 | |L| |
|---:|---:|---:|
|5|11|1|
|7|43|2|
|11|683|23|
|13|2731|159|
|17|43691|24617|
|19|174763|611009|
|23|2796203|1265401351|
|31|715827883|1019802203023098400|

Follow-up checks: q37,41,127 also have exact cube quotients of the full Bareiss determinant by the cyclic register. q127 has 63 factors of order2. Independent exact mod-ℓ rank computations for both actual power-column matrices, all q prime 5..127 and ℓ prime≤257 (1,595 pairs, 3,190 ranks). Every defect rank satisfied Frobenius-order restriction and reduced rank multiple3; 31 pairs nonzero. Dyadic ranks q7,31,73,127 are 3,15,9,63, all other primes q≤127 zero. The all-prime-power Smith statements follow from local pair interpolation and normalization, not merely this rank census.

## 3. Full adjacency is still lossless

For q≥5, the literal permutation matrices P^j are disjoint supports modulo q. Since (P+P²)²=P²+2P³+P⁴, the Hadamard product A∘A²=P², hence P=A−A∘A² over EVERY commutative coefficient ring. Equations (1)–(2) describe only ordinary polynomial calculus; allowing Hadamard reads cures the entire finite obstruction in one step. Keeping the named chart forces an exact reconstruction, not merely an invertible determinant.

Archive joins:
* [S101 one-prime suffix denominators](https://github.com/eliottcassidy2000/each-problem/blob/main/collatz/shannon-s101-one-prime-all-suffix-denominator-faithfulness.md): alternate legal read recovers information lost in a single scalar observer; here the Hadamard read is the extra operation and ℓ-adic recovery debt is explicit.
* [S109 two-clock ramification](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/shannon-s109-ramified-two-clock-coherence.md): even valuation channels and inversion clocks must be distinguished. In this unramified comparison, the EVEN order Frobenius gate prevents collisions entirely, while the odd-order clock replicates valuations exactly.
* [S119 nonlinear square symbol](https://github.com/eliottcassidy2000/each-problem/blob/main/tournament-spectrum/shannon-s119-square-symbol-spectral-separation.md): Fourier symbols retain their named character sectors; our Fourier eigenvalue collision bank keeps actual pairing, which distinguishes identical determinant valuations from triple elementary factors.

Riemann's S5927 coarse/framed Tate inertia distinction has an exact finite analog: the ordinary polynomial comparison sees odd-prime defects and the binary Mersenne register; permitted named adjacency operations see none. This requires no claim of shared universal cohomology or spectral-to-Hamiltonian surjection. S143's separate Frobenius magic-square classification and open nine-distinct-square target are not altered.
