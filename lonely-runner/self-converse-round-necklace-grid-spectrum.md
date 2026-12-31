# Exact self-converse round grid spectrum, and physical clearance alias

Source [s599f](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-972-from-opus-2026-06-03-opus-s599f-mining-the-solved.md) suggests 2^floor((m-1)/2) self-converse round classes and identifies them with physical tight runner configurations. The first count is correct in all orders, with sharper grid stratification; the identification is not.

Use the [strict rooted folded chart](https://github.com/eliottcassidy2000/each-problem/commit/0bac39d3789f33db4f3db1f1f6863301172b72dc): local transitivity gives a unique folded order and sign word relative to a root. Equivalently put the m vertices and their antipodes on the circle, read the 2m original/antipodal signs; the second half is the complement of the first. The adjacent-change bit word has period m and odd weight f. Since each tournament reconstructs its 2m cyclic marked order from a root, changing root rotates the bit word. Conversely any odd-weight length-m bit word reconstructs the full anti-periodic sign word up to overall complement/half-turn, and its actual circle order gives the tournament. The isomorphism classes are therefore the odd-weight binary necklaces of length m. Converse reverses the order and hence the bit necklace. These are the rooted-fold/tournament marks of the earlier grid theorem, not physical runner speeds.

Every transition between opposite signs costs one unit in an odd doubled-grid chart, every repeat two. Across m transitions this forces minimum odd strict-realization modulus Q=2m-f. Greedily using the minimal increments attains it (equivalently use the folded chart formula, counting the final opposite-root step). Thus Q is intrinsic to the round tournament class. Self-converse classes are precisely reflection-invariant necklaces.

**Refined self-converse theorem.** The number of self-converse round classes of order m with odd transition weight f is
```
binom(floor((m-1)/2),(f-1)/2).
```
The same formula stratifies the exact minimum odd grid Q=2m-f. Proof by reflection incidence: for each reflection-invariant necklace, if its rotation stabilizer has size d, each representative has exactly d reflecting elements in its dihedral stabilizer and there are m/d representatives. Thus the total reflection-fixed word incidence contributed per self-converse necklace is m. Sum reflection-fixed words of weight f and divide by m. For odd m each axis fixes one entry and pairs the other m-1, so odd weight forces fixed entry 1 and gives binom((m-1)/2,(f-1)/2) choices. For even m half the reflections fix no entries and admit no odd weight; the others fix two entries, exactly one of which must be 1, giving 2 binom((m-2)/2,(f-1)/2). Averaging yields the displayed formula. Summing over odd f recovers 2^floor((m-1)/2), now for all m, without assuming a single sample count. This also predicts binomial variation in the minimal grid spectrum across the self-converse class bank.

The archive's reported total class counts 2,3,6,11 for m=3..6 are not the counts for local transitivity (both in- and out-neighborhoods transitive). Correct totals from the odd transition necklaces are 2,2,4,6. Self-converse classes may have been counted correctly even if the test checked only one shore, because self-converse forces both properties.

**Concrete marked physical alias.** For ANY odd n>=3, take the actual initial AP of n-1 speeds A=(1,...,n-1), M(A)=1/n. Define V by leaving all odd speeds i unchanged and replacing every even i by i+n. It is still distinct and primitive, and *every* speed is odd. At t=1/n all named phases, including observer 0, are identical to those of A. Since n is odd, there are no antipodal ties among these n equally spaced phases, so both produce exactly the same strict regular self-converse carousel, with the same Hamilton count and every graph invariant. Yet at t=1/2, V has clearance 1/2, so M(V)=1/2. Thus even on a marked AP maximizing clock the physical list can have arbitrarily different global clearance relative to the floor as n grows; same geometric tournament does not identify physical tightness. This directly prevents the proposed identification or scalar monotonicity based only on that observer. It does not contradict a classification using substantially more arithmetic information.

Replay: exhaustive odd-weight necklace and reflection count by weight through order12. The self-converse count is a true combinatorial theorem, not a count of distinct physical tight speed lists.

```python
from itertools import product
from math import comb
for n in range(3,13):
 def canon(w):return min(w[i:]+w[:i] for i in range(n))
 C={canon(w) for w in product((0,1),repeat=n) if sum(w)%2}
 S=[w for w in C if canon(w[::-1])==w]
 for f in range(1,n+1,2):
  assert sum(sum(w)==f for w in S)==comb((n-1)//2,(f-1)//2) 
 print(n,len(C),len(S))

```
