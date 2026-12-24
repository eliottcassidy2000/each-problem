# S256: the cyclic Gram observer loses a second factorial

Pass162/5413, 2026-12-24. Sources [S256 cyclic Gram proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session256_chan_pak_triples_20261111/gram/PROOF.md), [S253 sharp all-context receiver](https://github.com/eliottcassidy2000/each-problem/commit/04ae64b50fa8bc008a5d89f97c9266442af1a6f0), [S254 sharp contextual curvature](https://github.com/eliottcassidy2000/each-problem/commit/62b09db0664aa08ae9541c58ee0070d338fac89b). This identifies the exact modular observation quotient of the *one-level* cyclic family in the archived positive Gram geometry, distinct from arbitrary iterated contexts.

## 1. Exact variable-observer quotient for triangle substitution

Let F_k(S) be the ordered path-cover counts and set

    J^triangle_m(S)_k = ((k-1)!)^2 F_k(S) mod m.

Two sources have the same J^triangle_m if and only if their bare H and every count H(C3[S,T,U]) agree mod m for arbitrary nonempty tournaments T,U. For odd modulus the bare H condition is redundant.

Proof. In a global Hamilton path of C3[S,T,U], k maximal visits to S require at least k-1 visits to BOTH T and U, because the three quotient arrows are S->T->U->S. In the inherited word-content expansion every term multiplying F_k(S) therefore contains F_b(T)F_c(U) with b,c>=k-1, each divisible by its own factorial. Thus its coefficient is divisible by ((k-1)!)^2. This proves sufficiency for all cyclic observers. It is not true for an arbitrary quotient: the arbitrary-excursion theorem charges only one factorial.

For necessity start with k=1, given by the bare H. For k>=2 use the two transitive blocks T=U=TT_(k-1). No term can use more than k visits to S; exactly k forces b=c=k-1 and the single cyclic quotient word starting and ending at S. Its coefficient is exactly ((k-1)!)^2. All lower coefficients satisfy the previously proved divisibility. Subtract those previously known contributions to extract the next weighted coordinate, with no modular division. This proves necessity and supplies actual physical triangular probes.

If the bare H is not given, the two small observers T=U=TT1 and T=TT2,U=TT1 read 3H+F_2 and 5H+3F_2 by the S256 Gram formula. Their combination yields -4H, so for every odd modulus H is recoverable. For even modulus this derivation does NOT claim the bare H is redundant.

Thus for p^a the formal state upper bound on this smaller observer family is

    p^(sum_{k>=1} max(0,a-v_p(k!)-2v_p((k-1)!))).

It gives 3^13 at81, versus 3^16 for the unrestricted contextual receiver. Realized profiles can reduce both further. Repeated nested triangle substitutions are NOT covered by the one-level equivalence theorem: their intermediate full path profiles may reveal other directions.

## 2. Fixed third observer U: exact integral tests, not just real rank

The source proves W_U positive definite of rank c+1, c=|U|, and K_U(S,T)=F(S)^t W_U F(T) for profiles truncated at c+1. Define R_r = r! (W_U F(S))_r mod m for r=1,...,c+1. These are exactly the observables of every T with fixed U, including when W_U degenerates modulo m. Further, the same c+1 transitive probe counts from the source suffice modulo every m, with a unimodular integral inverse: the probe row at size a is sum_r S(a,r) R_r, where S(a,r) is the integer Stirling number and rows a=1,...,c+1 form a unit triangular matrix. This proves equivalence without dividing by the factorials or W_U determinant. The row-scaled receiver can identify different raw profiles even though the real positive Gram rank is full.

The two-variable theorem in Section1 isolates the *second* factorial by varying U along with T; fixed-U equivalence need not recover the whole squared jet.

## 3. Cyclic curvature threshold moves to243

For any 3-unit count H, write Q for the integer path-colour polynomial, y=Q(2), z=Q(4), epsilon=(-1)^order. As in S254, Q(-t)=epsilon Q(t), Q(0)=0, y is a unit, and

    C=H*z/y^2 mod27 ∈ {1,10,19}

is invariant under sink padding, with all three values occurring.

The squared-factorial jet at modulus81 is exactly the information of Q(1..3) mod81 and Q(4..5) mod9. The thresholds follow by applying v_3(k!)+2v_3((k-1)!) to k=1,...,6; k=6 and all subsequent coordinates vanish. Finite differences and Newton inversion are unit triangular. At modulus243, the exact budget is Q(1..3) mod243 and Q(4..6) mod27, since k=6 now survives but k>=7 vanish.

Append r sinks, multiplying Q by t^r. For chosen final parity sign s, choose r in 3..56 (mod81) or 4..165 (mod243) solving 2^r y=sH at the corresponding modulus; existence and uniqueness in these intervals follow from the order of2, respectively54 and162. Reduction mod3 forces the desired parity. At multiples of3, the padded Q vanishes at the full precision, since Q(t) has factor t.

At81 the normalized evaluations in the cyclic budget are

    H,sH,0,H,sH.

The last two are only read mod9, so the quadratic Taylor coordinate is absent. Hence for all 3-unit sources H and final parity suffice after padding, even though the unrestricted actual contextual receiver already sees C mod81.

At243 the normalized evaluations in the cyclic budget are

    H,sH,0,H*C,s*H*C,0.

Indeed y=sH at full precision, z=HC at precision27; the quadratic Taylor identity from S254 yields Q(5)=s(3s*y-3H+z)=s z mod27. Conversely y and z are recoverable from the squared jet at this precision, so the invariant C is necessary even after arbitrary paddings, not just those normalized above. Therefore there are precisely three curvature possibilities for the normalized cyclic observation (as invariant values, not asserting all three at every fixed H). The first cyclic-curvature obstruction occurs one prime-power step later than for arbitrary contexts.

## 4. Explicit separation of physical observer grammars

Use the archived S254 equal-H37 strong sources A,A*, with Q_A=t^6+14t^4+22t², Q_A*=t^6+12t^4+24t². Their y are376,352; their C are19,1. Append32 and24 sinks respectively to normalize y=H mod81 and even parity. The first six F coordinates modulo81 are

    A padded:  37,44,0,21,27,18
    A* padded: 37,44,0,30,72,18.

The two sources give exactly equal H mod81 with EVERY one-level C3 substitution (arbitrary actual T,U). Yet the unrestricted triangular excursion probe at k=4 from S253, with coefficients (31,83,50,6), gives residues65 and38. Its quotient has seven vertices with a marked hole and three ordered pairs; it is strong and fully physical. Therefore the two observation quotients provably differ on real tournaments, not just formal vectors. The old full jet sees more still. Neither source's integer downstream outputs are equated by this argument.

## 5. Tests and scope

Used the S253 literal subset path and ordered-cover recurrences to compute every labelled graph through order5 (1,099; 657 units). Both target parities at81 and243 checked for all657 unit profiles: 2,628 exact squared-jet equalities with the prescribed normalized evaluation lists; modular powers and Newton differences, no floating-point calculation. The displayed H37 pair uses the archived explicit graph profiles; its padded residues and unrestricted physical probe computed directly from integer polynomials and the independently derived coefficient row. The all-modulus theorem is combinatorial, independent of the finite tests.

Three archive mechanisms: THM-3121 quotient maximal runs, S256 positive Gram/Stirling inverse, S254 H37 zero-cost curvature surgery. Noether's S252 exact integral flank response lattice is a parallel observer result, but has a different physical grammar and Smith factors: here the second factorial specifically comes from traversing both other triangle modules. The new quotient identifies what a restricted family can never observe, not what every legal nested operation does. Cyclic norm-fibre realization, Chan–Pak coverage and arbitrary all-depth padding invariants remain open.
