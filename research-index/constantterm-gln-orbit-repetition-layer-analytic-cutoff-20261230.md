# GLn audit: orbit repetition layers and the small-period obstruction

Pinned source: [constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). Continuation of the [Mellin/residue audit](https://github.com/eliottcassidy2000/each-problem/commit/493d1efe2d939655ce96e71706ee16526a90f0c6). Source reading and independent ordinary analysis, not a Lean kernel build, nor a proof of RH from independent axioms.

## 1. Located the missing upstream Weil instance

Paths below are under GaussianModel/Foundations at the pin. Read the following complete short modules (line totals include the terminal newline), and named bounded ranges for longer modules.

- Orbits/Main.lean 1–18: the actual instance codesGiveWeil requires CodesGiveCurves and CurvesHaveGraphs. It calls c.weilInequality, not an unproved field automatically discharged by syntax.
- CodesAndCurves/CodesGiveCurves.lean 1–22 and CodesAndCurves/Main.lean 1–55: the class is instantiated via RiemannRoch.out, a first limit, rich family and distance-bound inheritance, a solution and a curve. Faithfulness becomes injectivity through a separate lemma. This is a dependency chain, not a verification that its generalized models exist without extra foundations.
- Assembly/RiemannHypothesis.lean 1–21, Assembly/CurveTheorems.lean 1–90: assembly supplies the six curve graph/height instances and first charged-bit models via Seed.claim; c.isBump_bump uses GraphHeights.out and GraphBoxes.adj_bump.
- Orbits/Theorems.lean (full 1–46), Orbits/Primes.lean 1–33: existence of a representing orbit for cofinally many primes with primitive period position strictly greater than 1; c.IsBump.weil is the actual one-line application of b.crossings and primes_le. The positive period floor is essential to the argument.
- Orbits/Bezout.lean 1–83: the substantial crossing argument uses independent site copies, disjoint profile windows, section ranks and complementary excess (L14–35), the staircase partition and simultaneous sum of conditions (L40–62), then rescales the two bumps to total mass one (L65–80). The error is square-root-sized after the crossing assembly, not a spectral truncation. The sum_conditions_le declaration is located in Orbits/IndependentConditions.lean L134 onward, and still requires a fuller proof audit.
- Orbits/WeilInequality.lean 1–211: this is the explicit analytic removal of crossing errors. L15–24 defines the marked one-power-per-orbit inequality. L107–135 bounds the total named period mass on compact hit windows by a finite cover and absorbs the per-orbit error. sum_short uses a selected ceiling power to bound total short-period weight, not their number. card_le obtains a counting bound only on periods in [1,L]. eq_of_powers and sparse then turn prime independence into injection and discard nonprimitive powers, with exponent 1/2, before primes_le.
- Theta/Main.lean 1–52: constructs the relevant codes through charged matrices, bubbles, marks, ultralimit and the faithful quotient; the last theorem invokes CodesGiveWeil.out. Re-read Theta/WeilInequality.lean and Theta/FaithfulCodes.lean (the latter's quotient-kernel and compact cover argument separates named zero-position elements). Graphs/Heights/Main.lean 1–30 supplies GraphHeights via kernel height. Graphs/Boxes/Profile.lean 1–123 supplies the literal weighted profile normalization and L1 distance, and Graphs/Boxes/Main.lean 1–113 imports the quantile and Castelnuovo estimates.
- Orbits/Converse.lean L1–50 defines the converse prime error condition and a compact smoothing tent; its later converse theorem is not used as an assumption for IsBump.weil. Orbits/IndependentConditions.lean L1–40 and declaration at L134: lattice conditions remain the next substantive upstream audit target. No new kernel/axiom validation.

The following extension is proved directly from the abstract output of the source's crossing lemmas, not from a claim that its geometric model has been independently constructed.

## 2. Exact power-layer tariff

Use additive lengths l_gamma=pos(tau_gamma)>0. Assume the source's card_le bound

    N(L) = #{gamma : 1 <= l_gamma <= L} <= C exp(L)/L  (L>=1).

This can equivalently be stated for arbitrary finite subsets, implying the set is finite. Suppose prime classes are power-independent in the source sense. Let E_r be the primes that have at least one representation p=gamma^k with l_gamma>1, k>=r, r>=2. No choice of a unique representation per prime is needed in the definition; when counting choose one such witness for each prime.

For any L>=r,

    # {p in E_r : pos(p)<=L} <= C r exp(L/r)/L.

Indeed the witness periods have l_gamma<=L/r. Two distinct primes cannot use the same named orbit because p^j=q^k would violate independence. Their witness map is therefore injective. When L<r the bank is empty. This generalizes the source's sparse square-power case. If a compactly supported test f is bounded by M and its support positions are <=b, then the positive weighted contribution at pos(z)=T from E_r satisfies

    sum_(p in E_r) pos(p) f(p z^-1) <= C M r exp((T+b)/r),

for T+b>=r (and zero otherwise). This is uniform in r, and a separate bounded finite exceptional prime set is harmless at large T. In particular subtracting the **named** square-witness bank E_2\E_3 leaves a repeat-prime contribution O(exp(T/3)), then O(exp(T/4)) after the next layer. This is not an improvement of the full square-root crossing inequality: the geometric crossing error is still O(exp(T/2)). A prime might admit both primitive and nonprimitive representations; E_r means existence of a witness and the shell subtraction is by nested sets, not by assuming disjoint witnesses.

## 3. All-power analytic register and sharp boundary

On the marked long-period bank l_gamma>=1 define D(s)=sum_gamma l_gamma exp(-s l_gamma). The counting bound implies absolute and locally uniform convergence in Re s>1. For the full repetition tail, there are two precise analytic series

    Q_r(s)=sum_gamma sum_(k>=r) l_gamma exp(-s k l_gamma)
          =sum_(k>=r) D(ks),
    L_r(s)=sum_gamma sum_(k>=r) exp(-s k l_gamma)/k.

Both converge absolutely and locally uniformly for Re s>1/r: for sigma>1/r the first absolute sum is at most (1-exp(-sigma))^-1 sum_gamma l_gamma exp(-r sigma l_gamma), which converges; the second is bounded by the first since l_gamma>=1 and k>=1. Differentiation on this half-plane gives -L_r'=Q_r. The full Euler-log power register on this bank has a named tail analytic past the first r-1 power layers. This is the orbit analogue of the prime-power tail in Hecke/Poles.lean, with explicit cutoff for each layer. It is not a meromorphic extension of an unknown actual arithmetic determinant into the next half-plane.

The boundary is optimal for the stated abstract count. Put floor(exp(n)/n) distinct periods in [n,n+1), for n>=2. Then N(L)<=C exp(L)/L (sum the geometric shells, splitting at L/2 for the early lengths). At s=1/r the k=r term of Q_r has mass bounded below by a fixed positive constant in each shell: floor(exp(n)/n) * n exp(-(n+1)) is bounded away from zero. For L_r the shell lower bound is a constant times 1/(rn), also divergent. If desired choose periods successively Q-linearly independent in these open intervals, then the formal prime labels r*l_gamma are power-independent and the count bound on E_r is attained along L=r(n+1) up to constants. This sharp example uses only crossing-style counting and power independence, not the full geometric code or its prime equidistribution axiom. It cannot disprove a stronger conclusion from additional geometric hypotheses.

## 4. Why the positive period floor cannot be erased

The source's Crossings and sum_short control one selected power per orbit and total short-period weight. They do not by themselves control *all* powers from arbitrarily small periods. Work on the additive real flow, with l_j=2^-j for j>=1 and f(u)=max(1-|u|,0). For every finite set and selection of powers k_j, sum l_j f(k_j l_j-T)<=sum l_j<=1. Thus the one-power crossing inequality holds at all sufficiently large T, for any chosen m>0 and C=0, and the total short-period weight is finite.

But at every integer T>=2,

    l_j sum_(k>=1) f(k l_j-T)=1

exactly: with q=2^j, the sampled tent numerator has sum q^2 and the two weights divide by q^2. Therefore the first N short-period orbits contribute N to the unrestricted repeated-power sum. It diverges for every such T. A single choice per orbit stays bounded. All-power analyticity cannot be inferred from a length-weight bound when the lower period cutoff is removed. In particular, even a completely summed one-power crossing error can miss this different multiplicity register. This is an explicit model of those analytic axioms only; it does not assert the actual model has infinitely many small orbits. Exact replay of the tent numerator identity at T=2..15,j=1..12 gives 168 checks using integer arithmetic.

## 5. Cross-links and next audit

- [THM-1770 first-return atom isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): primitive versus composite charge words motivates explicitly removing named power layers before forming the tail. It does not force a primitive orbit for every prime.
- [THM-1020 reflection-fold independence](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md): exact two-slot collisions are decided by literal congruences; the power-witness injection here likewise requires the given equality, not empirical absence of correlation.
- [THM-1060 primitive Bonferroni failure family](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md): a failure of a certificate is not a failure of the intended conjecture. Our small-period counterexample targets a proposed inference from the one-power ledger, not the source's actual period>1 argument.
- Peer [conditional centering and physical unused clock](https://github.com/eliottcassidy2000/each-problem/commit/c5ac14230598d05aaf78b667ac46fcb4c23e0825) isolates information lost by substituting a coarse average for a marked resource. The one-power-per-orbit condition is another literal multiplicity guard.
- Next: Orbits/IndependentConditions full proof of sum_conditions_le, Orbits/Staircase and crossings_of_bezout; the actual geometric height/area inequality and the precise model assumptions carry the burden, not the now located analytic wrapper. Total repository coverage remains far from complete.
