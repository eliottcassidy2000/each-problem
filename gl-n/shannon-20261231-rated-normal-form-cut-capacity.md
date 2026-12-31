# Rated normal forms: a communication cut lower bound with dyadic error

Actual pinned [RatedStatements.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/RatedStatements.lean), [RingIdentity.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/Statement/RingIdentity.lean), [ClosStages.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Rearrangement/ClosStages.lean), and [AcrossCopiesNets.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Rearrangement/ClosStages/AcrossCopiesNets.lean) read in full. The rated statements are defined propositions, not asserted as proven by those definitions. This is an independent necessary cut bound, not a kernel replay or proof of the rated statements.

## Modular rank with uniform approximation

Let a flattening of a target have an M-by-M identity submatrix. Suppose it has a NormalForm with J summands, lower exponent -lo, upper exponent hi, absolute error <=2^-acc, and arbitrary integer high overflow 2^hi Z. On this submatrix multiply by 2^lo, writing

    B = 2^lo I_M - E - 2^(lo+hi) Z,
    B = sum_j 2^(lo+h_j) T_j,

where E is integral, |E_ij|<=2^(lo-acc), and every T_j factors integrally with cut rank <=R_j. For a tensor network with independent contracted internal wire indices, group by the complete tuple of cut-wire values; sum all internal wire indices on each side separately. This writes the flattening as a sum of at most R_j rank-one integral terms, where R_j is the product of cut-wire dimensions. The source's locality premise guarantees this separation. Hence B=UV integrally with intermediate length R=sum_j R_j.

Put L=lo+hi, assume hi>=2 and M 2^-acc <=1/2, and q=2^(hi-1). The map c -> Vc modulo 2^L is injective on {0,...,q-1}^M. Otherwise take a nonzero difference d with max|d_i|=D<q. Since Vd=0 mod2^L, (2^lo I-E)d=0 mod2^L. At an index where |d_i|=D, the absolute value of its integer entry is >=2^lo D(1-M2^-acc)>0 and <=2^lo D(1+M2^-acc)<2^L. This is impossible. Counting q^M inputs and 2^(LR) outputs proves

    sum_j R_j >= M*(hi-1)/(lo+hi).                   (1)

This explicitly prices the noisy low register and arbitrary high overflow. With E=0, the sharper bound R>=M holds: the image of 2^lo I modulo 2^L requires M module generators, whereas a submodule of the image of U has at most R generators over the finite principal ideal ring Z/2^L. Neither bound requires any real norm on the overflow Z.

## Rated Cayley routing forces genuine edge expansion

Fix one candidate in RatedCayleyRouting: vertex set G=F2^k, D named generators g_i, each listed directed wire (v,i) to v+g_i of bit width ld*n, vertex input/output labels of bit width beta*n. On a nontrivial bipartition S|S^c let c(S) count listed wires crossing (count both listed directions, and multiplicity). Each Good summand has cut rank <=2^(ld*n*c(S)).

For a permutation pi exchanging every vertex of the smaller shore with a distinct vertex of the larger, there are exactly r=2*min(|S|,|S^c|) directed demand equalities crossing the cut. Fix all other input/output labels to zero. Those r crossing equalities form an identity flattening up to row/column permutations of size M=2^(beta*n*r), because each label occurs in at most one equality and is independently variable. The definition requires the normal form for every C,C'>=1 and sufficiently large n. Choose C > beta*r and C'=1. Thus M*2^(-Cn)<=1/2, hi=n, lo=(C+b)n, J=(C+1+b)n. Formula (1) implies

    (C+1+b)n * 2^(ld*n*c(S)) >= 2^(beta*n*r)*(n-1)/[(C+b+1)n].

For fixed candidate parameters, take n arbitrarily large. A strictly smaller cut exponent contradicts this. Necessarily

    ld*c(S) >= 2*beta*min(|S|,|S^c|)                (2)

for EVERY nontrivial cut of every candidate satisfying the rated property. This is a necessary multicommodity cut condition, not a sufficient construction. For a hyperplane S={v:a·v=0}, a!=0, c(S)=2^k times w(a), where w(a)=#{i:a·g_i=1}. Hence ld*w(a)>=beta. Together with ld*D<=K*beta, the generator code a -> (a·g_i)_i has relative minimum distance >=1/K when beta,ld>0. In the zero-width degenerate case cut inequality still holds, but no relative quotient is claimed. For a spanning nondegenerate bank, this is a real named routing obstruction, not merely connectivity or a dimension count. It is compatible with good expander codes and does not disprove RatedCayleyRouting.

## Rated crossing: two opposed cut tests

The crossing tensor is the product of two named equality indicators (0=2,1=3). Both cuts {0,1}|{2,3} and {0,3}|{1,2} have full identity flattenings of size 2^(2n). A term with split p has rank bounds 2^(2(n-p)) and 2^(2p) respectively. For sufficiently accurate NormalForm, (1) therefore requires each of the two sums of these rank bounds to exceed the corresponding M*(hi-1)/(lo+hi). In particular if every p is in [delta*n,(1-delta)*n] for fixed delta>0 then J is at least a constant times 2^(2delta*n). This excludes some restricted split banks, not the actual general mixture of extreme p near0 and n. The two cuts are distinct tests; adding their ranks cannot alone resolve the unrestricted ring-identity problem.

## Archive connections

[constraint span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The proof is precisely the resource-pigeonhole obstruction anticipated by arithmetic tensor geometry, with a robust identity channel. It does not establish abc, Tate, or the cited routing propositions.
