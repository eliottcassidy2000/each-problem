# S223: all odd-prime, all-precision two-root-change valuation law

Status: PROVED fixed-letter-length law at every fixed p^k, extending the archived 3-adic theorem. No height-conditioned factor, uniform growing-precision bound, or cutoff proof.

Primary source [S223 all-k at p=3](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session223_root_changes_and_local_factors_20261107/threeadic/ALL_K.md) proves the 3-adic density by orbit projection. [KPS S15](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/root_change_local_factors_20261107/PROOF.md) proves every odd prime at precision1. Our S14–15 packets separately gave the arbitrary-k budget squarefree CRT mixture. The NEW point here is that **2 need not be primitive modulo p^k**: D still mixes fully within its coset while U may retain a smaller orbit; the resulting two-J valuation density extends to every odd prime and every fixed precision.

## 1. Closed form

Let t=1/p for an odd prime p. For uniformly chosen words with n O/Z letters and exactly two Js, as n→∞ define the density of readout F modulo p^k relative to uniform. Set

    f_0 = 1−(3/2)t²+t³,
    L = 1+(3/2)t−(7/16)t²+(1/16)t³,
    A = (9/16)t(1−t²),
    B = (3/2)t+(9/8)t²−(15/16)t³.

Then for a nonzero residue r modulo p^k with valuation v<k,

    Pr(F=r) = [ f_0 if v=0, else L−t^v(A v+B) ] / p^k + O_(p,k)(1/n).

For the zero residue,

    Pr(p^k|F) = C_k / p^k + O_(p,k)(1/n),
    C_k = L − t^k[(Ak+B)/(1+t) + A t²/((1−t)(1+t)²)].

At p=3 these reduce exactly to S223's 47/54, 157/108−3^(−v)(v/6+85/144), and C_k=157/108−3^(−k)(k/8+11/24). At precision1 they yield KPS S15's zero factor 1+(3p−2)(p−1)/(2p³). Saturated valuation/unit-factor ratio is L/f_0, an exact rational function of p; at p=3 it is 157/94. The fixed-word-length ensemble is essential.

## 2. The orbit refinement without primitive roots

After an O/Z letter normalize E=εd (retain ε as a tag even if d=0). Let q=p^k, g=gcd(d,U,q). Each normalized communicating class is contained in fixed d,g,D mod g. Subtract the D-coset representative and divide D-c,E,U,d by g, reducing to gcd(d,U,q)=1 over a smaller p-power (q=1 trivial). On E=0 use the two genuine affine permutations

    S(D,U)=(D,2U), G(D,U)=(D+U,U−d/2).

As in our S14 result, G is Z then O followed by S^(-2); inverse powers are actual positive finite permutation powers. We show each pair-coordinate orbit has the product form (all D)×(some U-orbit).

If d is a unit, G shifts U by a unit and can reach U=0. There, G then S then G^(-2) adds d/2 to D while returning U=0; all D reachable. Thus D,U range fully. If d is nonunit, U is a unit. For p≠3 take C=SGS^(-1)=(D+U/2,U−d). G² followed by C^(-1) fixes U and translates D by (3U−d)/2, a unit. Hence all D at each allowed U are reached, without requiring that the doubling subgroup cover every unit U. For p=3, the original S223 argument via powers of2 and reflection gives the full D mixing. In all cases E=εd tags add two equally-sized slices, Z and O mapping each to the specified next tag. The normalized Markov chain is doubly stochastic on its product orbits, since target tag determines move and each prior tag determines a unique preimage. Cesaro averaging yields uniform D in its prescribed mod-g coset, independent of U within its orbit and independent of the last tag. The initial d=1 state is in the full communicating class and aperiodic (O loop at U=E=0).

For a pre-normalized state just after J, the first O or Z chooses D-coset D_old or D_old−E_old mod g relative to that state. This initial choice then stays fixed. Periodic U-orbits are kept, not replaced by pointwise mixing. The S223 resolvent argument transfers: in the coefficient of (I−zP)^(-1) J (I−zP)^(-1) J (I−zP)^(-1), only z=1 can contribute a cubic pole on the initial vector, since its initial class is aperiodic and convergence exponential. All other peripheral poles have order≤2; comparing with binom(n+2,2) gives O_(p,k)(1/n). Equivalently average over the uniform three-block weak compositions of n. This uses fixed finite modulus only.

## 3. Why the smaller U orbits do not change the density

Following the first J, (d,U)=(D_old,D_old+U_old) are exactly jointly uniform under the initial stationary law. The gcd g marks orbit type. The new D-coset is 0 with probability3/4 and −1 with1/4 by the same S223 bit calculation (E_old=0 or1 and next first bit O or Z). Conditioned on d,g and that coset, U was already uniform across the whole allowed stratum: subsequent orbit averaging preserves that uniform mixture even if the individual orbits differ. Within each orbit D mixes fully by Section2. Therefore the first-J density relative to independent uniform d,U,D is exactly

    w = g [ (3/4)1(g|D) + (1/4)1(g|D+1) ].

After the second J, write h=gcd(D,U,q); projected F is uniform on 0 mod h with probability3/4 and −d mod h with1/4. This conclusion requires only uniformity of D in each local coset, not full U mixing. Thus the S223 projection cascade remains valid at every odd prime power.

## 4. Evaluate the prime-general cascade

Use compatible Haar-uniform d,U,D in Z_p and valuations a,b,c, j=min(b,c). Integrability of g h follows by conditioning on b: E[g h|b]=(1+(1−t)b)^2, while b is geometric. Hence finite-precision sums and infinite density evaluation agree by dominated convergence, just as in S223.

For j≥1, let p_j=(1−t²)t^(2j), w_0=1 and w_a=(3/4)p^a for a>0. At fixed valuation a, the density integral over min(b,c)=j is

    T_j(a)=p_j w_a, if a≤j,
    T_j(a)=(1−t)t^(2j) w_j, if a>j.

Reason: at j≥1 the D+1 cone contributes only if g=1; when a>j, the compatible event is b=j,c≥j. Integrating a gives

    m_j=t^(2j)[ (1−t²)(1−t)(1+3j/4)+(3/4)t(1−t)],
    Z_j=t^(2j)(3/4)(1−t)(1−t²+t),

where Z_j restricts to a≥j. Summing m_j gives m_0=1−(7/4)t²+t³. Unit output density is m_0+t²/4=f_0. For v≥1, j≤v contributes p^j(¾m_j+¼Z_j). For j>v only the −d cone contributes, summing to (3/16)t^(v+2). Thus

    f_v=m_0 + Σ_(j=1)^v t^j(αj+β)+(3/16)t^(v+2),
    α=(9/16)(1−t²)(1−t),
    β=(15/16)(1−t²)(1−t)+(3/4)t(1−t).

Summing the geometric and arithmetico-geometric tails gives exactly Section1's L−t^v(Av+B), and averaging v≥k conditionally gives C_k. The valuation factors strictly increase (positive A,B, t≤1/3 give decreasing t^v(Av+B); the first increase follows directly from the sum). This is an actual radial factor, despite the initially nonradial 0/−1 cosets.

## 5. Checks

Independent finite integer convolution over all (d,U,D) modulo q=3,9,27,5,25,7,49,11,13,17. Numerator array: for each triple compute g,h and integer wnum=g(3[g|D]+[g|D+1]); add 3wnum*h on r≡0 mod h and wnum*h on r≡−d mod h. Divide by16 q³ for density (the mass is q times less). All residues agree with the closed factors to floating display precision <3e−16; numerator totals exactly16 q⁴. Examples p=5,k=2 unit .948, zero1.2644; p=7,k=2 unit .972303206997, zero1.198511037068. Separately enumerate the group orbits of S and G on normalized primitive pairs for q25,49,17,27; total 152,640 states (15,000+115,248+4,896+17,496), every orbit has exactly q times its distinct U-count, including smaller doubling orbits at 7,17. These check the proof's crucial weaker product property, not a false primitive-root claim.

S14 Carmichael chamber, S15 CRT shared-bit mixture and S223 fixed-precision projection meet Hadamard's recent conductor blindness and Shannon's integral interpolation: a smaller observer orbit may be genuine even when a particular coordinate fully mixes. The height/residue joint law remains the required analytic step; no claim about general Chan–Pak or 3-adic prime distribution is made.
