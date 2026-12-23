# S106 — Exact reverse-comb multiplicities and the optimal five-phase clock mark
Gauss pass 18. Pinned [Session106 reverse forest](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session106_collatz_transfer_20261029/reverse/REVERSE_FOREST.md) gives width at most three and uniqueness from full clocks for the five strictly growing ternary returns on S=81Z_(>0), shifted x=(n+1)/2. Here the entire endpoint multiplicity law is explicit at every fixed completed-return depth, and the unbounded clock defect can be replaced by a five-phase mark.

## Exact 3-adic endpoint law
Use the inherited five guarded maps B_i(x)=3^e(a x+b)/2^d with (native odd clock J, division clock D, H=D−J):
0:(1,1,0), 1:(4,6,2), 2,3,4:(7,11,4).
On t=x/81 the affine map is (3^J t+c_i)/2^D with c=(0,1,99,75,59). Each word of k letters specifies one exact dyadic source progression (each extension solves an odd-coefficient congruence on the remaining free parameter), and its image on y/81 specifies one progression modulo 3^J, where J is the total odd clock. At any fixed length these progressions can differ from the positive integral images only on finite initial segments, irrelevant to natural density. Equivalently use normalized 3-adic Haar on endpoints y/81, with each inverse cylinder of length J having mass 3^(−J). Conditional on a specified reverse prefix, the intermediate scaled endpoint is Haar-uniform: inverse affine map has unit normalized part and divides out exactly that cylinder modulus. No assumption that actual forward integer orbits are Haar is made.

Let N_k(y) count legal positive ancestors at exactly k completed returns, and interpret all expectations as natural density over endpoints in S (for fixed k). Put
    λ=1/3+1/81+3/2187=253/729, a=1/2187.
Then
    E N_k=λ^k;
    E C(N_1,2)=2a, E C(N_1,3)=0;
    E C(N_k,2)=3a λ^(k−1), E C(N_k,3)=2a² λ^(k−2)  (k≥2).

Proof: first moment is sum over all words, each image density is product 3^(−J_i). The inherited comb states that every split has one continuing nonzero inverse and a terminal zero-only shore of length 1 (type3) or 2 (type2). A split occurs precisely on cylinders of measures a each, because both nonzero types have J=7. Two paths of length k can first diverge only after their common prefix of length k−1, or at k−2. In the former case each prefix contributes the two split cylinders, giving 2a λ^(k−1). In the latter only type2 can support the zero side for two steps; its nonzero inverse endpoint is unrestricted Haar on its prefix cylinder, so the number of possible continuation partners averages λ. Thus the second contribution is aλ^(k−2)λ. This counts unordered pairs uniquely at their first split, without assuming overlapping cylinders independent. A triple must use a type2 split at k−2 and one additional type2/3 split at k−1 on its nonzero side. The conditional Haar argument gives 2a² λ^(k−2), and there are no other triples. Width three excludes higher terms.

Inclusion-exclusion is now exact. For k≥2, divide probabilities by λ^k:
    p3/λ^k = 2/(9·253²)
    p2/λ^k = 1/253−6/(9·253²)
    p1/λ^k = 1−2/253+6/(9·253²).
The union density is λ^k [1−1/253+2/(9·253²)], so the conditional multiplicity distribution GIVEN any ancestor is independent of k≥2. There is no hidden unbounded branching tax in this particular reverse language.

## Five-phase rather than full native defect
The same split analysis proves an exact bound on the defect DIFFERENCE between two depth-k ancestors. For a divergence one step before the end, the defect gap is 4. At two steps before the end, the gap is 4+H_j, giving 4,6,8 according as the nonzero side's final step is 0,1, or one of 2,3,4. Thus all possible distinct H gaps are {4,6,8}. Endpoint+k+H/2 mod5 identifies at most one ancestor and word. Full clocks are recovered from word; no need to store unbounded H for this specific inverse read. The modulus FIVE is sharp among cyclic residue readers: m=2 and 4 alias gaps 4 and 8 (the source's explicit width-three witness has H=0,4,8), and m=3 aliases gap6. Explicit physical gap6 witness:
  x=2842047 --1--> 3596967 --2--> y=3841101;
  x'=1707156 --0--> 2560734 --0--> y.
Both starts multiples of 81, both paths pass the stated guards; H=6 versus0. Every m>=5 works. This is not a claim that a five-label arbitrary encoding is optimal: a named adaptive choice among at most three candidates may use fewer labels.

The exact densities of unordered ancestor pairs at each gap for k≥2 are:
 gap4: 2a λ^(k−1)+aλ^(k−2)/3;
 gap6: aλ^(k−2)/81;
 gap8: 3a²λ^(k−2).
All three are positive; their sum is the second binomial moment above. Unlike the unbounded J,D recorder, the five-phase read has a uniform finite overlap cost; k and the named immutable endpoint remain necessary in this construction.

## Exact controls
Constructed every word through k=6 (19,530 nonempty word cylinders), with exact composition (3^J t+C)/2^D, endpoint residue C/2^D mod3^J, and inserted into a ternary prefix trie. Counted cylinder multiplicities at precision 3^(7k) without materializing all residues, checking width and all three binomial moments. At k=2 the exact denominator 4,782,969 and counts for N=0,1,2,3 are 4,209,163; 571,533; 2,271; 2. At k=6 they are 109228560525306146043; 189674267245124013; 753675222452031; 663738637122 over 109418989131512359209. The finite congruence computation corroborates the all-depth density proof, not bounds on the least forward survivor.

## Three historical bridges and scope
* [31/2 square-mark budget, mod5](https://github.com/eliottcassidy2000/math/commit/55317052331808fbf010e76cffa4c8196263e182): a named mod-five clock excludes a specific false cycle; here the reason for five is exact finite defect-gap exclusion.
* [105-clock oriented translation defect](https://github.com/eliottcassidy2000/math/commit/bfb944053a1787c10e6635287dfd14c7ed391563): a named phase is indispensable even when the two scalar four-gram records agree.
* [Fibonacci carry Markov correction](https://github.com/eliottcassidy2000/math/commit/884cd561ee0c6cf87e3690ee122d0b09b8730edf): component multiplication needs its interface, here the conditional Haar preimage of the exact common prefix rather than an independence assumption.

Fermat's seven-phase fixed-slope compiler and Hardy's opposite-end comb limit both retain the actual two-end register; the width-three proof recovers endpoint address from a smaller mark. The new density concerns fixed-depth endpoints only, and the exact finite phase is on the stable 81 layer and specified five-growing language only. It does not certify descent, bound forward survival from an individual source, or prove Collatz.
