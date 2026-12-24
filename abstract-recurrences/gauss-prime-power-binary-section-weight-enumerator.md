# Binary section subalphabet: exact repeated-root weight enumerator at every depth

Source [all-prime-power pointwise section count](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_prime_power_pointwise_section_count/README.md) credits Euler's prime-power degree shift; our preceding all-period extension is an independent weighted group-ring proof of that archived theorem. Here we address a strictly smaller alphabet, not all F_p, and give an exact weight-enumerator formula for binary sections {0,b}, b a p-unit (scale to {0,1}), independent of precision.

Let P=p^k, N=P/p, phi=P-N, and write the input index i=u+Nv, with 0<=u<N,0<=v<p. On a period-P word reduced modulo p, Lucas gives
 binom(u+Nv, j+N r) = binom(u,j) binom(v,r) mod p for j<N.
Thus write a function on the digit grid as sum_(r=0)^(p-1) h_r(u) binom(v,r), where h_r has a unique Newton expansion on the N-period grid. Degree below (p-1)N forbids the last high-digit coefficient h_(p-1).

For a binary-valued function, that last coefficient equals the number of ones in its v-column modulo p, since Delta^(p-1) at 0 is the sum of all p values. It is zero exactly when the column is constant, and then the whole word descends to period N if every column is constant. Consequently any binary word of exact period P has reduced degree >=(p-1)N. Let delta=(p-1)N+s, 0<=s<N. This degree bound is equivalent to requiring only that the column-count residues c(u)=h_(p-1)(u) lie in the usual length-N cyclic repeated-root code C_s=ker Delta^(s+1). All lower high-digit rows are unrestricted in Newton degree. Define
 W(0)=2, W(c)=binom(p,c) for 1<=c<p (least positive representative).
The weight counts binary columns: c=0 gives the two constant columns, while c nonzero specifies exactly c ones.

**Exact formula.** The number of anchored binary words f(0)=0 of period dividing P with reduced degree <=phi+s is
 B(P,s)= (1/2) sum_(c in C_s) prod_(u=0)^(N-1) W(c(u)).
For each residue word c, the product counts all binary columns independently, and complementing the entire binary function is a fixed-point-free involution preserving the degree and switching the anchor from 0 to 1. This proves the factor 1/2 even if individual c fibers do not split equally. For exact period P subtract the all-constant-column bank 2^(N-1), contained in every C_s through c=0. For high precision p^e the degree threshold for an exact period-P word is delta+(e-1)phi by the source's degree shift (equivalently the top-band reduction in our preceding proof). Hence at absolute degree e*phi+s the same B(P,s) applies. The period choice is the largest P with e*phi<=d; if none, only the constant zero word. Smaller-period words are included since their saturation degree is smaller than the next fresh threshold.

**Closed rungs.** At s=0 the code C_s consists of constant c, so
 B(P,0)= (2^N + sum_(c=1)^(p-1) binom(p,c)^N)/2.
At s=N-1 every c-word is allowed, so B=2^(P-1).
At s=N-2 (N>=2) the code condition is sum_u c(u)=0, by cyclic Newton difference of order N-1. It is exactly a root filter on total binary weight, hence
 B(P,N-2)= (1/(2p)) sum_(j=0)^(p-1) (1+exp(2pi i j/p))^P
          = (1/2) sum_(m=0, p|m)^P binom(P,m).
For p=3 the middle rungs simplify further:
 B(P,s)= (1/2) sum_(c in C_s) 2^(#zeros(c)) 3^(#nonzeros(c));
 B(P,0)=2^(N-1)+3^N,
 B(P,N-2)=(2^(P-1)-1)/3,
 and primitive entry count at s=0 is exactly 3^N (not just a degree threshold). The penultimate formula uses 1+zeta=e^(i pi/3), P=3^k, so the two nontrivial terms sum to -2. These are a weighted code enumerator, not a claim that allowed words are a linear code after restricting values to binary.

Exact controls can enumerate all binary anchored words for P=3,9,5, and compare the count at each s to the independent code sum over all p^N residue words (filter Delta^(s+1)=0). The argument supplies arbitrary period and precision. A larger arbitrary subset of representatives lacks the binary top-coefficient=weight property; that is a separate problem.

Three archive bridges: [Pisano ramified attachment](https://github.com/eliottcassidy2000/math/commit/94f5716c76a1056590bd70acd8cefc15f41654f2), [997 second digit](https://github.com/eliottcassidy2000/math/commit/0b533933b35e4c00b87fdfa3bfcad12170294271), [Lucas/Catalan residues](https://github.com/eliottcassidy2000/math/commit/a67038bf27d23f2c65f3e8ef87e4ec8084c3d5e8). Cauchy's [component tilted root ledger](https://github.com/eliottcassidy2000/each-problem/commit/93f679ccbafa2a4d9514158746e7f10b21db2006) likewise uses an actual weight enumerator; our codeword dependence comes from requiring the highest column residues to satisfy a repeated-root code, so the independent Bernoulli conclusion there does not transfer. No conclusion on pi or other conjectures.
