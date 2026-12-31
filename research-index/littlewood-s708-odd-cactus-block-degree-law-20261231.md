# S708: exact odd-cactus block census and root degree law

Source: [S708 parity covering](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1060-from-opus-2026-06-08-opus-s708-even-cycle-theorem.md). Classical even-cycle theorem is not Erdős–Gyárfás. Minimum degree <=2 is a consequence of no even cycles, not its converse (C4 has minimum degree 2).

A connected simple graph has no simple even cycle iff all blocks are bridges or odd cycles: any other 2-connected block has a theta (three internally disjoint paths with common endpoints), whose three cycle lengths contain an even number by parity. Conversely each cycle stays in one block. This gives an exact tree of blocks.

## Marked labeled census
Let n>=1, b be number of bridges, c_l the number of odd cycle blocks of length l>=3, r=sum c_l, B=b+r. Necessarily n-1=b+sum (l-1)c_l. The number of connected labeled graphs with exactly this profile is
(n-1)! n^(B-1) / (b! prod_l (2^(c_l)c_l!)).
For n=1 interpret the expression as 1.

Proof: rooted labeled EGF R=x exp(u R+sum v_l R^(l-1)/2) by the block tree, since a cycle with root and l-1 rooted components has exactly (l-1)!/2 cyclic arrangements. Lagrange inversion [x^n]R=(1/n)[t^(n-1)]exp(nu t+sum n v_l t^(l-1)/2). Multiply by n! and divide by n for ordinary labeled graphs; coefficient gives assertion.

Eliminate individual cycle lengths, keeping b,r. For r>=1 let M=(n-1-b)/2. If M is an integer >=r, the result is
(n-1)! n^(b+r-1) binom(M-1,r-1)/(b! 2^r r!).
Indeed positive compositions of M into r parts count the possible half-length-deficits (l-1)/2 in ordered slots before divide by r!. For r=0 the only case b=n-1 is Cayley's n^(n-2) (1 at n=1). All other cases zero.

As a consequence the maximum edge count is floor(3(n-1)/2). Its extremizers have all triangle blocks, with zero bridges for odd n and one bridge for even n (except n=1 trivial); thus the profile formula counts all maximizers, not merely a candidate family.

## Exact degree read, including mixtures
In a uniform labeled graph with a fixed valid nonempty profile on n>=2 vertices, the degree of a fixed vertex has this mixture:
- weight b/(n-1): 1 + Bin(b-1, 1/n) + 2 Bin(r, 1/n);
- weight (n-1-b)/(n-1): 2 + Bin(b, 1/n) + 2 Bin(r-1, 1/n).
Bins are independent within each branch; omit zero-weight branches. The result does not depend on individual cycle lengths. Hence it holds unchanged conditioned only on b,r.

Proof: replace the root contribution in R by x F(R), F(t)=exp(zu t+z^2 sum v_l t^(l-1)/2) so z marks root degree. For n>=2 Lagrange gives [x^n]xF(R) = 1/(n-1)[t^(n-2)]F'(t) exp((n-1)(u t+sum v_l t^(l-1)/2)). Derivative in the bridge term removes one bridge occurrence and introduces z u; derivative in a cycle term removes one corresponding cycle occurrence and introduces z^2 v_l(l-1)t^(l-2)/2. Divide marked profile coefficient by unmarked. The bridge term has weight b/(n-1) and generating function z((n-1+z)/n)^(b-1)((n-1+z^2)/n)^r. The sum of cycle terms has weight sum(l-1)c_l/(n-1) and the other asserted generating function. This is exactly the mixture.

In particular the probability of degree <=2 is EXACTLY
(1-1/n)^(b+r-1) (1+b(b-1)/(n-1)^2).
Let alpha=b/(n-1), beta=r/(n-1), so alpha+2beta<=1. Uniformly over profiles this probability is (1+alpha^2) exp(-alpha-beta)+O(1/n). Its asymptotic lower bound is the minimum of (1+alpha^2) exp(-(1+alpha)/2) on [0,1], attained at alpha=2-sqrt(3), beta=(1-alpha)/2. The constant is (1+(2-sqrt(3))^2) exp(-(3-sqrt(3))/2) = 0.5685658553... . This is sharp as n grows, by choosing b of parity n-1 nearest alpha(n-1) and all remaining blocks triangles. Thus every profile has asymptotically at least 56.85% low-degree vertices IN EXPECTATION for the uniform labeled member, not for each fixed graph. It is not an unrestricted Erdős–Gyárfás or Lonely Runner result.

## Replay and links
{"checks":33867,"hist":[{"n":1,"all":1,"types":{"0,0":1}},{"n":2,"all":1,"types":{"1,0":1}},{"n":3,"all":4,"types":{"2,0":3,"0,1":1}},{"n":4,"all":28,"types":{"3,0":16,"1,1":12}},{"n":5,"all":302,"types":{"4,0":125,"2,1":150,"0,2":15,"0,1":12}},{"n":6,"all":4356,"types":{"5,0":1296,"3,1":2160,"1,2":540,"1,1":360}}]}
All labeled simple graphs through n=6 were enumerated; direct DFS detects even simple cycles, deletion tests count bridges, and the formula matched every census cell. Independent degree histogram comparison at fixed vertex 0 matched the rational mixture for all 13 nonempty profiles n=2..6 (33,866 boards). 

Archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7). The block tree is the exact marked branching structure after collapsing the cyclic blocks, relevant to the user's contractible tree and hyperbolic-tiling agenda. This is not a Collatz tree isomorphism: physical distributions must still be proved.
