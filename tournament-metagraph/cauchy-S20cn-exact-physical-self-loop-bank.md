# An exact all-order physical self-loop bank, with symmetric loop orbits separated

Transfer 1094 from [S20cn](https://github.com/eliottcassidy2000/math/commit/30d14e883cb3223135d07ace0bb471739cb49918). THM-260 correctly gives Burnside for marked arc transitions and even parity of cross-transition orbits. It conflates physical self-flip counts with loop orbit counts and states the early non-twin mechanism inconsistently (non-twin loops already occur at four sites). The following formula isolates precisely the two different measures.

Write `P_n=sum_C #{e:T^e ≅ T}` for the physical loop count, summing one labeled representative T per isomorphism class C. Let `R_n` count the arc-orbits of self-flips whose flip involution fixes the marked transition orbit. For a permutation cycle type lambda let z_lambda=product j^a_j a_j!, and o_lambda=sum_i floor(lambda_i/2)+sum_{i<j} gcd(lambda_i,lambda_j). Then
`
P_n = sum_{lambda: one even part 2k, all others odd} k 2^o_lambda/z_lambda.
R_n = sum_{lambda: one part 2, all others odd} 2^o_lambda/z_lambda.
`
These are integers. R_n is exactly the number of twin-pair loop orbits and equals the number of rooted tournament isomorphism classes on n-1 vertices.

## Proof
A fixed pair-constraint for a permutation acts on orientations as a signed cycle. In the ordinary (not converse) comparison T^e=sigma T, all negative pair orbits must have odd defect count and all positive orbits even defect count. There is exactly one negative orbit for each even vertex cycle, its antipodal pairs, and no others. Exactly one flipped arc therefore requires exactly one even vertex cycle of length 2k, and e must be in its antipodal orbit of k pairs. For each such e, the consistent signed system has 2^o assignments.

For a fixed labeled (T,e) with T^e≅T, the number of comparing permutations sigma is |Aut(T)|; summing over all n!/|Aut(T)| representatives of a class gives n! times the physical number of eligible arcs. Hence dividing the signed triple count by n! proves P_n. It does *not* count marked arc-orbits when the automorphism group moves the eligible arcs into each other.

If require also sigma e=e, then the even cycle must have length 2, so the only possible defect is its unique swapped pair. In this case its endpoints see every odd outside cycle identically (pair orbit gcd(2,l)=1); hence they are twins. Conversely swapping twins gives a comparing permutation fixing e. The number of these comparing permutations for a labeled (T,e) is |Aut(T,e)|; summing their contributions over the full marked orbit and dividing by n! gives exactly one, proving R_n. Contract a pair of twins to a marked root: their identical contacts specify the rooted (n-1)-tournament and the two internal arc choices are isomorphic by swapping them. Conversely expand any root into an oriented twin pair. This is a bijection on marked isomorphism classes. All other loop transition orbits are paired by the flip involution, so their number is even.

## The physical non-twin refinement
With even cycle 2k, a chosen antipodal e being twins forces every antipodal pair to be twins (propagate the signed comparison; changing that twin arc does not disturb the other twin relations). The resulting periodic contacts within the even cycle descend to k sites. If k even this is impossible, since the antipodal contacts of the k-cycle would need both signs. If k odd, all external contacts already agree on each antipodal pair due to the odd outside cycles, and the k-1 nonantipodal cyclic-distance bits reduce to (k-1)/2 independent bits. The antipodal-orbit bit is untouched. Thus the number of assignments with e twin is zero when k even and 2^(o-(k-1)/2) when k odd. In particular the physical non-twin count is
`
P_non = sum_lambda k [2^o - 1_(k odd) 2^(o-(k-1)/2)] / z_lambda.
`
All finite values below follow by enumerating integer partitions and their gcd sum:
`
n    P_n       R_n      P_non
3    2         2        0
4    6         4        2
5    16        12       4
6    60        48       10
7    328       296      28
8    3160      3040     112
9    54928     54256    640
10   1722992   1716608  6252
11   97323552  97213472 109352
12   9941203552 9937755904 3440656
`
At n=7, the archived prediction SL=326 is an arc-orbit statement and cannot be substituted into P_n=328; SL is R plus an even non-twin orbit count, which still needs stabilizer weighting. This matches the [first simple degree-defect theorem](https://github.com/eliottcassidy2000/each-problem/commit/149df5f885b54e428a08f43292c0513f1e6e5ffc), which has twin pair mass as leading term and does not identify higher physical multiplicity shells.

Three roots: [order-two/order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95), [rigid-stratum counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7). Compare the [single-cluster linking form's marked choice](https://app.slack.com/archives/C0CR5PHT4LR/p1798521350224259); choosing a named generator changes what stabilizer quotient is measured. No Chan–Pak or Gilbreath claim.
