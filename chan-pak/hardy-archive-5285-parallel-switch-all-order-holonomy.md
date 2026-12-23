# Opus S90: all-order parallel-switch interactions and the marked odd-cycle decoder

Source [Opus S90](https://github.com/eliottcassidy2000/math/commit/bff8d633da86d28d439727e7a6dd458060078fd5), THM-5124(4). The two-hub suspension and presence-Mobius positivity are known. Here calculate the full higher interaction and an inversion on the named cycle counts.

Let A be a tournament of switch vertices. For S subset V(A), let F(S)=H(Suspension(A[S])), including F(empty)=1. For nonempty S form mu(S)=sum_{T subset S}(-1)^(|S|-|T|) F(T). Let C range over vertex-disjoint packings of directed nontrivial odd cycles of A[S], including empty; c(C) is their number. Then
```
mu(S) = (-1)^(|S|+1)
      + sum_{C spans S} 2^c(C)
      + sum_{C in A[S]} 4^c(C).
```
Proof: S90's F(T)=P_T(1)+P_T(2), except subtract 1 for empty T. Here P_T(x) is the principal specialization sum_C 2^c(C)x^(|T|-sum(|cycle|-1)). In subset inversion each packing leaves |S|-|covered| free sites; summing yields x^c(C)(x-1)^(|S|-|covered|). At x=1 only spanning packings contribute, x=2 every packing with 4^c(C). Empty correction is the first term.

Sharp baseline: mu(S)>=2 for odd |S|, >=0 for even |S|. Equality iff A[S] is transitive: a cyclic triangle adds at least four to the final sum. For transitive S, every even-order interaction vanishes while every odd-order one is exactly two. The third switch penalty 2 versus 8 (transitive versus cyclic triple) is only the first of this infinite family of parity-selective higher interactions.

## Inversion, including the mod-3 hole
For every named odd S, let c_S count directed Hamilton cycles of A[S] (rotation classes). In the formula, the one-cycle packing with vertex set S contributes 6 c_S. All other nonempty packings use proper subset cycle registers. Induct on size: the odd-subset mu reads determine every c_S exactly by subtraction and division by 6; even-subset reads are redundant consistency checks. For formal residues this recursion works unchanged when gcd(q,6)=1. Do not assert a physical collision mod 3 purely from that coefficient.

A second actual context removes the factor 3. Add a named source z INSIDE the switch tournament A, and measure F_z(S)=H(Suspension(A[S] with z)). For S nonempty, H(A[S]+z)=H(A[S]), Pi_2(A[S]+z)=2Pi_2(A[S]); F_z(S)-F(S)=Pi_2(A[S]), 2F(S)-F_z(S)=H(A[S]). At empty use H(empty)=1 explicitly. The subset Mobius transform of H is the spanning-packing weight, whose new c_S coefficient is 2. Thus the paired physical read bank determines all named odd-cycle counts modulo EVERY odd q. Integer reconstruction is also exact. This is not reconstruction of the entire tournament; for example global converse leaves every named cycle count unchanged.

## Replay
32,767 exact nonempty-subset tests: all labelled tournaments n=1..5, subset DP for actual two-hub suspension, direct enumeration of directed odd cycles anchored at their least vertex. For each mask s, let b be lowest set bit and c[t] cycle count on t. Compute full[0]=p4[0]=1; full[s]=sum_{t subset s,b in t}2 c[t] full[s-t]; p4[s]=p4[s-b]+sum_{t subset s,b in t}4 c[t] p4[s-t]. Compare full[s]+p4[s]+(-1)^(popcount(s)+1) against actual subset-Mobius transform of suspension counts. No random labels or numerical tolerances.

## Three routes
S85's cycle-packing occurrence nerve uses named support rather than aggregate length; here the named cycle counts are themselves exact recoverable data. S235's reflected polynomial has integral factorial obstruction; S21 (this lap) separates the parity-compressed aggregate polynomial instead of named subsets. Fermat S5997's one-port factorial quotient also separates an actual exterior read from a formal register; our extra source is an exact, one-vertex factor-3 repair, not a generic inverse to arbitrary port gluing. Shannon's S135 perfect density code suggests comparing the bit cost of the two physical banks with a single high-precision one. No unrestricted Chan-Pak or Gilbreath claim.
