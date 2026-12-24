# Exact integral complement-padding readout (S235)

Source [S235 PB4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session235_arc_pair_models_20261109/theory/PROOFS.md): complement-reverse Hamilton count is the alternating factorial sum of directed spanning linear forests. New: universal factorial Smith diagonal and a sharp finite read bank for all such complements, not merely parity.

Let A be any loopless digraph on n>=1 names, f_c the number of spanning directed linear forests with c unordered path components. Add t isolated vertices, then complement-reverse. Since the isolates contribute exactly t singleton components on the source side, the observed literal Hamilton count is
h_t=sum_(c=1)^n (-1)^(n-c) (t+c)! f_c.
The complement of the isolates has all reciprocal external pairs, so this is a genuine graph construction, not a formal polynomial evaluation. Put x_j=(-1)^(n-1-j) f_(j+1), j=0,...,n-1. The read matrix rows t>=0, columns j are A_(t,j)=(t+j+1)!.

## Exact Smith form

For j>=0 choose the monic integer polynomial
P_j(X)=sum_(i=0)^j (-1)^(j-i) (j!/i!) binom(j+1,j-i) X^i
= (-1)^j X^-1 exp(X) d^j/dX^j [ exp(-X) X^(j+1) ].
The polynomial change matrix C (columns coefficients of P_j) is integral upper triangular with diagonal1. The factorial moment is
(A C)_(t,j)=integral_0^infty X^(t+1) P_j(X)e^-X dX
= (t)_j (t+1)! for t>=j, else 0.
Indeed use the displayed Rodrigues formula, integrate by parts j times, boundary terms vanish both at zero (the factor X^(j+1) and its derivatives), and infinity; the remaining derivative of X^t is (t)_j X^(t-j). This identity needs no orthogonality theorem.

Set D_j=j!(j+1)!; then
(A C)_(t,j)=binom(t,j) ((t+1)!/(j+1)!) D_j for t>=j.
The quotient is integral and for first n rows lower unitriangular. Thus raw read matrix 0<=t<n has exact Smith factors
**j!(j+1)!, j=0,...,n-1**, with each dividing the next: 1,2,12,144,2880,...
Moreover EVERY later raw read is an integral linear combination of those n rows: after multiplying by C, its row is in Z^n diag(D), and the first n rows generate precisely that lattice. So no additional isolates, however many, can remove an integral congruence ambiguity. Over mod p^a the number of observable coordinates is precisely #{j<n: v_p(j!)+v_p((j+1)!)<a}, with exact individual residual precision. This is a universal statement for the formal forest-coordinate lattice; do not assume every lattice element is physically realizable.

If one instead normalizes the observed count by (t+1)!, the same column transform gives (t)_j=binom(t,j) j!, and the Smith factors of this **integer-normalized** read bank are 0!,1!,..., (n-1)!. With exact integer counts this normalization is legal: each term is divisible by (t+1)!. It is NOT possible in general to divide a raw answer known only modulo p^a. The resource difference is thus exactly one additional factorial layer. For either bank the first n rows suffice; use consecutive first k for the nonzero factors modulo p^a because all later columns vanish at that precision and the leading principal triangular block is unimodular.

Exact arithmetic controls: 820 direct factorial moment identities for j=0..19,t=0..40, using explicit integral coefficients, zero discrepancies. This extends Berge parity to an all-order named resource limitation, not a new proof of Redei or a statement about the unrestricted tournament spectrum.

Historical roots: S235 complement-reverse parity, S228 prime-power carry precision, S226 integral graft observation lattice. Cauchy's central-factorial context ideal and Heraclitus's odd/even exceptional recovery law are complementary: here the exact loss is the Smith diagonal of literal isolated padding, not a formal field-equality inference. 
