# Unconditional primitive-recursive rank-one witnesses at odd squarefree conductor

**Theorem (analytic-rank-one promise).** For an elliptic curve E/Q given by an integral short equation y²=x³+Ax+B with odd squarefree conductor N and analytic rank one, one can give an explicit primitive-recursive bound for a rational non-torsion point. Consequently a smooth plane cubic whose Jacobian belongs to this promised class admits a bounded rational-solubility algorithm by the [regulator-free 3-coset compiler](https://github.com/eliottcassidy2000/each-problem/commit/502ec93215027db85a37b05e907f0fa901ce2412). No full BSD leading-term formula is required. The new ingredient is a finite Heegner discriminant bound, obtained by keeping the prescribed local squares in a modular-form projection.

## 1. A bounded Heegner discriminant

Write f for E's weight-two normalized newform, and w_p for its Atkin–Lehner eigenvalues at p|N. The global root number is -1, so an even number of w_p equal -1. Put S={p|N:w_p=-1}, N'=prod_{p∈S}p. For negative odd fundamental discriminants D prime to N for which (D/p)=1 for all p|N, the local set in [Baruch–Mao, Theorem 10.1](https://arxiv.org/pdf/math/0301115) is precisely S. Since |S| is even and weight parameter k=1, that theorem supplies the weight-three-halves form g_S, at level L0=4NN'≤4N², whose fundamental coefficient at |D| vanishes exactly when L(E^D,1) vanishes. This is the Shimura-associated eigenform at every prime away from L0. The constant and local factors in that formula are nonzero. The parity condition on its Dirichlet character can be met by choosing odd characters at primes of S and an even character at 2; the number of odd factors is even.

The [Friedberg–Hoffstein nonvanishing theorem](https://annals.math.princeton.edu/1995/142-2/p04) with prescribed local quadratic characters ensures some such negative D (choose trivial local characters at all p|N, unramified at 2, imaginary at infinity; the resulting root number of the twist is +1). This existence statement need not give an effective first discriminant.

Now retain only the Fourier terms of g_S with indices n satisfying
```
gcd(n,2N)=1, n ≡ 3 (mod 4), (-n/p)=1 for all p|N.
```
Call the retained series h. It is nonzero by the preceding existence and coefficient formula. Selection uses only residue classes modulo Q=4N and gives a half-integral weight cusp form on Γ1(L0 Q²), by the standard progression projection theorem (e.g. [Mahlburg, Prop. 2.8](https://www.math.lsu.edu/~mahlburg/preprints/Mahlburg-Thesis05.pdf)). The level L1≤64N⁴ is explicit. The ordinary valence/Sturm order bound, or its application to h² of weight three, gives a nonzero Fourier coefficient with index n≤L1² (a deliberately loose bound; the SL2 index of Γ1(L1) is at most L1²).

Write n=t u² with t squarefree. Because n is prime to 2N, so is u, and t keeps the same mod-4 and local square conditions. The T(p²) eigen-recurrence away from L0 implies that if c(t)=0 then all c(t u²)=0 for u prime to L0: at each prime p the recurrence expresses the next p² rung in terms of the two earlier ones, also when p|t. Thus c(t) is nonzero. We have t≡3 mod4, so D=-t is an odd fundamental discriminant with the required Heegner conditions. Its central twist value is nonzero and
```
|D| ≤ 4096 N^8 = Dmax.
```
This is a uniform, explicit bound on a Heegner-compatible discriminant, not merely on an unrestricted nonvanishing quadratic twist. No claim of optimal exponent is made.

## 2. Elementary upper bounds for the Heegner height

For any weight-two newform with conductor M, let Λ(s)=(√M/2π)^s Γ(s)L(s), and split its Mellin integral using Fricke:
```
Λ(s)=∫₁^∞ f(it/√M) (t^s+w t^(2-s)) dt/t.
```
With |a_n|≤2n,
```
|f(it/√M)| ≤ 2 sum_{n≥1} n exp(-2π nt/√M)
           ≤ M/(2π² t²).
```
The last inequality is sinh(x/2)≥x/2. Integrating 1/t² and log(t)/t² over [1,∞), each of integral one, proves |L(1)|≤2√M for sign plus and |L'(1)|≤2√M for sign minus. In the Heegner case the twist conductor M=N D², so |L'(E,1)L(E^D,1)|≤4 N |D|.

For the Néron differential ω on E, put R=5+|A|+|B|. On one sheet above the unit square in the complex x-plane with real part between R-3 and R-2 and imaginary part between zero and one, the cubic has no root and |x³+Ax+B|≤2R³. Consequently the area ∫_{E(C)} |ω∧barω| is at least 1/(16R³): the differential dx/(2y) already has this lower bound, and a Néron differential is an integral scale of it. The latter follows from the global integral minimal change of variables: its scale u has nonnegative valuation at every prime by minimal discriminant.

For squarefree conductor the optimal modular parametrization has Manin constant one by [Česnavičius](https://arxiv.org/abs/1703.02951). For an arbitrary E in its rational isogeny class compose with a minimal-degree rational isogeny from the optimal curve. Its kernel must be cyclic (otherwise it contains E0[a] and factors through multiplication by a≥2). The Mazur–Kenku rational cyclic isogeny theorem bounds the degree by 163; the differential scale divides this degree by the dual isogeny identity. Hence there is a modular parametrization with |c_E|≤163.

For D as in section 1, the explicit [Gross–Zagier formula, e.g. Theorem 5.1.2](https://web.math.ucsb.edu/~castella/Eisenstein-print.pdf), bounds the canonical height of the Hilbert-class trace P_K∈E(K) by
```
u_K² c_E² sqrt(|D|) |L'(E,1)L(E^D,1)| / ∫_{E(C)}|ω∧barω|,
```
where u_K≤3. Any harmless conventional factor of two in the displayed height normalization can be absorbed in the constant below. Since L'(E,1)≠0 and the twist L-value is nonzero, P_K is non-torsion. Gross–Zagier–Kolyvagin give rank E(Q)=1 and rank E^D(Q)=0. The anti-invariant space of E(K)⊗Q is zero, so the trace P=P_K+bar(P_K)∈E(Q) is non-torsion, with canonical height at most four times that of P_K. For h_*(P)=lim 4^(-n) h_x(2^nP), a conservative explicit bound from all factors above is
```
h_*(P) ≤ U = 10^10 N Dmax² R³.
```

## 3. The primitive-recursive algorithm

Use C=8!·[1+8(1+|A|+|B|+A²)]^7 from the elementary duplication-resultant comparison in the companion proof. It gives |h_x-h_*|≤log(C)/3. Since e^U<3^U, a non-torsion point exists with x-coordinate reduced height ≤C·3^U; its y-coordinate reduced height is bounded by (1+|A|+|B|)·(C·3^U)^3. Even the conductor may be replaced by the explicit upper bound |Δ| of the given integral equation in these increasing expressions.

Brute-force enumeration and exact group-law multiples (Mazur bounds possible torsion orders) now find a non-torsion P within that finite box. It spans the one-dimensional Mordell–Weil space. The regulator-free parallelotope bank gives coset representatives mod 3; then the finite degree-nine fibers of the plane cubic 3-cover decide rational solubility. Four translates by P handle the affine open. On the promised class the entire process has a primitive-recursive height and operation bound.

This is an unconditional promised analytic-rank-one branch, not a decision algorithm for analytic rank at arbitrary conductor or for rank≥2. We do not assert the quoted twist bound at nonsquarefree/even levels without a corresponding bounded-level Waldspurger test vector. Nor does this establish the universal +5 inverse Laver period inequality.
