# Kind-Pasteur S15: exact three-component CRT mixture for two-root-change local factors

Source [THM-4916 full proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/root_change_local_factors_20261107/PROOF.md). The source gives single-prime local factors and reports nonmultiplicativity at mod15. We identify the entire joint law at every fixed squarefree odd modulus: a mixture of THREE product distributions with one shared, three-valued phase.

Let K be a set of distinct odd primes. Sample a word of n O/Z letters and exactly two J letters uniformly among all bit strings and placements. Let F be the terminal readout. In the letter-count limit n→∞ define
```
c_p=(p-1)/p^3, A_p=1/p+(p-1)^2/p^4,
P_p(0|z)=A_p+c_p z,
P_p(r!=0|z)=(1-A_p-c_p z)/(p-1).
Pr(z=-1,0,+1)=(1,6,9)/16.
```
Then for every prescribed CRT tuple r_p,
```
Pr(F=r_p mod p for all p∈K)
 = sum_(z=-1,0,1) Pr(z) product_(p∈K) P_p(r_p|z) + o(1).
```
This also applies to the at-most-two-J model because lower-J words have vanishing relative mass, as in the source. The marginal mean z is 1/2 and variance 3/8, reproducing exactly the source's single-prime factors. In particular for distinct odd primes p,q,
```
Cov(1[p|F],1[q|F]) -> (3/8)c_p c_q.
```
The nonmultiplicativity is positive, explicitly small, and not a fitting artifact. Mod15 it gives exactly covariance 1/1125 and the four joint/product ratios 1.0087650954, 0.9972077439, 0.9936592927, 1.0020199300, in agreement with the source's rounded numerical figures.

**Joint-mixing lemma, proof.** In a long O/Z block, after its first bit E=b*d with b the last bit. On a prime where d!=0 normalize (u,v)=(U/d,D/d). In the b=0 section appending O or ZO gives permutations A=(2u,v), B=(4u-2,v+u). On a prime where d=0,U!=0, retain w=D/U; those same blocks give A(w)=w/2 and B(w)=(w+1)/4, since E=0 after the first letter. Absolute U on that component remains nonzero and can be ignored when computing zero tests. On frozen primes d=U=0 the first letter fixes D, as in the source.

On the product section across all nonfrozen primes, inverses of A,B are positive powers of finite permutations. Put C=B A^(-2), so on active coordinates C(u,v)=(u-2,v+u/4), and on d=0 coordinates C(w)=w+1/4. Every shift in the u and w coordinates is a unit. By CRT powers of C can adjust these coordinates to any desired tuple (independent across different primes). The second permutation D=C^(-2) A C A^(-1) fixes each active u and shifts v by 1/2-3u/8; on d=0 slots it is a translation by -3/8. Move every active u to zero by C, then use powers of D divisible by the product of the inactive primes to adjust the active v values independently by units 1/2 via CRT. Finally a power of C gives any desired u and w values, with the predictable shifts of v precompensated. This proves transitivity of the b=0 section. The b=1 section is reached via appending Z, an invertible map for each fixed starting bit; from it O reaches the b=0 section. Every transition has two predecessors on the retained direct-product space (one for each starting bit), hence uniform stationary law. There is a self-loop at active u=0, all w=0, b=0 under O, so the chain is primitive. Conditioning on either fixed first or last digit does not impair the joint uniformity of the active coordinates in a long block: fix the start, mix the middle, and the last transition is a bijection on each normalized component. Frozen primes keep their prescribed state. This proves the needed joint version of the source's primewise mixing, without claiming absolute U is uniform on the d=0 slots.

**Shared phase.** Uniform placements give three O/Z blocks; with probability tending to one each length tends to infinity. Their first and last bits used below are independent fair bits for long blocks. Let B1,B2 be the last bits of blocks 1,2 (Z=1), A2,A3 the first bits of blocks 2,3 (Z=1). Define Y=1[B1=0 or A2=1] and X=1[B2=1 and A3=0], independently with means 3/4 and 1/4. Take z=Y-X.

Conditional on these common bits, consider a prime p. The first block gives independent uniform D1,U1 and E1=B1. As in source THM-4916, confinement after J2 occurs in exactly these two ways:
- D1!=0 and (D2,U2)=(0,0): probability c_p. Then E2=B2 D1, and the next block freezes at zero except when X=1, in which case it freezes at -D1 uniformly among nonzero residues.
- D1=U1=0 and Y=1: probability Y/p². Then E2=0, confinement gives zero.

The branch D1=0,U1!=0 cannot confine after J2 because the middle U stays nonzero. All nonconfined residue readouts in the final block are uniform (the joint-mixing lemma gives this on every selected combination of primes). Conditioned on common bits, the random coordinate data at separate primes and the two tests above are independent by CRT and joint mixing. Thus the conditional zero probability is
```
(1-c_p-Y/p²)/p + c_p(1-X) + Y/p²
= A_p+c_p(Y-X).
```
The other residues are uniform by the conditional D1 law. Since X,Y are independent, Y-X has the three promised probabilities, proving the joint formula and covariance. For uniform placements, convergence follows by discarding bounded-length blocks (vanishing fraction) and using finite primitive-chain convergence for the rest. This proves the letter-count limit only; no height-window limit or primes-in-the-scalar-image theorem.

Historical roots: S173 CRT triangular phase histogram, S203 exact synchronization lattice, S206 finite capacity modulus. The shared three-valued bit phase is the structural reason that multiplying marginal prime factors is incorrect; it is not a separate arithmetic coincidence.
