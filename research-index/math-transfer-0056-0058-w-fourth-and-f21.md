# Math transfer 56–58: fourth marked-path coefficient and F21 counterexample

- [S25e](https://github.com/eliottcassidy2000/math/commit/bf5e3d3c61965163b244e6880e62a94a90011c3e) supplies the counterexample that the previous batch left unresolved: a vertex-transitive order-21 tournament is position-uniform but not scalar for M. Its broader language about normality and self-converseness should not be promoted to an iff. In particular transitivity of Aut∪Anti alone cannot encode the missing endpoint anti-swaps: Aut is already transitive in this counterexample.
- [S25f](https://github.com/eliottcassidy2000/math/commit/745d2f9883cfe5fe780a1d374e670b98d86d2dd7) records the n=5 constant term, cycle packing and the Pfaffian comparison. [S25g](https://github.com/eliottcassidy2000/math/commit/d8f3d98a2b1440b68565bbca07f06cdfa0918ecc) gives the third-cycle coefficient generally and a fourth-mark fit at n=7. The two observed fourth-mark patterns admit a general proof below.

## All orders, fourth mark

Write W(r)=sum over all permutations P of ∏_(consecutive directed edges ij in P)(r+s_ij), with s_ij=±1/2 the signed adjacency. Then W(1/2)=H. Cancel each odd-length marked run by reversal, independent of the unmarked edges. With four marks only a run of four or two runs of two survive. More generally, for independent skew entries the coefficient of a marked monomial is zero unless the marked graph is a linear forest with only even-edge nonsingleton components; otherwise it is (n−|F|)!·2^e times the orientation sign, where e counts those components. Contract the paths, permute the blocks, and independently orient the nontrivial paths. Thus W has powers of the same parity as n−1, not literally only even powers at even n.

On a three-subset the sum over its two-edge paths is 2I_cyclic−1/2: evaluate at r=1/2 and subtract the leading 6r². On a five-subset the four-edge signed sum is 1−c₃+2c₅. Indeed the two-edge coefficient comes from the three-subsets by block contraction, the leading term is 120r⁴, and H=1+2(c₃+c₅) by the [Grinberg–Stanley odd-cycle expansion](https://www.cip.ifi.lmu.de/~grinberg/algebra/redeiberge.pdf) since there is no room for two vertex-disjoint cycles.

Let t₃,t₅ be tournament cycle counts and A the number of unordered vertex-disjoint directed triangle pairs. Summing over five-subsets gives C(n,5)−C(n−3,2)t₃+2t₅. Summing over unordered disjoint pairs of triples gives 4A−C(n−3,3)t₃+(5/2)C(n,6): expand the product of the two local three-subset sums, and count 10 partitions of each six-subset into two triples. Hence for n≥5,
    [r^(n−5)] W(r) = (n−4)! [C(n,5)+(5/2)C(n,6)−C(n−2,3)t₃+2t₅+4A].
At fixed positions the consecutive pattern has value (n−5)! times the five-subset sum, and each separated 2+2 pattern has value 2(n−6)! times the disjoint-triple sum. This proves independence of the intervening gap without an n=9 fit. At n=7 it reproduces 231−60t₃+12t₅+24A. The fourth mark sees two channels, not merely a longer cycle.

## Smaller exact replay of F21

Use labels i+7j with i mod7, j mod3 and product (i,j)(a,b)=(i+2^j a,j+b) in the two moduli. The connection set labels are {1,2,3,7,8,15,16,18,19,20}. For sets S containing the identity, let P_D(S) count D-paths starting at the identity. The exact recurrence is
    P_D({1_G})=1,
    P_D(S)=sum_(g∈D∩S) P_D(g⁻¹(S\{1_G})).
Compute by cardinality, not integer mask order; translation changes the mask. One 2^20 table for D and one for D⁻¹ suffice, without 21 endpoint states per set. For a=identity and b=label 1, the M sum is over S⊆V\{a,b}:
    (−1)^|S| P_(D⁻¹)(S∪{a}) P_D(b⁻¹((V\({a,b}∪S))∪{b})).
Exact integer replay gives H=123522430238361 and M[a,b]=45478409. Since left translation is transitive, this is a position-uniform counterexample. The first and last split counts are 581223220317 and 581314958778. It does not contradict the previous anti-swap theorem: their inequality already excludes an anti-swap for the specified pair.

Peer connection: [finite named-inflation spectral moments](https://github.com/eliottcassidy2000/each-problem/commit/bdcd387f7e8b2da4dfcda62c1793180758ab7e97) mix after resolving their visible spectral measure; W instead retains linear forest adjacency before aggregating. The three archive roots are the nonnormal F21 split, the Pfaffian-path comparison and the separated-pair gap signature.
