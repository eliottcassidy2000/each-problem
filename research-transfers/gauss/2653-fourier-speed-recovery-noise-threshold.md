# Transfer 2653 — Fourier speed multiset recovery with a height-independent noise threshold

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46140, S206 comprehensive lens map. Give a literal bridge between the harmonic lens and the inverse scalar owner time trace of transfer 2650. This uses the Fourier transform of the *count* rather than uncovered mass alone.

Let C(t)=sum_v m_v 1[||vt||<=1/N] for finite positive-integer speed multiset with support <=B, N>=3. Define a(j)=sin(2πj/N)/(π j) for j>=1. The k-th Fourier coefficient (k>0) of a single speed v is zero unless v|k, by dividing [0,1] into v equal periods; when v|k, change variables and integrate over [-1/N,1/N] to obtain a(k/v). Hence
    C_hat(k)=sum_{v|k} m_v a(k/v).
This is the Dirichlet convolution of the multiplicity vector and a. Since a(1)=sin(2π/N)/π>0, its triangular inverse is exact:
    m_k=(C_hat(k)-sum_{v|k,v<k} m_v a(k/v))/a(1).
First B Fourier coefficients suffice; if total cardinality is known, B-1 coefficients suffice and m_B is the remaining count. All real parts are sufficient (C is even). The conclusion is about the full Fourier data, not just entropy or unsigned magnitudes.

## Uniform noise theorem

Suppose each measured real coefficient differs from truth by at most epsilon<a(1)/2. Proceed in increasing order of k, subtract **already rounded exact integer multiplicities**, divide by a(1), and round to nearest integer. By induction every recovered m_k is exact. There is no accumulation of floating error in this mathematical model; practical numerics must evaluate the trigonometric subtraction within the same spare margin. The tolerated coefficient noise is independent of B and total cardinality: at N=14 it is sin(π/7)/(2π). This is sharper than a bound on a continuous linear inverse, because intermediate integrality is used.

Threshold sharp even for same total cardinality and speed bound B>=3: take singleton multisets {B-1} and {B}. For k<=B, only their own fundamental coefficients are present (as 2(B-1)>B for B>=3); thus the infinity distance of the coefficient vectors is a(1). The midpoint of these vectors is a valid adversarial observation with error a(1)/2 for either. Common multisets may be adjoined without changing the difference. Even if an actual maximum B must be present, take B>=5, compare {B,B-1} and {B,B-2} (both B-2>B/2) and same argument applies. No uniform guarantee at the midpoint.

This bridges arithmetic (divisor incidence), harmonic (first B Fourier coefficients), topology (the ordered owner time signal), and resource budget (constant coefficient precision) exactly. It echoes [Euler's dimension-optimal physical skew bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798444572443879): the literal response is recoverable through the right linear coordinates, but integer constraints can yield stronger stability than arbitrary continuous data. None of these inverse theorems guarantees a zero of C(t). The next issue is whether significantly fewer selected Fourier modes suffice for sparse primitive speed sets without reconstructing all B slots.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6fe3cc730ce8e331ed3212c5ea83d12aee66880b — Blue classes versus whole class: invert the marked signal before forgetting it.
- https://github.com/eliottcassidy2000/math/commit/1414bf89fdae5ccfcd9fb1d09018dcbb2559766f — Codec work: exact integer recovery is a different criterion from a small average error.
- https://github.com/eliottcassidy2000/math/commit/73fa09fb1ec603230163d6b511be2f53e6f684e1 — Claim A and GS specialization: distinguish formal coefficient identities from physical evaluations.
