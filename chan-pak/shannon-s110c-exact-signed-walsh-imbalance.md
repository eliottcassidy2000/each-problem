# S110c: the entire positive/negative Walsh-support imbalance
Source: [actual archived program and output](https://github.com/eliottcassidy2000/math/commit/19443d9b5f048c38fd18d59f194a0269928c3a89). The prose says 30 positive and 30 negative at n=5 degree four, but its own printed census says 34 and 26. This is not a rounding error. The old global reversal argument misses independent component reversals.

Let N(S) be the integer signed count of labeled Hamilton permutations containing the undirected selected edge set S, with sign + on ascending selected edges and - on descending. Its normalized Fourier coefficient is N(S)/n!. A nonzero S is exactly a disjoint union of r nonempty even-edge paths; if their lengths are 2j_i, sum j_i=k, the magnitude is 2^r (n-2k)! (contract the paths and orient each independently). If a component has odd length its independent reversal cancels; if S is not a linear forest no permutation contains it.

## Exact sign imbalance, not just energy
For fixed k,r with 1<=r<=min(k,n-2k), let B_{n,k,r} be the number of nonzero supports with positive N minus the number with negative N. Then
```
B_{n,k,r} = (n)_(2k+r)/(2^r r!) [z^(2k+r)] (tanh(z)-z)^r.
T_{n,k,r} = (n)_(2k+r)/(2^r r!) binom(k-1,r-1).
```
Consequently the positive and negative counts respectively are (T+B)/2 and (T-B)/2. The exact amplitude distribution is obtained without enumerating tournaments.

Proof: enumerate ordered lists of r paths, each with an ordered sequence of 2j+1 distinct labels. Each unordered unoriented support occurs exactly 2^r r! times, all with the same sign. Conditional on disjoint label sets, the relative orders within the paths are independent uniform permutations. For a block of odd length m=2j+1 the signed average is A_m(-1)/m!, where A_m is the Eulerian polynomial counted by descents. The Eulerian exponential generating identity at -1 gives sum_{m>=1} A_m(-1) z^m/m! = tanh z (also obtained from the Eulerian recurrence). Removing the singleton term z chooses nonempty even-edge components. Summing over the compositions of k proves both identities. In particular sign B=(-1)^k for all allowed k,r, since the tangent numbers are strictly positive. This holds in the conventional ascending label gauge; arbitrary reversal of one reference edge changes this sign statistic, whereas energy is invariant.

The relative imbalance at fixed k as n grows tends to (-1/3)^k: r=k dominates and each wedge has signed mean -1/3. The sign distribution is never exactly balanced at any nonempty nonzero even degree in this gauge. Thus path reversal alone neither pairs positive with negative supports nor gives the old scalar energy extrapolation.

## Replay
Direct enumeration of all permutations and subsets of their n-1 edges for n<=8, summing signed incidences by edge mask, yields the following degree: (+,-) counts:
- n=3: 2:(1,2)
- n=4: 2:(4,8)
- n=5: 2:(10,20), 4:(34,26)
- n=6: 2:(20,40), 4:(254,196)
- n=7: 2:(35,70), 4:(1064,826), 6:(1192,1328)
- n=8: 2:(56,112), 4:(3304,2576), 6:(14352,15888).
For example n=5 degree four has B=8, exactly the source's printed result; n=6 splits B=48 from one block and B=10 from two wedges. This is a signed coordinate census, not a claim of arbitrary Hamilton-count attainability or a global probability of a named count.

The [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [nested signed support read](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), and [ordered fibre boundary](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) illustrate the distinction between counting signed physical words and collapsing them to unsigned totals. No analogous all-integer Collatz conclusion is inferred.
