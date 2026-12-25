# Transfer 371 — KPS S25h: triangle-count change is exactly a boundary divergence

[Source S25h](https://github.com/eliottcassidy2000/math/commit/ff54f4c4b00e08b4fd8278e93da7856e2453987d) gave the odd GS antipodal bipartition and a binomial difference law, asking for the missing algebraic evenness argument. A score identity proves both, and extends to arbitrary fixed-arc skeletons without a triangle type analysis.

Let F be any subset of arcs held fixed while all other tournament arcs are reversed. Write d_i for the initial outdegree, and delta_i=out_F(i)-in_F(i) for the fixed skeleton's signed divergence. The new outdegree is d'_i=n-1+delta_i-d_i. For every tournament c3=binom(n,3)-sum_i binom(d_i,2), by the unique source of each transitive triple. Subtract the two score sums, noting sum delta_i=0 and sum d_i=n(n-1)/2. The exact identity is

  c3(T')-c3(T) = sum_i delta_i d_i - (1/2)sum_i delta_i².

If eta_i denotes the divergence of the flippable arcs, d_i=(n-1+delta_i+eta_i)/2, hence equivalently
  Delta c3=(1/2) sum_i delta_i eta_i
           =(1/2) sum_(free oriented arc i→j)(delta_i-delta_j).
Interior fixed arcs with zero divergence enter only through the definition of what is free. In particular any balanced held skeleton gives Delta c3=0 for every orientation of the other arcs. This gives an exact independent-sign distribution for arbitrary fixed skeletons under a fair free-arc model: the moment generating function is the product of cosh(t(delta_i-delta_j)/2) over free unordered contacts. Its variance is (1/4)sum_free(delta_i-delta_j)². If orbit constraints identify free signs, first collect their signed weights within each orbit and then use one cosh factor per independent bit.

## Hamilton backbone and GS

For a fixed forward Hamilton backbone 0→1→...→n-1, only delta_0=1 and delta_(n-1)=-1 are nonzero. Thus for *every* tiling, without any GS condition,
  Delta c3 = d_0-d_(n-1)-1.
This is the unaggregated endpoint identity. Under GS reflection (reverse site order, exchange arc direction), d_(n-1)=n-1-d_0, hence
  Delta c3=2d_0-n.
On the GS bit cube the n-2 nonbackbone contacts from site 0 belong to distinct independent reflection orbits; d_0=1+Bin(n-2,1/2). Therefore Delta c3=2Bin(n-2,1/2)-(n-2). At odd n it is always odd, proving the bipartition of the GS antipodal class graph; at even n it is even, which by itself does not imply bipartiteness or its failure. Also the number of zero-difference GS tilings is 2^(k-(n-2))*binom(n-2,(n-2)/2) for even n, where k is the dimension of the GS free cube.

On the unrestricted fair tiling cube the common endpoint arc contributes a fair ±1; each other nonbackbone endpoint arc contributes a fair ±1/2. Thus Delta c3 has law (2X-1)+B-C for independent X~Bern(1/2), B,C~Bin(n-3,1/2), and variance (n-1)/2 for n>=3. GS doubles the leading variance to n-2 because the two endpoint records are linked, not independent. This separates the joint register from an aggregate binomial coincidence.

Finally the coefficient theorem w_(n-3)=(n-2)![2c3-binom(n,3)/2] immediately gives Delta w_(n-3)=2(n-2)! Delta c3. So the graph's bipartition comes from the first nontrivial skew-path coefficient as well; no spectral maximizer result follows.

Three archive lenses: [basepath regularity theorem](https://github.com/eliottcassidy2000/math/commit/e26244474a308c54cf913ae18a78fc6e1d855fae) retains the basepath constraint; [determinant Helly entropy ledger](https://github.com/eliottcassidy2000/math/commit/f632b6e16334d9249c4b129dc0a233be8d6da191) illustrates why independent factors can be multiplied only after identifying shared orbit bits; [three-channel representation audit](https://github.com/eliottcassidy2000/math/commit/e547aabea0be972f59929548f3ad3092837e025c) cautions against promoting a finite numerical echo to a universal theorem. Hadamard's [cotree score repair](https://github.com/eliottcassidy2000/each-problem/commit/10d71783fd7544bc8286911cd72d55e236412f9d) likewise keeps a named boundary load; here the entire difference is its exact divergence pairing.
