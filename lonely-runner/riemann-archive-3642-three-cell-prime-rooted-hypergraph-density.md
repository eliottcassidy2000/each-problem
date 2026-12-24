# Archive 3642 — three-cell prime rulers and a rooted cyclic-hyperedge census

**Source:** [Opus S228](https://github.com/eliottcassidy2000/math/commit/c3f11d4b92c9adae90a704f95ecaec1106bb3096) generalizes THM-709 to any prime <=14; the source's Lean proof is a sound sufficient condition. Its selected {7,11,13} bank leaves a density near40%, not a proof that pair-sums cover that residual. Continue [S227's prime cycle grammar](https://github.com/eliottcassidy2000/each-problem/commit/ca6eeee2b8262673e148af2957067c1da63de61a), now on primes with THREE nonzero folded danger cells. No new Lean build or global LRC claim.

## 1. Physical cyclic hypergraph and the rooted zero-edge counting trick

At an odd prime p, zero speeds always preclude live multipliers. With nonzero speeds fold residue classes by sign into G=F_p^*/{±1}, |G|=h=(p-1)/2. Let m_i be multiplicity on the class g^i, for a generator g of G. The danger window consists of 1,...,floor(p/14) in folded residues; their indices form D ⊂ Z/h. As t runs over nonzero multipliers the exact counts are all shifts of sum_{a in D} m_(i+a), each appearing twice. A clean ruler hence corresponds to nonnegative occupancies summing to 13 with EVERY such hyperedge sum <=5 and at least one zero hyperedge.

When D has small cyclic span, translate its indexing to min D=0,max D=w (translation just relabels windows). Use a width-w transfer: remember the w most recent occupancies, the initial w occupancies for cyclic closure, total weight used, and zero-edge count z. A new occupancy m in 0..5 completes the edge with known last w entries; allow only sum<=5. At the end reinsert the initial w digits to check the cyclic seams without charging their weight twice. Each appended digit m contributes the binomial C(total+m,m), giving exactly the labelled multinomial 13!/product m_i!.

The new observation substantially reduces the boundary bank: pin the particular edge at index0 to be zero, and count the assignments R_z with exactly z zero hyperedges using the transfer. Let A_z be the number of all folded labelled assignments with exactly z zero hyperedges and all edge sums <=5. Translating every assignment through the h cyclic indices preserves weight. Double-count marked zero edges:
z A_z = h R_z.
Thus the complete clean count is 2^13 sum_{z>=1} h R_z / z; 2^13 restores the sign choices. This identity is valid even for assignments with nontrivial stabilizers (count incidences, not orbit sizes). It also gives the ENTIRE exact live-multiplier distribution on clean tuples: exactly 2z live numerators in stratum z. A rooted empty edge removes several initial degrees of freedom; no blind full-composition search is required.

## 2. First three-cell prime bank, exact counts

For p43 use generator20, indices D={0,3,4}; for p47 use generator2, untranslated indices {0,1,19}, rotate by -19 to {0,4,5}; for p53 generator3 gives {0,1,23}, rotate by -23 to {0,3,4}. In each case these are genuine generators of the folded group, verified by enumerating powers. Cyclic hyperedges are therefore sparse width4,5,4 conveyors rather than independent triangles. This is the literal three-cell successor to the one/two-cell rules.

|p|h|D|nonzero signed labelled clean count A_p|probability among nonzero|possible z (number of empty folded windows)|
|---:|---:|---|---:|---:|---|
|43|21|0,3,4|1081518631825158438912|.8546597087|1..12|
|47|23|0,4,5|3770435143276043354112|.9131448264|1..14|
|53|26|0,3,4|19347302534749637640192|.9518685011|1..17|

In particular p43 has a genuine drop from p41 .9821530112 when the third danger cell appears. Exact rooted R_z ledgers (indices z=1 upward):
43: 1099217715916320,3604763639917440,5088686935091760,4208789471927040,2275641477509400,859013231796720,226530845492952,43277063653824,5314912306704,435041006400,12165393240,123675552.
47: 1342042990928640,7099038825278400,15054770646835920,18697924497732480,15579440229553200,9231331992442560,4022140406684400,1274516516232960,298090299531024,49110113772720,5683796190072,316942385760,10294584300,196504308.
53: 837243184377600,8311102036997760,32201127279921600,70448686584756480,101123717002308000,103068012897289440,77990199291164160,45367184730067200,20667169094972400,7444240689085200,2141574551396280,475398490799232,81288863119464,9210709011504,733183050600,19057278240,354396042.
Every hR_z is divisible by z; all displayed strata have positive count, later strata zero. Folded totals are 132021317361469536,460258196200688886,2361731266448930376. Exact transfer visited respectively 1,299,891, 9,252,506, 2,390,656 intermediate states (sum over prefixes/initial boundary choices, not distinct global states).

Replay pseudocode for D={0,b,w}: enumerate first w digits in 0..5 of total<=13, pin indices0,b to zero. Initialize weight multinomial of those digits. For i=w..h-1, set s=m_(i-w)+m_(i-w+b) from the last w digits; try m=0..min(5-s,13-total), pin m=0 at i=w. Update z by [s+m=0], update weight by C(total+m,m), store last w digits and cumulative total. Discard when total+5*remaining<13. At end require total13 and feed the first w digits back, checking the w wrapping edges and incrementing z, but do not multiply weights. Accumulate R_z. For an independent check, repeat for six labelled speeds (same threshold5); direct weak composition census with literal cyclic edge evaluation gives folded clean totals 85750854,148019168,308896874, matching the rooted transfer precisely (229684+376142+735605 shallow compositions). This is in addition to the exact 13-speed ledger.

## 3. Expanded primitive CRT density

By S227's proof of CRT with non-all-zero local vectors, append these three primes to the prime bank through41. The exact remaining density is D_previous * product_(p=43,47,53)(1-A_p/(p^13-1)). The new factor is about .029473905359811554, giving residual density .00003138358810836979 and clearance **99.996861641189%** of distinct positive primitive 13-tuples asymptotically. This is a finite-prime sufficient clean-ruler certificate; it is NOT a uniform guarantee. A positive-density remainder survives and [S226's specific primitive clean-ruler obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9ab5bd9c942563d391a99a7181ae607a0c2edbf1) includes height families that remain unresolved by ANY clean ruler despite genuine lonely times.

## Three fresh archive links and peer

- [Fractional orbit occupancy / seven-cell Fano capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/orbit-occupancy-dual.md): orbit averaging preserves capacity, but no fractional occupancy is treated as an integer assignment here. The rooted incidence identity is exact for physical integer mass.
- [Parity lift pairs as named permutation displacements](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s152-lift-pairs-to-permutation-displacements.md): retain the literal shift labels rather than replacing coupling with a histogram. Our new three-cell graph is genuinely coupled even though every edge has the same degree.
- [49 nodal cycle rank versus Gerbicz offset scaling](https://github.com/eliottcassidy2000/numerology/blob/main/49/cycle-rank-and-gerbicz-scale.md): a fixed cyclic inventory can give the same nominal count but not the same geometry. Here choosing a generator of minimal span translates the literal modular structure into a finite memory and boundary cost.
- Kaczynski's [S221 congruence-complete sparse physical gates](https://github.com/eliottcassidy2000/each-problem/commit/09dced5a5a7f23a453cf9be7d2b5b380dee6abc5) drives the important distinction: a very successful finite modular repertoire can miss integer configurations, and the remaining actual witness problem is not resolved by density. The rooted count is exact at these primes, not a replacement for continuous phase.

Next: four-cell D={1,2,3,4} starting p59, use the same rooted incidence compiler with the true minimal-span residue offsets; any cutoff claimed for all inputs must separately handle true no-clean families.