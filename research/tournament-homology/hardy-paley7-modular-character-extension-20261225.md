# Paley7 in characteristic seven: the six nontrivial lines coalesce

Transfer 374; [KPS S55 archive](https://github.com/eliottcassidy2000/math/commit/29b5fcf2989ffadd8a231c7c2f0a14dbd9e7dac6). The corrected Betti formula uses actual boundary ranks, not forbidden-constraint ranks. Its character calculation T7 has six nontrivial one-dimensional degree-four modes away from the bad characteristic. But the archive's statement that T11 has all nontrivial homology at k=0 conflicts with its own S51 output (degree6 is 5 at k=0, 1 at every other character). Preserve the measured profiles, not that prose.

For P7 in the distinct-path convention over F7, cyclic translation is the local algebra R=F7[ε]/ε^7 with t=1+ε. Use the root jet method from transfer370: for j=1..7, subtract j times the constant forbidden rank from the raw rank mod ε^j. Exact ranks:

 d1: 0,1,2,3,4,5,6
 d2: 2,4,6,8,10,12,15
 d3: 3,7,11,15,19,23,27
 d4: 5,10,15,20,25,30,36
 d5: 3,6,9,12,15,18,21
 d6: 3,6,9,12,15,18,21.

The unit multiplicities are 0,2,3,5,3,3. The only nonzero nonunit factors are ε,ε^6,ε,ε^6 in dimensions1–4. Cancel unit blocks from the complex. Root Ω ranks (1,3,6,9,9,6,3) leave exactly one free rank at degrees0..4, zero elsewhere. Minimal complex is R --ε^6--> R --ε--> R --ε^6--> R --ε--> R from degree4 to0. Thus H0=R/(ε) with trivial action, H4=(ε) (six-dimensional indecomposable nilpotent block), and no other homology. In particular the characteristic-seven group action is NOT the direct sum of six character lines even though dimension agrees with the semisimple result. The root specialization has homology in all degrees0..4, whereas the true modular complex does not.

The computation uses 42 exact jet ranks and the nilpotent identity (t−1)^7=0. For each normalized path face delete a vertex, normalize by the new root s and apply sign times binomial expansion (1+ε)^s. All sums in F7 and same-face coefficients added before reducing. The forbidden rows never change root. Local Smith exponents follow by first differences of the truncated ranks; unit cancellation follows from d²=0. This complements the [marked norm chain](https://github.com/eliottcassidy2000/each-problem/commit/7e9511ff743bb508b0a64bd74245b6f0fac6de80) for the non-Paley nine-clock. The six nontrivial classes disappear under the regular-path comparison, per [Gauss's audit](https://github.com/eliottcassidy2000/each-problem/commit/4ad740cb0f451ee95fd328913a98a6d5c11eb5fe). No claim for P11 or P19 ramified character structure without further calculations.
