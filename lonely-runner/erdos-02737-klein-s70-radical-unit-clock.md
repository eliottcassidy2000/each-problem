# S70 transfer 455: primitive-root atoms have an exact radical clock and sparse Verblunsky ladder

Source session 2737, `klein:2026-07-01:S70`, [frozen commit 41c77d5b33225a5d19cc5bf98476de0fb3a17530](https://github.com/eliottcassidy2000/math/commit/41c77d5b33225a5d19cc5bf98476de0fb3a17530), actual HYP-3802 and tournament_dihedral_atoms_klein.py. Its n=14 example is correct, but the six physical unit atoms are not themselves invariant under the full seven-rotation group: the added missing site is essential. At a higher prime power one needs an entire missing fiber, not a single site. Here is the exact extension to every modulus.

## Exact radical compression

For n>=2 let R=rad(n), m=n/R, and let mu_n be uniform on the primitive nth roots. This is exactly the maximizing atomic law of the consecutive runner core {1,...,n-1}. Indeed n points 0,t,...,(n-1)t on the circle have pairwise distance at least M=min_{v<n}||vt||; their circular gaps sum to one, hence M<=1/n. Equality forces all gaps 1/n and t a primitive residue u/n. Conversely these phases attain equality.

Each primitive Rth root has exactly m preimages under z -> z^m among the primitive nth roots. The complete lift is uniform, so

    c_n(k) = 0                   if m does not divide k,
             c_R(k/m)            otherwise,

where c_N(k) is the normalized Ramanujan sum, not the unnormalized integer sum.

Write Phi_j^(n) for the monic orthogonal polynomial of degree j for mu_n and D_j(n) for the size-j moment Gram determinant. For j=am+b, 0<=b<m, j<=phi(n),

    Phi_j^(n)(z)=z^b Phi_a^(R)(z^m)
    D_j(n)=D_a(R)^(m-b) D_(a+1)(R)^b.

For j=phi(n) interpret the determinant with b=0 and no zero factor. Proof: the lifted Gram inner product vanishes between distinct exponent residues mod m. In degree j the block of residue b has lower powers b,b+m,...,b+(a-1)m; their Gram equations are exactly the degree-a equations for mu_R. This determines a unique monic orthogonal polynomial through the support degree, where the last is the support annihilator. Permuting Gram rows and columns by residue gives the determinant identity: b blocks have a+1 sites and m-b have a. The sign of the simultaneous permutation cancels.

Using the standard OPUC convention alpha_k=-conjugate(Phi_(k+1)(0)),

    alpha_k^(n)=0                     if m does not divide k+1,
                  alpha_( (k+1)/m-1 )^(R) otherwise.

Thus the exact radical register survives, but the old unit ladder is dilated by a clock m. Beyond the last coefficient the probability measure has finite support and further coefficients are undefined. This is not an infinite nonterminating recurrence.

## Prime-power exact coefficients

For R=p prime, c_p(0)=1 and c_p(k)=-1/(p-1) for 1<=k<p. The Gram matrix J on a consecutive bank of size a<=p-1 has diagonal 1 and constant off-diagonal -1/(p-1). Hence

    D_a(p)=p^(a-1)(p-a)/(p-1)^a,   D_0(p)=1.

Solving the equal off-diagonal orthogonality equations gives Phi_a(z)=z^a+(1/(p-a))sum_{j=0}^{a-1}z^j for 1<=a<=p-1: pairing with z^k in that lower bank gives -1/(p-1)+(1/(p-a))(1-(a-1)/(p-1))=0. Therefore alpha_(a-1)=-1/(p-a). For R=2p, odd p, the primitive roots are the negatives of primitive pth roots, so alpha_(a-1)=(-1)^(a-1)/(p-a). In particular n=2p^e, m=p^(e-1):

    alpha_(a m-1)=(-1)^(a-1)/(p-a),   a=1,...,p-1;
    all other coefficients before termination vanish.

At n=98 (p=7,e=2) the six nonzero coefficients occur at zero-based indices 6,13,20,27,34,41 and are 1/6,-1/5,1/4,-1/3,1/2,-1. This is exactly the archived heptagon ladder with literal seven-step delays. The physical support has 42, not 6, atoms and the support annihilator is Phi_14(z^7)=Phi_98(z).

## Geometric symmetry, and the distinction from a converse

Translation by b on Z/n preserves the unit set iff R divides b. Sufficiency is immediate prime by prime. Necessity: if a prime p|n does not divide b, choose a unit u by CRT with u=-b mod p, and nonzero residues at all remaining primes; u+b is not a unit. Thus precisely m rotations preserve the atomic support, and reflections u->b-u preserve it iff R|b. For n>=3 the ambient geometric dihedral stabilizer has order 2m, not 2n. (This is the stabilizer within the indicated ambient group, not the group of all abstract permutations of the atoms.)

For n=2p^e the entire ambient odd coset has p^e sites. The missing sites are the m odd multiples of p. Adding all m produces the regular p^e-gon, on which the quotient modulo p is the original p-gon. Under this completion the m-site fibers are equal; for e=1 precisely one site is added, as in HYP-3802. On a circulant tournament reflection sends each nonzero difference to its negative, and therefore takes the tournament to its converse, **not** to itself as a directed automorphism. There is no uniquely dihedral choice of tournament: every circulant has this converse symmetry. Paley p=7 and interval p=7 distinguish their cycle counts while sharing it. The multiplicative QR choice at p congruent 3 mod 4 is an additional datum.

The lifted support/quotient distinction is also the finite-field phenomenon behind [Weil's actual ternary-section good-prime compiler](https://github.com/eliottcassidy2000/each-problem/commit/d79a03b580ed4b1eabdde31688c7370dabf336b3): one must retain an actual marked section, not infer it from a quotient count. In turn [Parmenides' small-prime refinement](https://github.com/eliottcassidy2000/each-problem/commit/90fecf36d1ce750832106aee4ef107217e95ef9e) treats the full singular branch count at every finite prime. This is a structural parallel, not a claimed reduction of cubic solubility to runner spectra.

## Exact independent replay

For every n=2,...,120, generate the normalized moments by mu(n/gcd(n,k))/phi(n/gcd(n,k)), then the monic Szego recursion with reduced rational arithmetic. Compare the entire valid coefficient sequence with the compressed one. All 4,385 coefficient checks pass; 2,190 prime/2-prime coefficient checks pass; testing each named rotation for actual unit-set preservation gives 7,259 checks, all pass. The upper proof is all n, these checks are only controls.

Three historical lenses: [signed 23/89 clock](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md) distinguishes an exact clock from a spectrum; [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) retains the transfer period rather than folding the sequence; [reflected-band independence](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md) separates the named symmetry from a joint distribution. No unrestricted covering-minimum or Lonely Runner proof follows: atom clocks of *consecutive cores* do not identify the optimum of an arbitrary speed set.
