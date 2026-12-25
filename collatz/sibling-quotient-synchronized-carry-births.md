# Synchronized sibling-quotient champions: two parity birth banks

This combines the [native first-birth bank](https://github.com/eliottcassidy2000/each-problem/commit/d72beb6b58e4d3b770d5a9073e257541173d120f) with the [graded sibling lifting](https://github.com/eliottcassidy2000/each-problem/commit/9596196ca9fd94ee0dd62a2af687d2a89d81a2e2). It is an exact odd-integer counting result, not an escape-component exclusion.

Let L(r)=4r+1 and F=q∘S be the accelerated map projected to primitive odds r not congruent to 5 mod 8. A quotient step costs a=e+2h, where e∈{1,2} is its native exponent and h its arriving strip count. In v=3r+1 it has
```
2^a v_next=3v+2^e.
```
At quotient depth p and total cost E, write 2^E v_target=3^p v_source+C. Since v_source≡1 mod 3, the quotient word has exactly one terminal residue v_target modulo 3^(p+1) in the class 1 mod 3, given by 2^E v_target=C+3^p. This can also be checked one step at a time from r=(2^e L^h(r_next)−1)/3: the balance of the low trit makes it integral and its exponent e makes it primitive. Every legal positive target in that class gives a positive primitive history. The same formula over the 2-adics gives the primitive full-shift cylinders, of normalized primitive-start mass 2^(-E).

Let Q_p(E) denote the set of possible carry residues C modulo 3^(p+1). With Q_0(0)={0}, other Q_0 empty, and negative-cost layers empty, the exact recurrence for p≥1 is
```
Q_p(E) = Q_p(E−2)
   union [3 Q_(p−1)(E−1)+2^E]
   union [3 Q_(p−1)(E−2)+2^E]    mod 3^(p+1).
```
A last cost greater than two can be shortened by two without changing the carry, giving the first term. A last cost e in {1,2} satisfies 2^(E-e+e)=2^E in the affine recurrence, giving the other two terms. Conversely all terms construct such words. So both duration parity lanes are nested in the stationary carry coordinates. The target phase is still rotating.

Fix p,E and one carry residue. Maximal **integer** carry chooses exactly one synchronized champion (smallest source for the pinned actual target), regardless of how many words tied for the duration. A tie on the integer carry itself would produce the same deterministic source. Equal-cost quotient histories at the same primitive target both reach its next ordinary odd successor at the same native time after the extra common terminal step, by the graded lifting. Consequently the exact density of synchronized champions among primitive starts is
```
sum_E |Q_p(E)| 2^(-E) = (4/3) sum_(carry c and parity b) 2^(-birth_p(c,b)).
```
The factor 4/3 comes from the two-step duration tail. Natural density follows by restricting to finitely many dyadic cylinders and bounding the omitted duration tail by the fair-geometric word stock. Each cost admits at most 3^p champions, so the same composition-count argument as for the native bank gives O(p^(-0.3689789787...) exp(-0.0393926772... p)). This is an unconditional density bound for synchronized joins, not a uniform estimate inside a chosen least-seed cylinder.

## Finite saturation and replay

For p=1 each parity lane contains one residue forever. For p=2, use last cost two and vary total cost E of either parity. The resulting 2^E runs through the nine residues of its mod-three class modulo 27; the fixed previous carry only translates within that class. Hence both lanes eventually fill. For p≥3 induct on depth: once the previous same-parity lane is full, choose last cost two at three successive eligible same-parity durations. Their 2^E values cover the three classes modulo 9 in that mod-three class, and for each of those classes the previous carry covers all lifts. Thus density computations terminate exactly at every p.

Below the numerator column gives the sum of birth weights before multiplying by 4/3, over denominator 2^d:
```
p    even,odd saturation       numerator   d
7           20,21              1030515    21
8           22,23              3784920    23
9           24,23              6957312    24
10          26,25             25605855    26
11          28,27             94373442    28
```
The recurrence and direct positive-composition enumeration agree on 70 pairs p≤5,E≤14. At p=11 the normalized primitive-start density is about 0.468758. It is not a second independent exclusion on the native survivor bank, and cannot be stacked onto a heavy-row least-seed computation.

Three archive comparisons: [speed-dipole parity](https://github.com/eliottcassidy2000/math/commit/5d477d4b16bc6f1967ad3850dba0d2b4b3361010) motivates respecting two oriented phase lanes; [perpendicular fiber embedding](https://github.com/eliottcassidy2000/math/commit/4a2f81d60a79bbd234e85e848f2dfb07f0dacf80) distinguishes overlap transition from the raw fiber count; [birth-value checkpoint](https://github.com/eliottcassidy2000/math/commit/bfb3b4d52955f38093268592f4c5ce115f2bd466) suggests summing the survival contribution at first occupancy, not treating it as an asymptotic constant.
