# S220: even a pushdown witness selector is necessarily sparse

[Archived finite-state selector theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session220_binary_envelopes_and_selectors_20261107/selectors/PROOF.md) proves bounded runs for finite rational relations. We strengthen it from finite-state to context-free selectors. This is a scoped theorem about literal binary witnesses, not a statement about output support alone.

Let g(0)=1, g(2u+1)=g(u), g(2u)=g(u)+u+(u mod 2); e(v)=1-v mod2; F_y(v)=a_y g(v)-b_y e(v)+c_y(v+1) for a fixed finite bank Y with a_y,c_y>0. Let L be a context-free language over a finite paired alphabet. Each letter emits 0,1 or the empty string on each tape (fixed finite binary strings would also work). For every word of L, its two integer readings must obey N=F_y(v) for some y in Y, not necessarily a reported label. Leading zeros are permitted. Then **a single constant R_L bounds the number of runs in every input witness, even with the full pushdown stack**. Hence at most O((log(X+2))^(R_L+1)) distinct selected outputs 1≤N≤X.

The proof is independent of determinism, synchrony and uniqueness. It also applies to pushdown transducers whose accepting paths are encoded by such a context-free language. It does not apply to unrestricted multi-stack computation, arithmetic registers, output-only languages, or nonrational decoding of witness digits.

## 1. Two simultaneously pumped regions cannot hide the drift

Consider a useful grammar context A⇒* U A V with U,V terminal words. Pumping gives successful words W U^m Z V^m T for all m≥1, for fixed terminal words W,Z,T supplied by a surrounding successful derivation. On the input tape denote the projections of U,V by u,v. They may be empty.

For any fixed nonempty binary period w, B=2^|w|, r=value(w), the exact archived increment after stable incoming parity is g(Bn+r)-g(n)=C n+K. Write D_w=K-Cr/(B-1). The archive shows D_w>0 for mixed w. For monochromatic w, D_w=0: w=all ones adds zero; w=all zeros has r=0 and K=0 at stable incoming parity zero. For the empty period take zero drift and no effect.

Summing the increment for m periods, starting with n, gives

    g(value(n w^m)) = g(n) + C(n+r/(B-1))(B^m-1)/(B-1) + mD_w + E,

where E is a bounded constant correcting the possible initial incoming parity (it is the mismatch of incoming parity with the period's final bit if the first bit is zero, otherwise 0). This equality holds even when the prefix n depends on m, provided its incoming parity is constant for m≥1. All fixed suffix appends have an affine-in-prefix increment in g, with constant parity correction. Every tape prefix occurring in W U^m Z V^m T has a stable final bit for m≥1, allowing the empty prefixes to have parity 0.

Consequently the input integer itself, and the output integer on the other tape, are each finite linear combinations of constant and real exponential sequences beta^m; beta are powers of two, not necessarily equal on the two tapes. On the input,

    g(input_m) = sum_beta A_beta beta^m + (D_u+D_v)m + E0,

where beta>1, and D_u+D_v≥0 with strict inequality if either period is mixed. The first period's drift is retained additively, because the later update has coefficient one on the previous g register. Products of powers of two from prefix terms give only exponential sequences, not a second linear term of opposite sign. In particular (even if bank labels vary) the difference F_y(input_m)-output_m has an exponential-polynomial part plus linear coefficient a_y(D_u+D_v). If this is positive, for each y equality can hold only finitely often: remove zero exponential coefficients and take the largest surviving base, or else use the nonzero affine slope. A finite union cannot cover all m.

Therefore every successful grammar recursion has both input-side pumping regions individually monochromatic or empty. This is stronger than a pumping lemma assertion about one selected factorization: it holds for **every useful recursive terminal context**, regardless of grammar depth or chosen surrounding successful derivation. No assumption that u and v have equal lengths or the same color is made.

## 2. From the context property to a uniform bounded-run theorem

Trim the grammar to productive, reachable nonterminals. Its finite dependency graph has strongly connected components (SCCs), ordered by their condensation DAG. For each production and each distinguished child B in the same SCC as its parent A, expand *all other symbols* of the production to any terminal strings, obtaining a one-step context A⇒* l B r with l,r terminal words. Any finite chain of such contexts gives terminal contexts around its final distinguished nonterminal. Because the SCC is strongly connected, each chain can be closed into an A⇒* l' A r' recursion, using arbitrary productive terminal expansions of off-path siblings.

Within an SCC every such left projection must be monochromatic (or empty), and moreover all nonempty left projections must have the SAME bit. Otherwise take the two internal steps with opposite left bits, use the SCC connecting paths to visit both and to close, and concatenate their left contexts; the resulting recursion has a mixed left period, forbidden by Section 1. The identical argument for right contexts uses reverse order of concatenation and proves a common right bit. The right bit may differ from the left bit; this allows genuine nested stack structure. This argument applies even to a production containing several children in the SCC, since the nondistinguished siblings may be expanded to arbitrary terminal words; their projected context must satisfy the same restriction.

Now induct upward from sink SCCs. For a finite parse tree rooted in component C, follow a distinguished spine down through any same-SCC child until the first node with no such child. All projected terminal strings to the left of the spine combine into one monochromatic run, all to the right into at most one other. At the final production, all nonterminal children lie strictly below C, so their runs have a uniform bound by induction; terminal symbols have bounded run count because the finite alphabet and production lengths are bounded. More explicitly, if M bounds the number of symbols in a production and J bounds the number of runs in any single terminal symbol's emission, the bound R_C=2+M max(J,max_{D<C}R_D) suffices, using 0 for an empty lower maximum. Thus every derivation from any useful start has bounded runs. This proves the claim without treating a pushdown stack as merely another finite-state register.

## 3. Sparsity

For each bank label, F_y(v)≥c_y(v+1)+a_y−b_y. Hence valid N≤X implies v=O_Y(X). Removing leading zeros can only decrease the number of runs. The number of ordinary length-l binary words with at most R runs is ≤2 sum_{j=1}^R binom(l−1,j−1). Sum over l≤O(log X) and over the fixed bank labels; add the zero witness. This yields the advertised polylogarithmic bound (indeed exponent R suffices for a positive integer R). It rules out context-free literal witness selection on any positive-density set.

## 4. Exact two-region checks

For words w,z of lengths 1..5, all 3,844 ordered pairs, compute g for input 101 w^m 00 z^m 10. If E denotes unit shift in m, apply (E−1) prod_{beta}(E−beta) at m=1, where beta are the distinct values 2^|w|,2^|z|,2^(|w|+|z|). Exact integer/rational results equal (D_w+D_z) prod_beta(1−beta) in every case. These are checks of the analytic drift identity; the grammar theorem is proved by SCC induction.

```python
from fractions import Fraction as F
def g(s):
    v,G,p=0,1,0
    for b in map(int,s):
        if not b:G+=v+p
        v=2*v+b;p=b
    return G
def D(w):
    B=2**len(w); r=int(w,2)
    n=1 if w[-1]=='1' else 2
    inc=lambda n:g(bin(n)[2:]+w)-g(bin(n)[2:])
    C=F(inc(n+2)-inc(n),2)
    return inc(n)-C*n-C*F(r,B-1)
W=[f'{i:0{k}b}' for k in range(1,6) for i in range(2**k)]
for w in W:
    for z in W:
        roots=set((2**len(w),2**len(z),2**(len(w)+len(z))))
        a=[g('101'+w*m+'00'+z*m+'10') for m in range(1,len(roots)+3)]
        rhs=D(w)+D(z)
        for b in roots:rhs*=1-b
        for b in [1]+list(roots):a=[y-b*x for x,y in zip(a,a[1:])]
        assert a==[rhs]
```

## Cross-links

- [S43b path-reversal palindrome](https://github.com/eliottcassidy2000/math/commit/30f86e7df25c0101cb4d227838fc8b1741e62ee3): reversing one path is not reversing both typed interfaces. Here paired pumping may retain binary mirror structure, yet both mixed regions add positive debt.
- [S80 Kaczmarz / Blaschke witnesses](https://github.com/eliottcassidy2000/math/commit/aca89f21ccae1e6c91b3b028c9ee4467c42680f2): constructive witness search versus recognition; this proves a genuine limitation on a witness-search architecture, not on the existence of a witness.
- [S128c94 defect-cage conjunction](https://github.com/eliottcassidy2000/math/commit/3ae486d350bd7acc20274f19877bf4319feb0701): the unsettled arithmetic lift needs retained defect, analogous here to the unavoidable growing integer drift.
- [S217 nonadjacent Walsh residual](https://github.com/eliottcassidy2000/each-problem/commit/a5b4a0a438f97ab73f71e4c50c646da6e640afa5) gives a different quantitative obstruction at near-critical runs. This theorem derives a uniform run bound directly from grammar structure and mixed-period drift.
- [S325 exact 1/00 typed SCC read](https://github.com/eliottcassidy2000/each-problem/commit/0daacb388593d30ca517ccdc675de2f55a5c8241) is a positive contrast: a special carry-free binary relation admits a literal word recovery, whereas the F2 join bank carries a genuinely nonregular quadratic correction.
