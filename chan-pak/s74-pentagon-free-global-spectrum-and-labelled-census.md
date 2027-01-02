# Archive transfer 635: the pentagon-free tournament spectrum

2027-01-02. Pinned source opus S74, [commit](https://github.com/eliottcassidy2000/math/commit/5cecfeb2611de6737f07636692c499d8d4dc7602). Personal source pass included the actual session record, log/hypotheses/messages and all seven source scripts: five_six_to_seven_eight.py, cyclotomic_tournament_deep.py, i_mod_cyclotomic_v2.py, forbidden_residue_mechanism.py, h_gap_structure.py, dc3_dc5_impossibility.py, alpha1_3_at_n7.py. S74 experiments distinguish the missing odd-cycle count 3 at n<=6 from its appearance at n=7. Several exploratory statements wrongly infer a universal cycle threshold or an increasing global minimum of H. Here is the exact all-order replacement.

## Decomposition theorem

A tournament has no directed five-cycle iff every strong component has size 1,3 or4. To see the nontrivial direction, a nontrivial strong tournament has a directed triangle (acyclic tournaments are transitive). Suppose a directed k-cycle has k less than the component size. If an outside vertex has both orientations to the cycle, some consecutive edge can be replaced by a two-edge path through it, giving a (k+1)-cycle. Otherwise every outside vertex either dominates the cycle or is dominated by it. Strong connectivity then forces both classes and an arc from the dominated class to the dominating class: without it the cycle and the dominated class cannot reach the dominating class. Take any k-1 consecutive cycle vertices, then the two outside vertices in that order, and close back to the first chosen vertex. This is a (k+1)-cycle. Induction yields embryos of all lengths, in particular a five-cycle in each strong component of order at least five. Every cycle lies in a single strong component. The quotient tournament of strong components is a transitive total order.

Write A for the number of strong triple components, B for strong four-components, s for singleton components. There is exactly one unlabeled strong triple and one unlabeled strong four. A strong four has score multiset (1,1,2,2), hence exactly two directed triangles by the score formula; these overlap. A strong triple has one. All odd cycles of the pentagon-free tournament are these triangles. Let I_T(z) be the disjoint odd-cycle packing polynomial. The component product gives

I_T(z) = (1+z)^A (1+2z)^B,
H(T) = I_T(2) = 3^A 5^B,
n = 3A+4B+s.

The Hamiltonian identity also follows directly by concatenating component Hamilton paths in the unique quotient order. Conversely every nonnegative triplet A,B,s is constructed by this ordered sum. This does not claim that arbitrary tournaments having a coincident polynomial must be pentagon-free.

## Exact threshold and the all-order count-three classification

Among pentagon-free order-n tournaments, the possible directed triangle counts are exactly the integers k>=0 with 2k+(k mod2)<=n. Indeed k=A+2B, requiring 3A+4B=2k+A>=2k+(k mod2); take A=k mod2, B=floor(k/2) and pad the rest with singletons. The sharp maximum is 2 floor(n/4)+1_{n mod4=3}. Thus every tournament with more triangles than this has a five-cycle; every count up through the threshold is attained without any five-cycle. The archived threshold 3 at n=5,6 is correct only on those sizes; at n=7 an ordered triple plus four realizes 3 with no longer odd cycle and H=15. At n=9 three ordered triples give H=27.

More generally the total number alpha1 of directed odd cycles (all lengths) being <=3 forces the tournament pentagon-free. Indeed if a five-cycle exists, its five induced vertices are strong and each has internal outdegree in {1,2,3}. Their sum is 10, so the score formula gives at least three cyclic triangles: write degrees 2+u_i with u_i in {-1,0,1}, sum u_i=0; there are at most two positive/negative pairs and c3=5-#pairs>=3. Along with the five-cycle there are at least four odd cycles. Therefore alpha1=3 holds exactly for (A,B)=(1,1) or (3,0), with enough vertices and arbitrary singleton padding. Their H values are 15 and 27, never 7. By the odd-cycle formula H=7 would otherwise require alpha1=1 and alpha2=1 (impossible, a disjoint pair already needs two cycles); all coefficients nonnegative exclude higher terms. Hence H=7 is impossible at all orders, even though alpha1=3 is attainable from order seven. The global minimum H is always 1, realized by a transitive tournament; sampling cannot prove an increasing minimum.

## Labelled and unlabelled census

For fixed A,B,s with n=3A+4B+s the unlabeled count is (A+B+s)!/(A!B!s!), because the quotient order is unique. In the labeled case there are 2 strong triples on a chosen label set and 24 strong four-tournaments on a chosen four-set (the 64 total minus 24 transitive and 16 triple-plus-singleton). Hence the labeled count is exactly

n! (A+B+s)! / (3^A A! B! s!).

In particular the normalized total exponential generating series for pentagon-free boards is

sum_n C_n z^n/n! = 1/(1-z-z^3/3-z^4).

The exact count recurrence is C_n=n C_(n-1)+(n)_3 C_(n-3)/3+(n)_4 C_(n-4), C_0=1, negative indices zero. Orders 0..10 give
1,1,2,8,64,480,3920,38640,470400,6343680,92467200.
Independent literal cycle/SCC exhaustion on all 33,867 labeled tournaments of orders 1..6 confirms the five-cycle criterion and counts exactly.

The available exact Hamilton values on this class are precisely 3^A5^B with minimum order 3A+4B; 7-divisibility never occurs on this class at any order, while the six units mod7 can be obtained by repeated 3-components. This distinguishes the true structural obstruction from the archived speculation that short cyclotomic coefficient periods alone prevent modular residues. Escaping this class requires an actual larger strong component.

## Source corrections

The archive's degree-two inverse formulas for H=I(2), J=I(3) have missing factors. Correctly alpha1=(9H-4J-5)/6, alpha2=(2J-3H+1)/6 when degree <=2 (in particular n<=8); at n=5 alpha2=0 since two disjoint triangles need six sites. A nonzero Vandermonde determinant gives rational coefficient recovery but does not classify the allowable boards. For cyclotomic factors, ord_p(2)=d for an odd prime p implies p divides Phi_d(2), not equality (e.g. d=11, Phi_11(2)=2047=23*89). Indeed a prime divisor of Phi_d(2) not dividing d has exact order d; the p-power ramification cases require the usual order valuation. The ordinary Redei parity H odd comes from I(2) modulo 2, not from order two mod3. These elementary audit distinctions leave the source's valid modular evaluations intact.

No all-order Chan–Pak surjectivity, Hamilton extremality, or theorem about arbitrary fields follows from this restricted exact spectrum.
