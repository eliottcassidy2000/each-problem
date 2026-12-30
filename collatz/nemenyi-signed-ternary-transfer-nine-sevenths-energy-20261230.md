# Signed ternary transfer: a 9/7 energy tariff after the first step

2026-12-30. Exact operator lemma for the signed Syracuse Fourier recurrence. It improves the one-step 5/3 physical energy bound to 9/7 after an actual preceding transfer. It does not prove decay or Collatz.

## Definitions and recurrence

Let U_n=(Z/3^nZ)^×, with normalized counting inner product, e(t)=exp(2πit), P_n f(u)=f(2u), and H_n g(u)=e(-u/3^n)g(u mod 3^(n-1)). For |z|=1 write a=z/2. The signed transfer is

B_n(z)=sum_(k>=1) a^k P_n^(-k) H_n = a(P_n-aI)^(-1)H_n.

Indeed the independent geometric waiting time k has weight 2^-k, and the additive digit has factor e(-2^(-k)u/3^n). This is the signed recursion for the mod-3^n random Syracuse offset, with z marking total waiting height. See the [L1164 countermodel](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L1164_height_transfer_countermodel/_proof.md) for the distinct, weaker positive split inequalities. Nothing here treats those inequalities alone as the signed recurrence.

Let E_n(f)=sum_(u in U_n)|f(u)|², the *unnormalized* physical frequency energy.

**Theorem.** For n>=2, arbitrary |z|=|w|=1 and f=B_n(z)g, one has

    E_(n+1)(B_(n+1)(w)f) <= (9/7) E_n(f).

The same statement for an arbitrary f with only the two nontrivial translation phases (not necessarily a preceding output) holds with 85/63. One unrestricted input step has factor at most 5/3. In particular the signed recursion's repeated physical energy satisfies E_(n+ell) <= (9/7)^ell E_n after the first transfer. The exponent log(9/7) is positive; this is NOT the sought negative exponent.

## Proof

Let R_n f(u)=f(u+3^(n-1)) and omega=e(1/3). R_n has three orthogonal eigenspaces V_j (eigenvalue omega^j). H_n is an isometry onto V_2. Since R_n P_n=P_n R_n², P_n swaps V_1,V_2 while P_n² preserves each. Write

B_n = a(P_n+aI)(P_n²-a²I)^(-1)H_n.

For any g, the output f=f_1+f_2 has f_1 in V_1, f_2 in V_2, and ||f_2||=||f_1||/2 exactly. This 4:1 squared-energy split is lost when only total energy is tracked.

Now put b=w/2. Orthogonality at the next level gives 

    B_(n+1)^* B_(n+1) = 5 |4Q_n-w²|^(-2),
    Q_n = H_(n+1)^* P_(n+1)² H_(n+1)
        = e(-u/3^n) P_n².

The equality follows from factoring the resolvent as above: |b|²(1+|b|²)=5/16 and |P²-b²|²=|4P²-w²|²/16. The range of H_(n+1) is invariant under P_(n+1)², so Q_n is unitary. The phase relation is R_n Q_n=omega^(-1) Q_n R_n. Thus Q_n cycles the three translation phases, Q_n³ commutes with R_n and Q_n, and any fixed eigenvalue of Q_n³ gives orthogonal triples with Q_n eigenvalues lambda, lambda omega, lambda omega². This works even with multiplicity: choose an orthonormal basis in V_0 and transport it twice; Q_n³ acts as a scalar in each triple. 

On a triple the self-adjoint operator M=5|4Q_n-w²|^-2 has eigenvalues

v_j=5/(17-8 cos(theta+2πj/3)), j=0,1,2,

where theta=arg(lambda/w²). In the translation-phase basis all diagonal entries equal d=(v0+v1+v2)/3, and all off-diagonal entries have modulus c=|v0+omega v1+omega² v2|/3. Twisted cyclic basis choices change the phase but not the modulus.

Set D=4097-128 cos(3 theta), so 3969 <= D <= 4225. The three denominators have elementary symmetric polynomials 51,819,D (use sum cos=0, sum pairwise products=-3/4, product=cos(3theta)/4). Hence

    d = 1365/D <= 65/189,
    c² = ((4095)^2-3825 D)/(9D²) <= (20/189)^2.

The second expression decreases on the indicated interval, since its numerator is nonnegative and decreasing and denominator increasing. Equality in both bounds at theta=0. Therefore the two-phase quadratic form is bounded by

    <f,Mf> <= (65/189)(||f1||²+||f2||²)
                   +(40/189)||f1|| ||f2||.

This follows summing triples, using Cauchy--Schwarz on their cross terms. For arbitrary two-phase f, 2||f1||||f2||<=||f||² gives 85/189 times normalized energy, i.e. factor 85/63 physically. For an actual output of B_n, the exact ratio gives 2||f1||||f2||/||f||²=4/5. The normalized bound is (65+16)/189=3/7. Physical cardinality triples between consecutive levels, hence 9/7. QED.

The 9/7 is the optimal bound from the phase ratio and the two separate triple-entry suprema; no claim that it is attained on the actual preceding-image subspace. That stronger statement would require the relative phase imposed by P_n, not just the energy ratio.

## What remains

The diagonal and off-diagonal terms above are literal three-sheet components. One can now target the signed cross term, instead of trying to bound all primitive modes individually. The unknown is whether actual recursion prevents simultaneous concentration in the adverse Q_n³ spectral blocks and phase alignment. The upper bound still allows growth; it does not supply the needed absolute-frequency decay, the 7/4 physical descent credit, nor all-root convergence. The physical ternary address tree and these three *Fourier* phases are different carriers.

A numerical check sampled 32,768 equally spaced theta on one turn, verifying both expressions and bounds to floating precision (maximum 1.2857142857142858 for the physical constrained bound, max expression discrepancy 1.7e-16). The exact rational proof above, not these samples, establishes the bound.

## Archive bridges

- [Ternary weighted determinant and cubic Fourier degree drop](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3484-ternary-weighted-determinant-minimal-recurrence-and-cubic-fourier-degree-drop.md): the named three Fourier components reduce the degree of a read, but do not identify a physical ternary tree.
- [Ternary tournament Gauss--Burnside](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euclid-crypto042-tournament-ternary-gauss-burnside.md): exact centering of the local phase preserves a joint character instead of multiplying unmarked counts.
- [Locked spectral phases](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/cauchy-tournament-clock-locked-phase-independent-sets.md): a forbidden combination of adjacent phases constrains a recurrence, not just its individual spectrum.

These are concrete analogies of keeping phase data. No equivalence with tournament topology or the 7/4 Collatz credit is claimed.

## Addendum: two-sided phase diagonal envelope

The same block formula proves the sharper lower bound **7/9**, not just 5/7 from term-by-term absolute correlations. It also obtains the upper bound with a blockwise positive-semidefinite certificate, so no assumption of the 4:1 ratio on each individual triple is needed.

In the order (V_1,V_2), set L=diag(55,25)/189 and U=diag(75,105)/189. The compressed two-phase block M_2 has both diagonal entries d and off-diagonal of modulus c. For all D in [3969,4225], its two diagonal differences from L and U are positive (use 1365/4225<=d<=65/189). Since d²-c²=425/D,

    det(M_2-L) = (1375/35721)(1-3969/D),
    det(U-M_2) = (7875/35721)(1-3969/D).

Both are nonnegative, proving L<=M_2<=U in the Loewner order on every triple. Sum these bounds over all Q_n³ eigentriples and use the *global* squared energy ratio 4:1. The normalized sandwich is [7/27,3/7], therefore

    7/9 <= E_(n+1)(B_(n+1)(w) f)/E_n(f) <= 9/7

for nonzero actual prior outputs. At theta=0 each diagonal envelope is singular, and the null vector has amplitude ratio 2:1. Thus the two-sided interval is optimal for the relaxation that retains the global phase energies but allows arbitrary phase alignment within a resonant triple. It need not be sharp for the actual signed recursion. The interval is reciprocal, so log-energy change lies in [-log(9/7),log(9/7)], a genuine bounded-increment heptagon tariff but not a drift estimate.

## Addendum II: both endpoints asymptotically attained on actual one-step images

The phase-ratio relaxation is not unnecessarily weak when only the immediately preceding resolvent image is known. Fix z=w=1 and n large. Let D0=3^(n-1), L=floor(n/2), u_i=2^i (1<=i<=L), and eta in {+1,-1}. On U_n define normalized phase vectors h_j by their values proportional to eta^i omega^(jl) on u_i+lD0, 0<=l<=2, and zero elsewhere. The u_i are distinct modulo D0 and 2^L << D0. Then R_n h_j=omega^j h_j, and

    P_n h_j = eta h_(2j mod 3) + O(L^(-1/2)),
    Q_n h_j = h_(j-1 mod 3) + O(L^(-1/2)+2^L/3^n)

in norm. The first bound is the omitted endpoints of the doubling interval; for the second use P_n² h_j≈h_j and e(-(u_i+lD0)/3^n)=omega^(-l)e(-u_i/3^n). The denominator of the resolvent stays uniformly away from zero, so the energy operator on this approximate three-sheet block tends in quadratic forms to the cyclic three-sheet energy matrix (diagonal 65/189, off-diagonal +20/189).

Take f=(P_n+I/2)h_2. This is **in the actual preceding B_n(1) image** because (P_n²-I/4)^(-1)H_n is onto V_2. It tends to eta h_1+h_2/2. The signed cross term is positive for eta=+1 and negative for eta=-1, giving normalized ratios (65+eta*16)/189 and physical ratios (65+eta*16)/63. These are 9/7 and 7/9. Thus no improvement of either endpoint uniform in n can follow solely from membership in one preceding resolvent image, even if the exact relative P-phase is retained. The two packets differ by the mod-two alternating character of a literal doubling interval, which disappears in the norm ratio. The actual Syracuse starting vector need not resemble either constructed packet; excluding sustained adverse packets across many depths remains open.
