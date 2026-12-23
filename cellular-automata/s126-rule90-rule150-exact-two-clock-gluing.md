# Rule90–Rule150 exact two-clock gluing at every ring size

Chronological sweep 16, [S126 archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session126_primegame_symmetry_20261031). The archived six-cell Rule150 projection has four fixed patterns and 16 preimages per pattern. We derive all ring sizes, unequal observation times, exact shared register, and the literal odd 3→5 block generalization. This is linear cellular automata, not a claim about Rule30 center randomness or prime adjacency.

Let R_n=F₂[z,z⁻¹]/(z^n−1), A=z+z⁻¹ (Rule90), B=1+A (Rule150). Write n=h m, h=2^v₂(n), m odd.

## Exact ranks and eventual defect

For all t,s≥0,

dim ker A^t=min(2t,h),
dim ker B^s=2 min(s,h) if 3|m, and 0 otherwise.

Proof. In char2 z^n−1=(z^m−1)^h, with z^m−1 squarefree. A=z⁻¹(z+1)^2, B=z⁻¹(z²+z+1). For multiplication by a polynomial on a cyclic quotient, kernel dimension is degree of its gcd with the modulus (divide out that gcd; kernel consists of multiples of the resulting complementary modulus). The quadratic factor divides z^m−1 precisely for 3|m. This proves both identities, including n=1 and all t,s. Hence each nonempty fiber has exactly 2^nullity members. First stable-image times are ceil(h/2) for A, h for B when 3|m (otherwise B is invertible).

## Joint observer = exact pullback, not independent banks

The rule powers A^t and B^s are coprime in F₂[X] with X=A, because B=1+X. Choose Bézout polynomials U,V with U A^t+V B^s=I, evaluated as commuting endomorphisms. The full joint observation x↦(u,v)=(A^t x,B^s x) is injective for **every** t,s. Its image is exactly pairs with the cross-consistency relation

B^s u=A^t v.

Necessity is commutation. Conversely when it holds, x=Uu+Vv satisfies A^t x=u and B^s x=v by the Bézout identity. This proof does not need local invertibility of either observer. The shared output z=A^t B^s x has rank n−a−b, where a,b are the two nullities above (disjoint factors), and the fiber over any z has a+b independent binary dimensions. The physical output banks have ranks n−a and n−b, whose sum minus their exact common rank is n. Thus the relation reads precisely the missing interaction; concatenating both raw rows does not double their independent capacity.

At dyadic time t=s=2^j, U=V=1 because A^(2^j)+B^(2^j)=I. Consequently XOR of the two evolution rows at that time recovers the initial row *pointwise*. This includes all powers of 4. At arbitrary unequal times one can also iterate each to a common dyadic time beyond both and perform the same XOR.

## The six-cell observer, enlarged to every 3h rung

For n=3h (h power of two), at time h,

B^h=I+T^h+T^(−h), A^h=T^h+T^(−h),

where T is cyclic shift. In each triple of positions {i,i+h,i+2h}, B^h repeats the parity p=x+y+z at all three positions. A^h carries its complementary zero-sum triple (y+z,x+z,x+y). Both rules at time h are complementary projections, with ranks h and 2h. The common output is identically zero. Exactly h named parity bits and 2h named complement bits recover the n input bits, attaining the lossless information minimum. At h=2 this is the 64-state six-cell archive: four parity patterns, each with 16 preimages, and the other four independent directions are on the complementary Rule90 shore.

More generally for n=mh with m odd, the stable overlap rank is n−h(1+2[3|m]); it is zero iff m=1 or3. Thus the literal two-shore Rule90/Rule150 decomposition holds at every 3h rung but cannot be asserted for an arbitrary odd cycle length. Both rules eventually fix every state iff m∈{1,3}: on the factors with eigenvalues neither 0 nor1, a nonzero stable eigenvector over a splitting extension makes a fixed-state claim impossible, hence some base-field state does not stabilize. On the other factors the nilpotents at time h give the two projections. This locates the exact transition between complete two-register transport and a residual shared register.

## A genuine 3→5 odd block transition

For any odd m define parity projector P_m=Σ_{j=0}^{m−1}T^{jh} on a ring n=mh. Then P_m²=P_m (each residue occurs m times modulo2), so I+P_m is the complementary projection. Their ranks are h and (m−1)h, with a direct coordinate description: one parity and m−1 zero-sum bits per block. Since h is dyadic, P_m=(Σ_{j=0}^{m−1}T^j)^h. The third-to-fifth transition therefore changes from 1+2 to 1+4 bits per block with the parity line unchanged. For m=3 this is exactly the Rule90/Rule150 seam; at m=5 it requires the five-term stencil, not the original three-term automaton. A raw six-cell tiling and a five-solid count remain different objects, but the rank split here is literal.

The construction commutes with reflection; complement lies in ker A and is retained by B. Thus keeping both rows recovers the exact marked state including what the S126 ten-node metagraph observer forgot, without declaring its arbitrary quotient a linear state space.

## Audit / cross-archive

384 rank checks (all n≤64 up to first stable times and joint ranks) and 46,820 small marked state-time checks (n≤12) confirmed the formulas; proof is all-order polynomial arithmetic. Three S126 hooks: the FRACTRAN READY clock distinguishes physical intermediate steps from observed arithmetic; the 538 balance types retain spectator labels; A5's ten Sylow3 subgroups cannot be collapsed through order=3. All are about preserving the correct mark. The exact shared output ties to peer cyclic-test loss: here the two clocks never need an extra mixed direction, because their Bézout relation reconstructs it at every time, while a quotient that discards one entire marked shore can still lose information.
