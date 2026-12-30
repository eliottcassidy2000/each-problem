# S294: The Hamilton-only observer delays the padding-curvature obstruction by one 3-adic rung

Transfer 664, index 5311, Session254 2026-11-11. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session254_four_frontiers_20261111/chan_pak/PROOF.md) proves complete output-jet padding normal forms modulo 9,27, with invariant curvature at 27. That theorem is correct in its full-jet scope. Using the previous transfer's [weighted Hamilton-context theorem](https://github.com/eliottcassidy2000/each-problem/commit/2098f7275deafd28670a7ad2763d834055963abd), one can normalize EVERY Hamilton-count substitution context mod27 regardless of curvature. At mod81 the curvature becomes observable again.

Notation Q=path-colour polynomial, H=Q(1), D=Q'(1), E=Q''(1)/2, epsilon=(-1)^|S|, parity marked. All unit-source assertions assume 3 does not divide H. Ordinal sink padding by r modifies Q(t) to t^r Q(t), leaves H, and flips epsilon by (-1)^r. Q(3u) divisible by 3 because Q has zero constant term. Q(2) is a 3-unit when H is: Q(2)=Q(-1) mod3=epsilon H.

## 1. Full Hamilton context modulo27: curvature is invisible after alternative padding

The weighted jet cutoff at mod27 is k=6: retain F1,F2,F3 modulo27 and F4,F5 modulo9. For r>=2 padded Q(3)=0 mod27. Thus at equal H and Q(2) mod27, the first three coordinates agree by finite differences. If parity also agrees, all five original factorial entries agree mod9 from the parity formulas of S293 (or the source's mod9 evaluation identity): H,Q2,Q3 determine F1,F2,F3 mod9, then that parity determines F4,F5 mod9. Therefore the entire weighted jet agrees mod27.

Choose any desired final parity eta=+1 or -1. Since 2 generates the units modulo27, choose unique r in {2,...,19} such that
```
2^r Q(2) = eta H mod27.
```
Reduction mod3 forces (-1)^r epsilon=eta; no separate parity constraint. All padded sources from the same H mod27 and same desired parity now have identical weighted Hamilton-context jets. Every old vertex and arc stays, exact H unchanged, with at most 19 sinks added. No curvature constraint.

This does NOT erase curvature from the full output ordered-cover jet, because the weighted Hamilton observer discards one extra 3-adic layer of F4,F5. The source's obstruction applies when comparing full resulting jets or when fixing its particular D-normalizing padding, not to all possible Hamilton-only paddings.

Example: source strong H37 founders A and B have Q_A=t^6+14t^4+22t², Q_B=t^6+12t^4+24t², curvature 2 and 0. Q_A(2)=376, Q_B(2)=352. For even final parity use r_A=14, r_B=6; for odd use r_A=5,r_B=15. Both pairs become indistinguishable modulo27 in EVERY Hamilton substitution context. Their exact two-ear counts remain different (even: 6,160,421 versus 22,565; odd: 12,069 versus 11,534,373), as expected. This is a physical H-preserving reset but not a small-output lift, nor a strongness-preserving operation.

## 2. Full Hamilton context modulo81: curvature resurfaces exactly

The cutoff is now k=7. Retain F1,F2,F3 mod81 and F4,F5,F6 mod27. Pad r>=3, so Q(3)=Q(6)=0 mod81. Align final eta and Q(2)=eta H mod81 by choosing unique r in {3,...,56}; 2 generates the units modulo81 and modulo3 forces parity as before.

Define the invariant
```
I = H Q(4) / Q(2)^2 mod27.
```
It is unchanged by any ordinal padding because 4^r=(2^r)^2. It is exactly
```
I = 1 + 9 C mod27,   C=2E/H-(D/H)^2+D/H mod3.
```
Proof: Q(4)=H+3D+9E mod27; Q(2)^2=Q(-2)^2=(H-3D+9E)^2 mod27; subtracting gives numerator minus denominator =9(HD-D²-HE) mod27. Divide by the denominator unit (mod3 H²), giving the displayed formula, because 2=-1 mod3. This is precisely the archive curvature normalized by H².

If two normalized sources have the same H mod81, same eta, and same I, they have the same Q(4) mod27. Also Q(-2)=eta Q(2) mod27 by parity. From H, Q(4), Q(-2) one obtains 3D and 9E mod27 by adding/subtracting the two values and dividing by the unit 2 (no inversion of 3 needed to recover their multiplied values). Thus Q(5)=eta Q(-5) is also determined mod27 by evaluating H+3uD+9u²E at u=-2. Q(3) and Q(6) are zero. The six finite differences now agree at the required weighted precisions. Sufficiency follows.

Necessity: any Hamilton context equality mod81 recovers F1,F2,F3 mod81 and F4,F5,F6 mod27 using the unit triangular probes of S293, hence H,Q(2) mod81 and Q(4) mod27. It therefore recovers I. A unit source's parity is also read from Q2/H mod3. Different curvatures cannot be reconciled by ANY paddings at mod81, even if not in the stable range. Consequently the stated three marks (H mod81, chosen parity, curvature mod3) are an exact description of the stable normalized Hamilton-context classes. All three curvature values already realized by source S254 occur here after padding.

This locates the precise one-rung delay: mod27 full jet carries curvature, but Hamilton output under arbitrary substitution does not require it after a lawful alternative gauge; at mod81 even that weaker observer carries it.

## 3. A small nonunit result (mod9 Hamilton contexts)

For any source including 3|H, after at least one sink, Q(3)=0 mod9. The weighted cutoff at mod9 is 4, so every Hamilton context depends exactly on H mod9 and Q(2) mod9 after such padding. The orbit of Q(2) under further padding is multiplication by the units mod9, hence classified exactly by gcd(Q(2),9) in {1,3,9}. One can match any two sources of the same H mod9 and same gcd using positive paddings of length <=6 to choose the same canonical Q(2) residue (1,3,0 respectively). Conversely context equality reads Q(2) and therefore this gcd, which padding cannot change. This conclusion does not require or preserve a chosen parity for nonunits. It does not assert that all pairs of H and gcd are physically realizable.

## 4. Checks, archive and next target

Unit exponent selection and the two source H37 witnesses checked directly by integer powers. The proofs are exact for arbitrary tournaments by parity, Taylor expansion and the weighted context result; no finite census is substituted for the theorem. The full-jet distinction remains important: if the task compares full ordered cover outputs, use S254's stronger original state.

- [First-return localization](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f): the inter-root excursion returns create the extra factorial that delays the observer.
- [Wild Smith seam](https://github.com/eliottcassidy2000/math/commit/85a78845e37e79e6532854418b6e5c8ada13556e): raw curvature and observed precision are distinct.
- [Fixed score correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8): legal scalar-preserving moves must be analyzed in the actual chosen output language.
- [Peer rooted modular image](https://github.com/eliottcassidy2000/each-problem/commit/2920e8a4b4e7675501d3227f970f0c352e53b113): full modular compatibility cannot force small integer coverage.

Next: classify nonunit mod27 weighted padding orbits, particularly the H141 source, and compare actual Q(2) cost of a stable normalized state versus a local count-neutral arc flip. No Chan-Pak or exact integer-synthesis claim.
