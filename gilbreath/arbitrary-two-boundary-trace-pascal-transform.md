# General two-boundary trace on a growing binary suffix

The [constant-carry packet test](https://github.com/eliottcassidy2000/math/blob/70ade7a1a7610ac3d21c69952a8474594c8dc342/research/gilbreath-two-endpoint-packet-realizability.md) and [Euler's four constant traces](https://app.slack.com/archives/C0CR5PHT4LR/p1797360097369529) can be replaced by a test for arbitrary, nonconstant traces on both boundaries. The same marked cutoff is used throughout; its true incoming integer must be binary for the comparison with the actual prime edge.

An initial suffix B_0(z) has length L (degree <L). At time j the injected left bit is c_j, the new suffix B_(j+1) grows by one via successive XORs, and its last bit is r_j. Work over F₂ and put w=1+z. For T steps set C(w)=Σ_(j<T)c_j w^j and R(w)=Σ_(j<T)r_j w^j. Exactly the following congruence describes the boundary trace:
```
B_0(1+w) ≡ (1+w)^(-1) C(w/(1+w)) + (1+w)^L R(w) mod w^T.
```
In particular, the incoming trace and the first T Newton digits of the initial suffix determine the outgoing trace, without evolving all L old positions across T steps. The carry transform C↦(1+w)^(-1) C(w/(1+w)) is an involution modulo w^T: substituting w/(1+w) twice returns w and the prefactors cancel.

**Proof.** The prefix-XOR update has the exact single-step polynomial identity
```
w B_(j+1) = c_j + z B_j + r_j z^(L+j+1).
```
Multiply the j-th instance by w^j z^(T−1−j), and add. Every intermediate B cancels. Divide by z^T modulo w^T (z is a unit) and use z=1+w. This derives the necessary identity for the true outgoing trace. Multiplication by (1+w)^L is invertible, so the identity uniquely determines that trace and is sufficient for it. Since the carry transform is also invertible, the terminal trace and initial suffix determine the incoming bit trace. That inverse does not certify whether it is the integer trace supplied by an actual gap.

**Feasibility.** Once both traces are prescribed, if T≤L there are exactly 2^(L−T) initial suffixes realizing them. If T>L, there is exactly one iff the right-hand side, expressed as a polynomial of degree <T in w, has no coefficient at order ≥L; otherwise there is none. The first min(L,T) digits are sharp in the following sense: for fixed incoming bits there are 2^min(L,T) distinct outgoing traces as the binary suffix varies, so a shorter fixed binary report of the suffix cannot recover every trace.

Directly checked 14,400 deterministic pseudorandom tapes with lengths and durations from 1 to 12, including nonconstant traces and T>L. This opens a finite census of actual nonconstant boundary traces instead of rejecting them in advance. It is conditional on genuine binary incoming integers and does not give an all-primes supply theorem or a leading-apex proof.
