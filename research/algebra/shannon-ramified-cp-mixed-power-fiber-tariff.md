# Full fixed-augmentation mixed-power fiber counts on C_p

Extends [Heraclitus's C_p cubic gluing tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798796925005549), [Riemann's mixed unit theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f28ca003fe32af7c954e7daa7ebf99f16058573) and Gauss's [general unit split](https://github.com/eliottcassidy2000/each-problem/commit/f0aef81bce85f53085536e8856506d68af5e22da). This is for coherent characters on C_p, not scalar automorphic poles.

Let p be odd, a>b>=0, A=a+b, D=a-b, e=p−1, f=e/2, E>=1, L=eE+1. Fix exact augmentation n in Z_p. The actual pullback Z_p[C_p] ≅ {(n,v) in Z_p × O : n≡v mod π}, O=Z_p[ζ_p], π=ζ_p−1, gives the input parameter v modulo π^L when n is fixed (the kernel of augmentation evaluates to πO). Tensor map T=F^a(F*)^b gives exact output augmentation n^A. Thus compare upper output components modulo π^L, not merely modulo π^(eE).

For any nonempty visible output fiber, u=v_π(v) is forced by upper output valuation Au<L. Put R=L−Au, m_+=v_p(A), m_−=v_p(D), α=ceil(R/2)−1, β=max(0,floor(R/2)−1). Then its exact cardinality is
`g · p^[(A−1)u + min(f m_+,α) + min(f m_−,β) + 1_{R>=2 and m_−>=1}]`,
where g=gcd(A,p−1) for p|n, and g=1 for p∤n.
If upper output is zero and p|n, the fiber size is p^(L−ceil(L/A)); if p∤n it cannot occur.

## Proof
Write v=π^u V with V unit. On ratios of normalized inputs, involution cancels the common π factors, leaving r^a(r*)^b=1 mod π^R. The input unit V is known modulo π^(L−u). Thus each modular ratio has p^((A−1)u) arbitrary extra lifts. If u=0, n is a unit and its residue pins ratio mod π to one; if u>0, n divisible by p and the residue ratio may be any A-th root in F_p^×, explaining g. Every residue root lifts as Teichmüller root with involution fixed.

The principal group 1+πO splits uniquely via half-powers into symmetric units and antiunitary units (odd p; lifting or pro-p square-map inversion). On symmetric units the ratio equation is the A-th power, on antiunitary the D-th power. Congruence modulo π^R respects the splitting.

Symmetric principal units are exactly 1+π_+ O^+ with fixed field O^+, uniformizer π_+ of valuation two in O. Absolute ramification e/2=f<p−1, so log/exp identify the full principal symmetric group with π_+O^+. The lattice contains exactly α residue digits modulo π^R and multiplication by A shifts by f m_+ symmetric digits. Kernel size p^min(f m_+,α).

Antiunitary principal units split as μ_p × exp((π²O)^−). Indeed ζ_p generates U_1/U_2 of order p, is antiunitary, and U_2 admits convergent inverse log/exp because 2/(p−1)>1/(p−1). The antisymmetric additive lattice has valuation levels odd >=3: take ζ_p−ζ_p^−1, of valuation one, times the fixed field, then restrict to π²O. Hence there are β residue digits below R, with kernel p^min(f m_−,β). Torsion μ_p survives iff R>=2 and its D-power is killed iff p|D, giving the additional single factor p. These kernels are independent. For R=1 there are no principal digits. The zero-output count follows directly from Au>=L. This proves all precisions and all mixed powers in the stated range, including ramified nonunit factors. It does not assert occurrence of arbitrary proposed visible outputs or higher cyclic p-power fibers.

## Exact direct replay
1,759,156 input residues across 84 cases: p=3,E=1..4; p=5,7,E=1; a,b in (2,1),(4,1),(5,2),(3,0),(9,0),(7,2),(6,3), n=0,1. Enumerate fixed augmentation residue arrays, compute actual cyclic convolution for tensor outputs, group by the full coefficient word, compare fiber sizes. To obtain u independently, evaluate F(1+π) and reduce π^(p−1) via π^(p−1)=−Σ_{j=0}^{p−2}binom(p,j+1)π^j. The valuation is min_j((p−1)v_p(c_j)+j) since these terms have distinct valuations modulo e. All observed fibers agree exactly.

Archive lenses: [Frobenius-collapsed torsion](https://github.com/eliottcassidy2000/math/commit/7c7a6df6b04f6f74b2b6397bcfe93b4d90eeba65) explains the exceptional persistent antiunitary μ_p; [reflection parity split](https://github.com/eliottcassidy2000/math/commit/68d6c81a4d1c0ca6cc0660e99e9bc63d96fee772) separates the even and odd log lattices; [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) keeps the extra conductor digit. For C_(p^k), k>1, the lower input may vary along its own tensor fiber, so this calculation alone cannot multiply layer counts.
