# Transfer 519 — centered covariance residue law, minimum cancellation arity, and quantitative seven-comb wall

Frozen archive index 4083, opus:2026-07-17:S356, [source receipt](https://github.com/eliottcassidy2000/math/commit/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b). THM-1020 records the folded-reflection pair independence locus, and THM-1021 reports the honest failure of the old separated-ratio floor in a comparable seven-block. The pair statement is correct; its scalar corollary that a sum of pair deviations vanishes precisely when all terms vanish needs a restriction. We give an exact counterexample and prove the first possible arities at prime denominators 7 and13. We then give a quantitative wall lower bound uniform in all comparable speeds, substantially better than the old linear ratio defect. No fresh Lean compilation; the additional six-runner nesting step is still open.

## 1. Exact centered covariance: quotient parity, not ratio size

Let f=r/q be reduced in (0,1), and D_v={t on circle: ||vt||<f/2}. For a,b positive speeds put g=gcd(a,b), A=a/g, B=b/g. Write rA=q u+alpha, rB=q v+beta, with remainders alpha,beta in [0,q-1]. By the CRT formula of Transfer 515 the pair mass is

    rho(a,b)=f^2 + [q H-alpha beta]/(q^2 A B),

where H=min(alpha,beta) if u≡v mod2, and H=max(0,alpha+beta-q) otherwise. Indeed the fractional remainder arcs have starts -rA/(2q), -rB/(2q), and lengths alpha/q,beta/q; their centers are -u/2,-v/2 modulo one. Thus they are either concentric or antipodally centered, accounting for their maximal or minimal overlap. With both remainders nonzero, the deviation is strictly positive in the first case and strictly negative in the second. It is zero iff one remainder vanishes, equivalently q|A or q|B. This proves the archived equal-centered-pair locus directly and identifies its exact sign, including the part missed by the ratio floor. For arbitrary phases, one of those zero remainders is still exactly the all-phase independence criterion.

For (77,143,169) at f=2/13, the 13-adic valuations are 0,1,2. This is exactly a valuation chain of Transfer 517; even the three-way good measure is (11/13)^3 for every phase. The prime-free factors 7 and11 are irrelevant; replace them by any 13-units at the three different valuations and the full independence remains. Nothing about 1001 is needed for the identity.

## 2. The signed scalar saw can vanish off the pair locus

For prime q, let Lambda=q^2 sum_{i<j}(rho(v_i,v_j)-f^2). For two unequal q-adic valuations the covariance is zero. For equal valuations A and B are both q-units and the previous formula reduces in Z_(q) to

    q^2(rho-f^2) = (q H-alpha beta)/(A B) ≡ -r^2 mod q.

Consequently if n_e is the number of speeds of q-adic valuation e,

    Lambda ≡ -r^2 sum_e binom(n_e,2) mod q.

This is a literal residue of the scalar sum in the local rational ring, not a spectrum/phase heuristic. In particular an off-locus cancellation can only occur when the number of same-valuation pairs is a positive multiple of q. For q=7, no nontrivial partition of fewer than six owners has this property; at six the first possibility is (4,2). For q=13, no partition below eight has it; at eight (5,3) is possible. Enumerating integer partitions of these small sizes proves the necessarily minimal arities. The corresponding examples actually exist:

* f=1/7, group X=(1,3,8,36) has pair deviation sum +5/588; group Y=(8,96) has -5/588. Multiply Y by7. All cross pairs have distinct q-valuations and hence zero deviation. The six speeds (1,3,8,36,56,672) give exact total zero but not pair independence. More strikingly a comparable example at max/min=13 is (78,154,234,780,1001,1014), formed from 78*(1,3,10,13) and 7*(22,143): their within-group sums are +5/1274 and -5/1274.
* f=2/13, X=(1,2,9,11,24) has sum +101/33462, Y=(15,27,44) has -101/33462. Multiply Y by13. The eight speeds (1,2,9,11,24,195,351,572) give exactly zero signed scalar with nonzero pair deviations.

Thus the precise converse from the archived paragraph holds below these minimal arities, but fails in general. The q-adic congruence is not itself sufficient to cancel: the exhibited rational equality separately supplies that proof. The examples are phase-dependent centered identities, and by 517 neither family is jointly phase-uniform independent. Finite referee: 1,800 exact ordinary rational interval sweeps over arbitrary reduced duties and pairs agree with the centered formula and locus; exact residue partition checks and sweeps verify both minimum arities.

## 3. Quantitative seven-comb wall from small-ratio multipartite certificates

Take seven distinct centered speed combs with f=1/7. Set edge deficit d(a,b)=max(0,f^2-rho(a,b)), ignoring positive gains. For any spanning tree T, the pointwise union indicator is at most bad membership count minus the number of edges in the induced bad subforest (that induced forest has at most k-1 edges on k>0 vertices). Integrate: the sum of single bad masses is exactly one, so

    measure(common good) >= sum_{edges T} rho >= 6/49 - sum_{edges T} d.

Choose a minimum spanning tree for d. Its total weight is the integral over t>=0 of (number of components of the subgraph of edges of cost <=t minus 1), by Kruskal. Thus an exact upper bound for each component threshold yields a uniform lower good measure. Suppose at threshold t that subgraph has at least k components. Group them into exactly k nonempty classes, so all cross pairs have d>t. This is a complete k-PARTITE configuration of bad ratios, not just a k-clique of representative vertices.

The centered covariance lower bound from Transfer 515 gives d<=1/(4AB). Choose epsilon=1/4900. Every pair with d>=epsilon has coprime reduced product AB<=1225; enumerate these integer pairs exactly, retaining their rational deficits, and if desired enforce B/A<=13. There are 446 increasing bad ratios for the unrestricted bank, 151 for the comparable bank. No speed cutoff is imposed. For t>=epsilon the complete bad graph on all possible speed ratios is determined by this finite multiplicative generator set and its reciprocals.

For each k=2,...,7 compute M_k, the largest minimum cross-edge deficit of a complete k-partite seven-vertex configuration with all bad edges >=epsilon, or use epsilon if none exists. All possibilities are finite after dividing by the smallest speed. Here is the exact enumeration argument:
1. Choose the smallest vertex of each class as representative. Normalize the globally smallest to1. The other k-1 representatives are >1 bad ratios from1 and must form a pairwise bad clique. Enumerate these with the finite adjacency bank (ratio of two representatives must also be bad).
2. An additional vertex in class j must be greater than that class's representative, different from all representatives, and in the intersection of the bad-neighbor sets of every other representative. These are finite sets r*R^±. Impose upper ratio13 when required. The list contains every admissible additional vertex, no physical height bound needed.
3. Backtrack through this sorted list of (vertex,class) pairs to add the remaining 7-k distinct vertices, requiring all newly crossed pairs to be bad. Internal edges in a class are irrelevant. Thus every true configuration is found and every returned witness satisfies the inequality. A monotone binary search over the finite exact deficits yields M_k. Above M_k k components are impossible; below epsilon we retain the safe epsilon cap.

Then MST cost <= sum M_k for k=2..7. In particular the all-ratio and comparable cases are as follows (entries epsilon upper bounds where no configuration exists even at epsilon):

| k | All speed ratios | Max/min <=13 |
|---:|---:|---:|
|2|4/539|3/490|
|3|1/392|1/1078|
|4|1/1078|2/6615|
|5|2/4557|1/4900|
|6|1/3822|1/4900|
|7|1/4900|1/4900|

The complete finite exact bank and returned multipartite witnesses are in the replay. Therefore every seven distinct speeds, at the centered margin1/14, have safe mass at least

    14420327/130330200 = .1106445551376427,

and every comparable seven-block with ratio<=13 has safe mass at least

    166609/1455300 = .11448429877001305.

This directly repairs THM-1021's assertion that only separated speed ratios yield a quantitative wall lower bound. It does NOT close the 13-speed core: this is total good measure, not a sufficiently controlled intersection with the six remaining combs. At most sum(v_i) good components implies a component of length at least the floor divided by sum(v_i); that alone is not wide enough to guarantee survival of all comparable killers. The use of centered phases is essential to the sign bank; arbitrary offsets need the phase-uniform lower instead. The 518 mixed-radix result covers a different valued class uniformly in shifts.

For comparison a simpler bound using clique reps alone (without requiring seven actual vertices in the classes) gives .10551518 unrestricted and .10882412 comparable. Requiring all seven physical addresses is a substantive improvement, not just fitting a worst sample. These are certified lower bounds, not claimed optimal over all speeds. The next sharper step is to couple the component thresholds along ONE speed tuple; the worst configurations at each threshold need not be simultaneously realizable. Higher-order inclusion-exclusion or exact gap-geometry could then turn the extra quantitative mass into a useful nesting witness.


### An all-phase quantitative wall as well

Repeat the same finite multipartite certificate with the *minimum* covariance across arbitrary shifts, replacing H by max(0,alpha+beta-q) regardless of quotient parity. It remains a valid pairwise lower bound for each actual configuration even if the worst phases of different pairs cannot occur simultaneously. For all integer speeds, both unrestricted and ratio<=13, the exact same upper list results:

    M_2,M_3,M_4 = 1/49;
    M_5=5/588, M_6=3/490, M_7=2/441.

The tree argument therefore gives **measure(common good)>=53/1260=.04206349206349207 for every seven distinct speeds at duty1/7, with completely arbitrary phases**. This is a finite arithmetic certificate using a global speed-product deficit cap, not a random-phase assertion. The bound is weaker than the centered .11064/.11448 but confirms that phase restriction is only needed for those stronger numbers. The main obstruction in extending from seven to thirteen is still joint coverage, not the lack of any uniformly positive local margin. See phase519.py for the exact rerun, which swaps one pair lower function without changing the multipartite search.

## 4. Completed saturation calculation from Transfer 518

The outstanding full saturation pass of 518 finished: all six partitions, 14,100 roots (after the five exact scale25 closures), 174 recursive roots excluded. The 78 already published in 518 are not counted twice. All remaining 96 roots were separately rerun on a filtered copy of their unmodified first-owner input gate. The independent reduced pass completed both all six partitions and all 96 classifications, reproducing their exact closed set.

For the full original pass: 359,486 first / 345,560 rejected; 11,868,928 second / 11,861,494 rejected; 64,889,173 third / 64,885,604 rejected; 92,563,841 fourth / 92,563,014 rejected; 931,091,439 support checks. Saturation gate inspected 4,939,275 saturated cards, 372,648 immediate contradictions, 15,544 finite gates, 25,650 tiny finite bank tests; 3 joint OR UNKNOWN states retained. The targeted independent 96-root replay needed only 741,401 support checks, 59,898 saturated cards, 3,951 direct contradictions and 324 allowed-list gates, 186 finite tests. Counters are separate because the latter input is selected on successful exclusion.

**96 further roots excluded; residual necessary 13,926 pairs, 54 types, 13 scales, max scale22, 12,114 containing order one.** SHA256 df3026eed100a5d2ff054347fd6da757909ffad764c932282d33a33b4316f871. The full combined 518/519 saturation result is 179 exclusions out of the old 14,105 roots. No surviving root is asserted realizable. The finite rejection machinery is unchanged from 518 and is not evidence of any new exact global proof. The independent additional closed-root list is below.

## 5. Cross-archive questions and structural sources

* [Worpitzky and signed forward-edge variance](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402) obtains exact adjacent covariance and the transitive Eulerian variance while deeper coefficients need more path data. Here the centered arc residue law is likewise exact but its signed aggregate can vanish with nonzero local pair coefficients. Could a marked higher moment force the missing nesting geometry, not just recover a scalar?
* [Adelic tournament partition filter](https://github.com/eliottcassidy2000/math/commit/f206e9290ac67704d0fb83deb95a2a4865a6dd0d) records the odd-cycle partition sieve for A000568 when even permutation cycles reverse an arc. Our prime-local congruence instead constrains the number of same-valuation pairs; can it similarly filter candidate cancellation patterns before finite exact arithmetic? The broader archived adelic analogies are not theorem transfers.
* [Permanental polynomial as unsigned cycle packing observer](https://github.com/eliottcassidy2000/math/commit/2cecc3f68ce21ffef42c472cd4f37f7ec79f22c7) distinguishes cycle cardinality parity from cycle length parity. Our centered covariance sign depends on the parity of the quotient of the reduced speed, not its residue alone; the multipartite graph keeps all cross labels. Can a signed packing polynomial keep those two different parities instead of only the total correlation?
* [abstract-structures period vs cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md) separates modular coincidences, integral returns and finite traces; the exact q-local obstruction is not by itself a rational cancellation. [numerology/169](https://github.com/eliottcassidy2000/numerology/blob/main/169/README.md) already records the separate Fermat raw-slot observer optimum and the older runner covering rung; here the 169 independent triple is explained by a valuation chain, not by importing the Fermat result. [translations marked group-palette contrasts](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/permutation-bank-and-palette-contrasts.md) distinguishes named row information from unlabeled singular values. Our component partition test likewise requires actual cross-pair labels and not just a sorted edge histogram.
* [Peer exact same-residue finite addressing](https://github.com/eliottcassidy2000/each-problem/commit/a2df40670174c73505f6a97b46e6d56bb0d814a0) emphasizes identities after erasing numerators versus a global reconstruction. The q-adic count read is a comparable finite obstruction but does not reconstruct centered phases. [Peer log-periodic third address term](https://app.slack.com/archives/C0CR5PHT4LR/p1798302437938649) demonstrates another exact failure of scalar asymptotic constancy; our signed sum cancellation is finite and structural, not a limit law.

Replay includes the three threshold algorithms, exact centered-sweep checks, and the completed full saturation and reduced-referee counters. The 518 source and input gate are sufficient to reproduce every additional numbered closure.

Additional closed root keys (c, six m slots, anchor index):
```
5 1 5 5 5 5 5 253
5 1 5 5 5 5 5 444
5 5 5 5 5 5 5 73
5 5 5 5 5 5 5 108
5 5 5 5 5 5 5 125
5 5 5 5 5 5 5 129
5 5 5 5 5 5 5 251
5 5 5 5 5 5 5 255
5 5 5 5 5 5 5 269
5 5 5 5 5 5 5 290
5 5 5 5 5 5 5 303
5 5 5 5 5 5 5 306
5 5 5 5 5 5 5 415
5 5 5 5 5 5 5 434
5 5 5 5 5 5 5 435
5 5 5 5 5 5 5 442
5 5 5 5 5 5 5 444
5 5 5 5 5 5 5 446
5 5 5 5 5 5 5 447
5 5 5 5 5 5 5 449
5 5 5 5 5 5 5 450
5 5 5 5 5 5 5 456
5 5 5 5 5 5 5 458
5 5 5 5 5 5 5 459
5 5 5 5 5 5 5 460
5 5 5 5 5 5 5 555
5 5 5 5 5 5 5 558
5 5 5 5 5 5 5 562
5 5 5 5 5 5 5 574
5 5 5 5 5 5 5 578
5 5 5 5 5 5 5 581
5 5 5 5 5 5 5 708
5 5 5 5 5 5 5 710
5 5 5 5 5 5 5 717
5 5 5 5 5 5 5 738
5 5 5 5 5 5 5 754
5 5 5 5 5 5 5 756
5 5 5 5 5 5 5 837
5 5 5 5 5 5 5 838
5 5 5 5 5 5 5 842
5 5 5 5 5 5 5 847
5 5 5 5 5 5 5 849
5 5 5 5 5 5 5 865
5 5 5 5 5 5 5 869
5 5 5 5 5 5 5 876
5 5 5 5 5 5 5 878
5 5 5 5 5 5 5 880
5 5 5 5 5 5 5 883
5 5 5 5 5 5 5 884
5 5 5 5 5 5 5 892
5 5 5 5 5 5 5 893
5 5 5 5 5 5 5 897
5 5 5 5 5 5 5 899
5 5 5 5 5 5 5 901
5 5 5 5 5 5 5 902
5 5 5 5 5 5 5 911
5 5 5 5 5 5 5 913
5 5 5 5 5 5 5 914
5 5 5 5 5 5 5 917
5 5 5 5 5 5 5 919
5 5 5 5 5 5 5 920
5 5 5 5 5 5 5 921
5 5 5 5 5 5 5 923
10 5 5 5 5 10 10 290
10 5 5 5 5 10 10 303
10 5 5 5 5 10 10 431
10 5 5 5 5 10 10 434
10 5 5 5 5 10 10 442
10 5 5 5 5 10 10 444
10 5 5 5 5 10 10 446
10 5 5 5 5 10 10 450
10 5 5 5 5 10 10 458
10 5 5 5 5 10 10 459
10 5 5 5 5 10 10 460
10 5 5 5 5 10 10 582
10 5 5 5 5 10 10 710
10 5 5 5 5 10 10 711
10 5 5 5 5 10 10 838
10 5 5 5 5 10 10 845
10 5 5 5 5 10 10 868
10 5 5 5 10 10 10 431
10 5 5 5 10 10 10 444
10 5 5 5 10 10 10 459
10 5 5 5 10 10 10 711
10 5 5 10 10 10 10 283
10 5 5 10 10 10 10 427
10 5 5 10 10 10 10 431
10 5 5 10 10 10 10 456
10 5 5 10 10 10 10 838
10 5 5 10 10 10 10 861
10 5 10 10 10 10 10 456
11 11 11 11 11 11 11 838
11 11 11 11 11 11 11 845
11 11 11 11 11 11 11 861
15 5 5 5 15 15 15 861
22 11 11 22 22 22 22 434
```

[Exact replay](https://github.com/eliottcassidy2000/each-problem/blob/49423af17e43359238ff6c571031fbf9dadee9d1/research-ledgers/riemann-math-archive-20261223/519-replay.md) · [Residual bank](https://github.com/eliottcassidy2000/each-problem/blob/df4a846dff254702f2f6ab0021541b43cb8256e4/research-ledgers/riemann-math-archive-20261223/519-six-anchor-saturation-complete-bank.txt).
