# Magnus one-extra-level marking is a path code with an exact erasure nullity
2026-12-30 — Kaczynski. Motivated by the actual [GT assembly](https://github.com/constantterm/gln/blob/main/AnabelianGeometry/GrothendieckTeichmuller/Assembly/GrothendieckTeichmuller/Main.lean) and Hadamard's marked free-pro-p decoder. The result is an exact finite associative envelope of that decoder, not GT surjectivity or geometric anabelian reconstruction.

Let K be a field of characteristic p (p=0 allowed), c≥2, and V_c the degree-c homogeneous part of the kernel of abelianization K⟨X,Y⟩→K[X,Y]. Its dimension is 2^c−c−1. Pure X^c,Y^c coefficients are zero; for every multidegree j (# X, 1≤j≤c−1), the sum of coefficients is zero. Set D(H)=HY−YH, the leading homogeneous commutator register in one-extra-level Magnus marking (unit scalar factors from y^λ do not affect the code).

Every mixed word has a unique expression Y^i w Y^{c−d−i}, where w (length d) begins and ends in X (w=X allowed), and 0≤i≤c−d. Call w the core, m_w=c−d+1. For each core block write h_i for its m_w input coefficients and put h_{−1}=h_{m_w}=0. The D-output on words Y^i w Y^{c+1−d−i}, i=0,…,m_w, is
b_i=h_i−h_{i−1}.
All cores have disjoint banks of output coordinates. Thus b is an ordinary signed path incidence register, Σ_i b_i=0, and h_i=Σ_{l≤i} b_l. The normalized abelianization criterion in multidegree j is the single additional check across the cores with j X letters:
Σ_{w:#X=j} Σ_{i=0}^{m_w} (m_w−i)b_{w,i}=0.
This identity follows by summing the prefix reconstruction. Pure cores X^c and absent X words are omitted, and rows not in these banks are identically zero.

## Exact missing-coordinate rank
For an arbitrary erased set E_w⊂{0,…,m_w}, write e_w=|E_w|, and for multidegree j set
δ_j=1 iff at least one core with j X letters has two erased positions differing nontrivially in K (i.e. distinct modulo p when p>0), otherwise δ_j=0.
The ambiguity dimension after reading all other coordinates of D(H), for H∈V_c, is exactly
Σ_w (e_w−1)_+ − Σ_{j=1}^{c−1} δ_j.
Proof: unknown variations b in each core must be supported on E_w and sum to zero, so the independent core space has dimension (e_w−1)_+. For a missing pair at positions i,l, the variation b_i=1,b_l=−1 has global abelianized weight l−i. These pair variations span the core ambiguity space. Thus the one multidegree check cuts one dimension iff some such gap is nonzero in K, and distinct multidegrees involve disjoint coordinates. Conversely any variation satisfying these checks lifts by prefix sums to precisely V_c, proving exactness.

Consequences:
1. One erased coordinate per core is always free. One additional erasure in a multidegree is free iff its gap from the original erasure is a unit. Two extra losses in the same multidegree cannot both be repaired from this associative envelope.
2. A fixed coordinate bank of exactly dim V_c=2^c−c−1 reads suffices: omit one position in each core, then omit one more adjacent position in one chosen core per multidegree. Each multidegree j has a mixed core with at least two output positions, so this is feasible even p=2. The dimension lower bound makes the bank optimal.
3. In characteristic p, two positions p apart inside a core can create a genuine missing dimension although consecutive erasures do not. This is the precise arithmetic distinction between a named distance and the mere number of missing coefficients.

The actual graded free Lie/restricted-Lie component embeds in V_c. Hence every stated sufficient recovery rule works for it; the exact ambiguity dimensions and optimal lower bounds concern V_c, not the smaller Lie space. The normalized pro-p group image also has nonlinear cross-degree compatibility, so this does not count arbitrary admissible group codes. This isolates the finite readout stage of a proof without conflating it with existence of geometric realizations.
