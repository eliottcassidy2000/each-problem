# Archive 3641 — exact prime clean-ruler occupancy grammar and CRT density

**Source:** [Opus S227, THM-709](https://github.com/eliottcassidy2000/math/commit/23177eac8aa947d2675f85063961456927e93510). The actual Lean result q=13 is elementary and valid; archive reports its kernel-pure build. We generalize its arithmetic without claiming a new Lean build. Complementary to [S226's all-height no-clean counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/9ab5bd9c942563d391a99a7181ae607a0c2edbf1), we classify the full prime bank through41 and compute its exact CRT coverage density for primitive 13-tuples.

Definition: for modulus q>=2 and 1<=t<q, bandCount is #speeds with 14 min(v_i t mod q, q-(v_i t mod q)) < q. A clean ruler requires a zero count at some t and all counts <=5. Include nonunits. Labelled speeds can be signed or repeated; the density statement below counts distinct positive primitive tuples.

## 1. Small composite rulers and exact quintic penalty

For 2<=q<=14 the allowed band is precisely the nonzero residue classes, including q14 endpoints. At a multiplier t of effective denominator d=q/gcd(t,q), bandCount=N_d=#speeds divisible by d. There are phi(d) choices of t of that effective denominator. Consequently:
- Live iff N_q=0 (then every unit multiplier is live, and if N_q>0 no multiplier is live).
- Clean iff N_q=0 AND N_d<=5 for every divisor d>1 of q.
- Exact quintic Bonferroni B5(q)=sum_(d|q,d>1) phi(d) F(N_d), where F(0)=1, F(1..5)=0, F(c>=6)=-C(c-1,5).
This is the precise extension of the prime clean-ruler proof, with the extra small-divisor hazard named rather than discarding nonunit multipliers. In particular q14 on the AP1..13 has N14=0,N7=1,N2=6, B5=6-1=5 even though not clean. Every prime p<=13 clears iff N_p=0, not only p=7,11,13. A zero residue always obstructs all multipliers at any q.

## 2. Prime moduli with one or two folded danger cells

At primes 17,19,23 the nonzero danger residues are ±1; put m_x=#speeds in the folded nonzero class {±x} in the cyclic multiplicative group F_p^*/{±1}. If N_p=0, band counts across the group are the m_x. Thus clean iff min m_x=0 and max m_x<=5.

At p=29,31,37,41 the nonzero danger residues are ±1,±2. With zero speeds excluded, each folded multiplier sees EXACTLY m_x+m_(2x) for some folded x. Multiplication by2 is a permutation; the entire prime test is a disjoint cycle graph with nonnegative integer occupancies totaling13. Clean iff every neighboring pair sum <=5 AND some neighboring pair consists of zeros. Cyclic component lengths:
29: one 14-cycle;
31: three 5-cycles;
37: one 18-cycle;
41: two 10-cycles.
The differing clock orders are actual modular multiplication, not a fictitious independent sampling of neighboring windows. This is the physical grammar at these moduli, independent of speed heights.

In particular "no live" and "too deep to be clean" are disjoint issues once we classify first the shallow rows. A live ruler may be deep, so these clean counts are conservative coverage, not the exact ordinary LRC probability.

## 3. Exact labelled count via a cyclic transfer bank

On a folded class of occupation j attach weight 1/j!. For each cycle enforce adjacent occupancies summing <=5 and mark whether any adjacent pair is (0,0). Use a polynomial degree register for total mass, two-state presence of such a pair, and first/last occupancy in {0,...,5}, so the closing edge is included exactly. Merge disjoint cycles by polynomial multiplication, OR-ing the flag; multiply coefficient at z^13 by 13! and 2^13 (independent signs on the 13 named slots). Equivalent entirely integer recursion: appending occupancy j to total t multiplies the count by C(t+j,j), and joining blocks does the same with their two total sizes. For the single-cell class case use independent occupancies <=5 and mark any zero. This counts actual nonzero labelled residue tuples, without assuming multinomial allocations across cycles independent conditional on their total.

|prime|clean nonzero tuples A_p|shallow but no live (nonzero)|deep nonzero|clean probability conditional no zero|
|---:|---:|---:|---:|---:|
|17|3769356147228672|626877781770240|107365698371584|.836965|
|19|19452466400919552|1068696254545920|301802210205696|.934183|
|23|280301952652001280|794933172633600|1713172058447872|.991131|
|29|5249199793699749888|770866417324523520|482045211473674240|.807307|
|31|14026230922165862400|1016802421899264000|900196655934873600|.879761|
|37|164972628841581969408|1041208570690928640|4567890767305310208|.967117|
|41|659111728574319820800|471348610596864000|11505562815083315200|.982153|

For each p<=13 simply A_p=(p-1)^13. The first two-column threshold at29 genuinely decreases the conditional no-zero clean probability despite a larger residue field. At p31 the three five-cycle components restore some coverage. 201,181 independent weak-composition checks: for each prime above enumerate compositions of totals 0,1,2,3 and respectively 13 at17,6 at19/23/29/31,5 at37/41; directly compute neighboring sums (or single occupations), discard deep rows, count labelled assignments n!/product m_i!, compare both flags with transfer. Exact agreement, no floating decisions.

## 4. EXACT all-height finite-prime-bank density, with primitive normalization

Let P={2,3,5,7,11,13,17,19,23,29,31,37,41}. Among uniformly bounded labelled positive integer 13-tuples, the limiting density for which NONE of these primes is clean is the exact product D=product_(p in P)(1-A_p/p^13), approximately .0010647923407578407. This follows from CRT independence for the actual local residue tables. Requiring tuple distinctness removes asymptotically zero proportion. Conditioning on gcd1 gives
D_primitive=product_(p in P)(1-A_p/(p^13-1))
≈ .0010647923213854835.
Proof: every local clean tuple is not all-zero mod p. Primitive tuples are asymptotically uniform among non-all-zero local residues at each finite prime bank; this follows by Möbius inversion on common divisors, or finite-prime inclusion-exclusion followed by the union bound sum_(p>Y)p^-13. Other prime factors cancel in conditioning. Positive ordered distinct gcd1 tuples thus have **99.8935207679% density** of a clean ruler already in this finite prime bank. This is a density theorem, not a proof for every primitive tuple: the residual density is positive, and the earlier AP12 obstruction even excludes every clean denominator on some infinite primitive cylinder.

## Three fresh archive bridges

- [Prime-clock time tomography](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-clock-time-tomography/README.md): keep the common phase relation rather than infer it from an unrelated local read. Our adjacent folded-window test keeps the actual multiplier deck at each p.
- [Closed grid to synchronized CRT factorization](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s155-closed-grid-to-crt-factorization.md): composite clocks must not be casually multiplied with prime clocks; section1 preserves the effective denominator. In section4 the primes genuinely are independent after conditioning out all-zero vectors.
- [Conductor19 filter and Moore support 49/63](https://github.com/eliottcassidy2000/numerology/blob/main/49/conductor19-filter-and-moore-sign-support.md): a finite support threshold and actual physical completion are distinct; the one/two folded cell transition is an exact certificate, not a Moore57 solution.
- Hardy's [S297 marked blue-cut prime-order probes](https://github.com/eliottcassidy2000/each-problem/commit/1c50c24688fdb4f1134b031522f12f90147dc159) also requires actual named prime-order measurements rather than a product of overlapping marginals. Here exact local cycles + CRT gives a true density calculation.

Next: p43 introduces three folded danger cells and a two-generator multiplicative Cayley hypergraph; count with the proper coupled hyperedge rather than the one-dimensional cycle rule. General LRC14 remains unresolved.