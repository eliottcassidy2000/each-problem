# Arithmetic guards certify the ninth-witness cone without any indexed reads

Use [Cauchy's ninth witness](https://github.com/eliottcassidy2000/each-problem/commit/9c1deee801e97db21ca412f59032d836eaf1be7e), exact endpoints L=15202387 and R=15204887, and 150 half-gaps beginning at index 982905. As usual keep the true half-gap buckets and parities. The question here is conditional on these exact endpoints, not a global sieve panel with no endpoint reads.

| Extra prime test | Number of exact-endpoint words | Apex read |
| --- | ---: | --- |
| None beyond 3,5,7 | 895,795,200 | includes 0 and 2 |
| 11,23,41 only | 5,529,600 | the named bad word is killed |
| All primes through 19 | 192,000 | 175,680 apex 0; 16,320 apex 2 |
| All primes through 23 | 38,400 | all 0 |
| All primes through 41 | 3,840 | all 0 |
| All primes through 2393 | 2 | both 0 |
| All primes through 2399 | 1 | 0 |
| The [535 global guards](https://github.com/eliottcassidy2000/each-problem/commit/9dc819320e39c799ddb85962cdd399a139ed69ee) | 1 | 0 |

The **sharp cutoff for uniqueness is 2399**. The extra word at cutoff 2393 changes only half-gaps 982909:9→11 and 982910:12→10; the displaced position is 15202463=2399·6337. It already has apex 0, so uniqueness is much stronger than apex certification; the **sharp cutoff for apex certification is only 23**. For the lower bound, the complete scan at 19 returns 16,320 words with apex 2, including this edit list (gap index, old half-gap, new half-gap): `[[982927,8,6],[982928,12,14],[982977,15,11],[982978,11,15],[982993,13,9],[982994,17,21],[983013,77,81],[983014,19,17],[983017,8,6],[983042,36,54],[983046,25,21],[983047,15,9],[983048,15,13],[983049,15,9]]`. The next prime is 23. An inclusion-minimal 17-prime subbank of the global 535, obtained by deleting in descending order whenever one word still survives, isolates this cone: 13,19,23,29,31,41,43,79,149,167,197,199,313,373,1021,1291,2399. No global cardinality minimum for isolating the cone is asserted.

Every one of the ninth witness's eight changed positions is killed by the reconstructed guard bank, with the least detected factors 103,23,1579,199 on the first cluster and 61,13,397,59 on the second. The separated folds are another distinct observation: applying only the first balanced cluster gives apex 0; applying only the second gives apex 0; their combination gives apex 2. Thus the particular bad apex is a genuinely joint effect even when its two supports are disjoint and each independently restores the endpoint.

## Reproducible enumeration

Construct the true 150 gaps by sieving the odd integers in [L,R] up to floor(sqrt(R)); this involves only finite ordinary trial bounds. For gap i use G_i, the integers matching its true dyadic bucket and parity. Compute a layered suffix table C_i(x) counting completions from position x before gap i, with C_150(x)=1[x=R]. The recursion C_i(x)=sum_(g in G_i) C_(i+1)(x+2g) keeps only guarded destinations at most R; guard equality exceptions cannot arise on this interval. In the 535 row use the exact dominance replay from the linked note, not all primes up to its largest guard. Compute C_0(L) by integer additions. To get the apex histograms, enumerate choices with positive suffix count (at most 192,000 for the listed complete histogram rows), carrying the usual rightmost difference diagonal by d'_0=g and d'_j=|d'_(j−1)−d_(j−1)|. There are exactly the counts listed above. For the singleton 17-prime bank, rerun after removal of any single listed guard and each count exceeds one; uniqueness is monotone under adding guards.

Three archive parallels: [weighted collar meetings](https://github.com/eliottcassidy2000/math/commit/30e48623201a497d2fb68f2fd14a7c380f7788e6) retain exact positions before composing; [named unit-distance contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) distinguish a local contact from global graph validity; [mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) distinguishes genuine joint participation from a marginal read.

This is an exact local certificate for the ninth witness, not a proof that arithmetical guards alone reach row 146 on the million panel or that the infinite prime wall stabilizes.
