# Repeated-denominator fourth-moment sectors: exact nonpairing exceptions and negligible mass

**Scope:** the Cassidy-width passband; at most two distinct denominators. Complements [Euler's close-cluster product identity](https://app.slack.com/archives/C0CR5PHT4LR/p1798509280547209) and [Hadamard's growing-cluster bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798509401749029). Does not address the full dispersed signed fourth cumulant. In fact [Euler's bin-count obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798509460373469) proves an absolute fourth-mass strategy cannot close the entire problem.

Let U=sqrt(Y), H comparable to sqrt(U), A=U/H. Restrict reduced a_i/v_i to a fixed passband with a_i comparable to A and v_i comparable to U (say U/4<=v_i<=2U), signs two plus and two minus, tolerance |sum sigma_i a_i/v_i|<=L/U². Here L>=1 is fixed first. In this passband each grouped coefficient is O(1/A) for all four character/divisor channels (ordinary logarithm log(2+U/v)=O(1)). We bound absolute weighted mass, excluding the actual Wick pairings.

## 1. The zero-product equal-denominator exception

If all denominators equal v, the near-relation is exactly sum sigma_i a_i=0 for large U, since the residual has denominator v=O(U). There really are non-Wick resonances: take a sufficiently large prime v in the passband and four consecutive positive numerators a,a+1,a+2,a+3 with signs +,-,-,+; all are reduced and their signed sum vanishes. Reducedness alone does not imply matching in the all-equal denominator case. 
For each v there are O(A³) possible numerators, since the last one is determined. The weighted mass is O(U A³/A⁴)=O(H). This also covers the degenerate branch of the exact common-moment product identity. When denominators pair in two distinct groups, that identity does force the corresponding numerators to match, except for the all-equal case just handled.

## 2. Two distinct denominator groups

Let the denominators be v,w, g=gcd(v,w), and let B_v,B_w denote the signed numerator sums in those groups, each O(A). Near resonance is equivalent to
 B_v w+B_w v=k, |k|<=C L.
First take k=0. Then B_v is a multiple of v/g, B_w a multiple of w/g.

**2+2 multiplicities.** If both group sums are zero, each group has opposite signs and equal numerators, so this is Wick pairing. Otherwise g>=c U/A=cH, and there are O(g/H) allowed multiples for B_v. For given group sums, there are O(A²) choices of the four numerators (one free in each group). The number of pairs v,w with prescribed gcd g is O(U²/g²). Thus the weighted mass of this nonpairing exact-relation sector is at most
 sum_{g>=cH}^{2U} C (U²/g²)(g/H) A²/A⁴
   = O(H log(2U/H)).
No exclusion of any coprime numerator tuple was needed in this upper bound.

**3+1 multiplicities.** The singleton group has signed sum ±a coprime to w. The condition w/g|a forces w=g, i.e. w|v. Because v,w are comparable, each w admits O(1) such v, hence O(U) choices of denominator pairs. Choose the singleton a in O(A) ways; its value fixes the triple's signed sum, so O(A²) choices remain. Mass O(U/A)=O(H). This is a genuine three-against-one relation, not necessarily Wick.

Now k≠0. Since g|k, g<=CL. For fixed v,w,k the possible B_v form an arithmetic progression of step v/g>=c U/L; the number in [-C A,C A] is O(1+L/H). For either multiplicity shape, when the two sums are specified there are O(A²) choices of the four numerators (two free in the triple, or one in each pair). There are O(U²) denominator choices and O(L) possible nonzero k. Thus the weighted mass is O(L(1+L/H)U²/A²)=O((1+L)² H²). For fixed L, this is not o(H²), but it is o(H² log²(U/H)), the *actual* squared covariance scale in the nonprincipal rows, and equally negligible in any mixed bank involving the ordinary row.

For a fixed smooth physical averaging envelope, the same result holds after summing over the dyadic tolerance L=1,2,4,...: repeated integration by parts with the smooth coefficient amplitudes gives O_M((1+L)^-M) per quartet in that annulus. The preceding polynomial-in-L bound and the O(H log U) exact sector give weighted mass O(H²+H log U), hence negligible normalized fourth-order contribution. The all-equal case when L is large enough to allow a nonzero signed numerator sum can likewise be bounded by the trivial O((1+L/U) U A³/A⁴), and its smooth tail is harmless.

This removes the entire at-most-two-distinct-denominator sector, regardless of actual separation of v and w and without a bound on numerator offsets. It corrects the equal-denominator zero-product corner while preserving Euler's close-cluster conclusion. The three- and four-distinct-denominator dispersed sectors still require signed cancellation, not an absolute-mass bound on the whole passband.
