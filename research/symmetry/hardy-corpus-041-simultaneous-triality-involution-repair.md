# C041: the finite Petersen symmetry tariff vanishes after one sharp fixed-triple threshold

Read the complete C041 (lines 20001–20500, source SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). The segment revisits the 23-site square-sum ternary path carrier, normalized odd/even tournament low bits, the distinction between ordered histories and cumulative scalar triality, and the 7:4:4 coloring frontier. This is an all-size sharpening of the verified [C036 joint transfer polynomial](https://github.com/eliottcassidy2000/each-problem/commit/b0ae4039e378f103fd982dad02b1859c1ccd290c). It proves a sharp threshold for the abstract commuting C3 and C2 coloring model, not an arithmetic realization.

## The exact compatibility theorem

Suppose tau rotates all triples, whose mates under rho form f pointwise-fixed triples and b matched pairs (three named corresponding contacts per pair). Let three named color counts c_i sum to 3(f+2b). Write c_i=3q_i+r_i with 0<=r_i<3; set h=sum r_i/3 in {0,1,2} and o=# of odd q_i. As before D3 and D2 count sites whose color changes under tau and rho.

The unconstrained minimum D3 is d=0 for h=0, d=2 for h=1 and residues a permutation of (2,1,0), d=3 for residues (1,1,1), and d=4 for h=2 (residues (2,2,2)). **That minimum and D2=0 are simultaneously attainable exactly when f>=h+o.** In particular f>=4 guarantees simultaneous attainment for every feasible occupancy, independent of b. This universal threshold is sharp: f=3,b=1,c=(5,5,5) requires h+o=5. Thus a fixed number of genuine three-site fixed orbits, not just enlarging the ambient carrier, supplies the missing balance.

Proof: a monochromatic triple costs zero, a bichrome costs two and a rainbow costs three. For h=1 the minimum uses one mixed triple of the prescribed residual composition. For h=2 it uses exactly two bichromes with combined composition (2,2,2); their double colors are distinct, so they are not identical. The h=0 case is all monochrome. These arrangements give the minima and exhaust every minimizing shape, since any smaller cost fails the residue requirement. A rho-invariant coloring has identical words on each paired triple, so every mixed triple in a minimum must be fixed individually. For h=1 the sole mixed triple has no mate; for h=2 the two required bichromes cannot be mates because they differ in their double colors. After using h fixed mixed triples, the remaining triple counts by color are q_i. Each color receives some a_i fixed monochromes and (q_i-a_i)/2 paired monochromes, with 0<=a_i<=q_i, a_i congruent q_i mod2 and sum a_i=f-h. Necessarily f-h>=o. Conversely the permitted sums are exactly o,o+2,...,sum q_i, by independently distributing even increments in each color's available capacity. Since sum q_i=f+2b-h, the parity and upper bound are automatic. For f>=4, f-h>=2; if it is 2 then o is even and <=2, otherwise f-h>=3. This proves the exact criterion.

## Multiplicity, no unlabeled quotient

Let w=1 for h=0, w=3 for one bichrome, w=6 for one rainbow, w=54 for two bichromes (choose shared singleton color in three ways, order double colors in two ways, and independently place the singleton in three positions on each triple). The number of labeled simultaneous optima is

    binom(f,h) w sum_a multinomial(f-h; a_1,a_2,a_3)
                         multinomial(b; (q_1-a_1)/2,(q_2-a_2)/2,(q_3-a_3)/2),

with a satisfying exactly the constraints in the proof, and zero for f<h. The formula immediately includes the exact number of witnesses, without treating the two symmetry margins as independent data.

## The replicated 7:4:4 model

With f=s, b=2s and c=(7s,4s,4s), the original s=1 frontier (3,4),(4,2),(6,0) is exceptional. For every s>=2 there is one Pareto point (d,0), where d=0,3,4 according as s=0,1,2 mod3. At s=2 take two fixed bichromes AAB,BCC (counts 2,2,2) and pair the remaining monos; at s=3 choose the three fixed triples all A and the six paired words A,A,B,B,C,C; at s=4 choose one fixed rainbow and one fixed mono of each color. Increasing s by three adds three fixed A triples and six paired words (two of each color), so preserves the same optimum and increases the required occupancy by (21,12,12). This is a literal marked extension with no new defect, whereas mere numerical scaling of the original frontier would predict growth.

Exact counts for the first 12 scales (s,d,required fixed triples,count at simultaneous optimum):
1, 3, 3, 0
2, 4, 2, 648
3, 0, 1, 450
4, 3, 4, 60480
5, 4, 3, 10432800
6, 0, 0, 3190770
7, 3, 3, 943422480
8, 4, 2, 242609919552
9, 0, 1, 31038599592
10, 3, 4, 13637411424000
11, 4, 3, 4978391677047360
12, 0, 0, 336695080300722

Checked the criterion and multiplicity independently for all 10,745 feasible color occupancy charts with 0<=f<=6, 0<=b<=4: enumerate all 27 words once, append each single fixed word with its occupancy and tau defect; append each paired word twice in both occupancy and tau defect, so this DP counts exactly rho-invariant colorings. For each total occupancy compare coefficient at unconstrained d to the explicit formula. All agree. This includes the sharp f=3 obstruction. The original s=1 nonzero-defect frontier is independently verified in C036, not inferred from the new zero-defect theorem.

Three interfaces: archived [signed q-rank zero projector](https://github.com/eliottcassidy2000/math/commit/d39343879fdc7e440456d259bb1769bfba7c32db) distinguishes exact zero tests from scalar means; [endpoint parity boundary](https://github.com/eliottcassidy2000/math/commit/31475ea560b15d48c452a7c988f0869574a242a8) makes fixed marks matter; [24-cell triality](https://github.com/eliottcassidy2000/math/commit/192db869498b63a879318d6badc877fda89991ba) motivates but does not identify different finite symmetry actions. This is also complementary to [Lagrange's regular stencil missing-label parametrization](https://github.com/eliottcassidy2000/each-problem/commit/581396397a051e9a51d2eae46c6ead66eed092da): a binary symmetry constraint and an ordinary feasible occupancy are separate. Next seek analogous exact thresholds for a noncommuting pair of generators, where the orbit decomposition into one fixed triple or one paired triple need not exist. No Moore57, Fermat, tournament-height or Collatz conclusion.
