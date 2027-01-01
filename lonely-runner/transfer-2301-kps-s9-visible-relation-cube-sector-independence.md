# Transfer 2301 — relation-cube smoothing and exact prime-sector independence

## Source and priority
The manifest's kind-pasteur June19 S9 broadcast path has moved, but its original [commit](https://github.com/eliottcassidy2000/math/commit/be8f5ad52935fed6a80db68a5ecb1c6e8310d7db) contains the complete source [wide-spread L_y grounding](https://github.com/eliottcassidy2000/math/blob/be8f5ad52935fed6a80db68a5ecb1c6e8310d7db/05-knowledge/results/lrc14_wsb_Ly_iid_grounding_kps-S9.md). The source correctly distinguishes relation geometry from metric spread; its AP-extremality remains a proof target, not a theorem we assume. This transfer supplies an explicit finite-relation comparison and an exact independence class admitting many short but invisible relations. The later archive's [g-polynomial implementation](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/04-computation/lrc14_empty_sector_distribution_kps.py) confirms the sector convention and functional. The following elementary positive trigonometric smoothing avoids a conditionally convergent signed Fourier tail.

## 1. Explicit relation-cube coupling

Let A be an r-by-d integer matrix with every row nonzero; sample Z uniformly on the d-torus and write X=A Z mod1. Its relation lattice is L_A={n in Z^r:A^T n=0}. These phases have uniform one-coordinate marginals, not necessarily independent ones.

For integer N>=1 let the probability density on the circle be

    J_N(t) = (sin(pi N t)/sin(pi t))^4 / ((2N^3+N)/3),

with the removable points filled continuously. The square of the Dirichlet modulus has Fourier coefficients (N-|n|)_+, hence its square has strictly positive coefficients at every |n|<=2N-2 and zero outside. The constant coefficient is sum_{j=-(N-1)}^{N-1}(N-|j|)^2=(2N^3+N)/3, proving normalization and nonnegativity.

Add independent J_N noise eta_i to each coordinate. The resulting law has a trigonometric polynomial density with coefficient at frequency n precisely 1_{n in L_A} prod_i hat J_N(n_i). This follows by integrating the torus character of A Z. Consequently, for charts A and B, the noisy laws are exactly equal iff the relation membership indicators agree on the complete cube |n_i|<=2N-2. No infinite Fourier series or limiting identification is needed in this finite statement.

The first absolute circular moment of J_N satisfies E||eta||<=3/(4N). Indeed on [-1/2,1/2], the Dirichlet modulus is bounded by min(N,1/(2|t|)), by the geometric sum and sin(pi|t|)>=2|t|. Integrating |t| times its fourth power, split at 1/(2N):
    
    2 integral_0^{1/2} t min(N^4,1/(16t^4)) dt <= N^2/2.

Divide by (2N^3+N)/3>=2N^3/3. This explicit bound is not a claim of optimal smoothing constant.

For a prime or composite modulus p of the equal sector partition, uniformity of each X_i and independence of eta_i show that the probability its sector changes is at most p E||eta_i|| (for a given translation, the union of one-sided intervals at the p walls has length at most p||eta_i||). The probability that any of r marked labels changes is at most 3pr/(4N). Therefore for any test g valued in [0,1] on the whole sector word,

    |E g(X)-E g(X+eta)| <= 3pr/(4N).

If two charts have matched noisy laws, their unsmoothed expectations differ by at most 3pr/(2N). If one chart is IID uniform, its law is invariant under this noise, so only the first error is needed: 3pr/(4N).

### Visible relations, not every lattice coordinate
For the marked sector law itself, an even weaker sufficient condition suffices. When integrating a noisy density Fourier term over a p-sector box, each nonzero index divisible by p yields zero: the factor integral_{j/p}^{(j+1)/p} exp(2pi i n x) dx vanishes for n in pZ nonzero. Thus equality of relation membership on the cube only at **visible** indices, i.e. every coordinate is zero or not divisible by p, suffices for equality of the noisy sector laws. More exactly let B_p(n)=integral_0^{1/p} exp(2pi i n x) dx. Sector probabilities are the finite discrete Fourier transform on (Z/p)^r of the weighted sum of coefficients prod_i hat J_N(n_i) B_p(n_i) over each residue class n mod p, restricted to the relation lattice and cube. These aggregated sums are necessary and sufficient for equality of the noisy sector distributions. Individual visible-relation matching is only a sufficient test, not asserted to be necessary. This formalizes the S9 7-vanishing before any norm estimate.

## 2. Exact prime-sector independence iff valuations are distinct

Let p be prime and e_1,...,e_r be positive integers. Then the literal labels floor(p frac(e_i x)), with x uniform on [0,1), are jointly IID uniform in {0,...,p-1} **if and only if** their p-adic valuations are all distinct. In this particular family, pairwise independence already implies joint independence.

Sufficiency has a direct translation proof. At the unique minimum valuation a, write e_i=p^a u with u a unit. Translating x by 1/p^{a+1} on the circle cycles this row's label by u mod p while leaving every higher-valuation phase unchanged (integer translation). Thus all p possibilities have equal conditional mass given the entire remaining marked label word. Remove that row and repeat. This proves independence without noise, and allows arbitrarily large prime-to-p units on the speed labels. It also explains why relations of arbitrarily small norm can be invisible: a relation among speeds of distinct valuations must have some nonzero coefficient divisible by p, otherwise its least valuation term cannot cancel.

Necessity: a pair of equal p-adic valuation has gcd g; divide both speeds by g, which does not change the pair law since gx mod1 is uniform. The resulting coprime u,v are both prime-to-p. All sector walls for the pair occur on the grid 1/(p u v), so each joint cell probability is an integer multiple of 1/(p u v). Equal uniform independent probability 1/p^2 is impossible because p does not divide uv. Any jointly independent group must therefore have distinct valuations. Conversely if every pair is independent then no two valuations coincide, hence joint independence by the translation argument.

For p=7, any seven positive speeds with distinct 7-adic valuations, together with the zero anchor, have the exact S9 IID seven-sector functional, even when the relation lattice has extremely short vectors (e.g. 1,7,49,...). This disproves a need for large relation-lattice covolume or for literal absence of short relations to realize IID sector labels. The relevant observable is which relations survive the sector filter.

Exact grid checks for p=2,3,5,7, all 190 pairs in [1,20] and all 220 triples in [1,12] at each prime, gave independent-pair counts 132,92,64,36 and independent-triple counts 72,24,0,0, respectively, agreeing in every case (1,640 checks). Additional mixed-unit examples at all four primes also agree.

## 3. Explicit k8 cap classes

For k=8, use seven nonzero phases and zero anchor; the archived integer-root dual g8 on the seven possible missed counts t=0,...,6 is [1,0,0,1/10,0,0,1]. Thus L_y=E g8, 0<=g8<=1, and cap8=2243/5880.

(a) IID functional (S9 known value) is 40573/823543: exact occupancy of seven independent uniform seven-sector labels. Taking N=111, any speed set with **no nontrivial visible relation** in |n_i|<=220 has after noise the IID sector law. Therefore

    L_y <= 40573/823543 + 147/444 = 46358411/121884364
        < cap8 by 4077407/3656530920.

In particular relation-free shapes at this explicit cutoff are certified, and so are any shapes having only invisible short relations. Distinct valuations yield the exact stronger IID value by Section 2.

(b) A persistent sub-AP: compare E={0,1,2,3,4,5,6,w} to the two-dimensional chart retaining phases x,2x,...,6x and one independent phase. The core miss distribution is (31/210,12/35,27/140,29/210,13/140,13/210,1/42). Applying the literal independent-label fill recurrence p'_j=((7-j)p_j+(j+1)p_{j+1})/7 gives L_y=1567/7350. For N=437, the relation cubes for the physical set and reference agree whenever w>21*(2N-2)=18312: a relation with nonzero seventh coefficient would require w<=21*(2N-2), while relations with zero seventh coefficient are literally the same. Hence L_y<=1567/7350+147/874=612502/1605975, below cap8 by 313/4282600. This is an explicit certificate despite the persistent short sub-AP relations. It is not claimed as the sharpest one-apex cutoff.

(c) The two-scale S38 chart from [Transfer 2296](https://github.com/eliottcassidy2000/each-problem/commit/04c75e2034ff4ea67f11cadc91922bdb9552a473) has p0=37/294, p3=113/588, p6=1/294, hence L_y=291/1960. For N=316, any chart with the same relation membership on |n_i|<=630 (or merely the same visible memberships) has L_y<=291/1960+147/632=14751/38710, below cap8 by 37/92904. The comparison applies without having a parameterized family or making an approximate assignment of actual lattice relations. For the specific source multiscale family, the explicit coupling in Transfer 2296 can give a sharper bound.

These are restricted cap certificates and a general, finite, quantitative relation-lattice comparison method. They do not prove that consecutive speeds maximize L_y, classify all possible lower-dimensional relation charts, or prove unrestricted LRC. The archived later THM-701 retains a bounded-core extremality obligation, which is not bypassed here.

Independent proof audit confirmed the positive finite kernel, the relation-cube and visible-sector equivalences, exact prime-sector independence including pairwise sufficiency, and all three rational cap certificates.
