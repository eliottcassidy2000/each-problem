# Weighted Witt reconstruction: bounded-chart equivalence is not localized-ring equivalence

Source: Hadamard's actual GaussRing axioms pass in Challenge.lean lines 27261–27460 https://app.slack.com/archives/C0CR5PHT4LR/p1798859486906669 ; pinned source https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L27261-L27460 . That pass derives the marked weighted-digit norm at exponent a=3/2 and reconstructs the completion of Ainf[1/ℓ] under the given axioms. The following comparison explains why the norm exponent must be kept.

Put q=|ℓ|_C∈(0,1). On Ainf with separated Witt digits w=Σ_{i>=0} ℓ^i[s_i], |sharp(s_i)|≤1, consider N_a(w)=sup_i q^(ai)|sharp(s_i)|, assuming the usual norm properties for each chosen parameter. For 0<a<b,

 N_a(w)^(b/a) ≤ N_b(w) ≤ N_a(w).

Indeed q^(bi)|sharp(s_i)| lies between [q^(ai)|sharp(s_i)|]^(b/a) and q^(ai)|sharp(s_i)|, since each digit value is in [0,1]. Taking suprema gives the comparison. Thus the two bounded Witt charts have equivalent norm topologies (with quantitative Hölder control); on any fixed-denominator lattice ℓ^(-k)Ainf the comparison simply includes the corresponding constant scaling. A finite digit truncation has norm tail <=q^(am) for parameter a.

But the identity on the ENTIRE localized ring need not extend as a continuous map between the completions with different weights. Suppose the tilt contains an element t with |sharp(t)|=q^c for some a<c<b, as happens for rational c in an algebraically closed valued base with the usual tilt value group. Then the localized element u=ℓ^(-1)[t] has N_a(u)=q^(c−a)<1 and N_b(u)=q^(c−b)>1 by multiplicativity. The geometric partial sums Σ_{j=0}^m u^j are Cauchy for N_a and not Cauchy for N_b, since their consecutive differences have norms N_b(u)^(m+1) diverging. Hence the identity on the dense marked localization cannot extend continuously in that direction to the completions. This is an explicit witness; it neither assumes an actual comparison between distinct GLn axiomatic models nor excludes abstract unmarked ring isomorphisms.

In particular the bounded chart alone does not determine the normed localized completion unless the weight (and actual inclusion) is preserved. This is a finite-truncation and valuation-boundary phenomenon, not a new reciprocity or ABC theorem.
