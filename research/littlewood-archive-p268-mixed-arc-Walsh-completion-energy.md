# S5 arc flips: exact mixed-derivative completion spectrum

[March 5 S5](https://github.com/eliottcassidy2000/math/commit/9a8253c4c69664f5a3069920d8b1d234442d3b70), PROP-001, A-clique odd-cycle complement weights, and the contiguous-block dead end. The OCF itself is now known; this note extends the actual marked arc flip to arbitrary simultaneous marked derivatives. The input is the already established [even path forest Walsh formula](https://github.com/eliottcassidy2000/math/blob/8fb1cc3cdb01bc14db242927c7c77626fdd30a30/05-knowledge/results/kaczynski_hamilton_path_even_forest_walsh_spectrum_20261212.md), also [THM-848](https://github.com/eliottcassidy2000/math/blob/8fb1cc3cdb01bc14db242927c7c77626fdd30a30/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md). Previous [Littlewood deletion forest census](https://github.com/eliottcassidy2000/math/blob/8fb1cc3cdb01bc14db242927c7c77626fdd30a30/05-knowledge/results/littlewood_hamilton_noise_deletion_forest_census_20261212.md) separated component counts; here the new quantity is the entire completion score for a SPECIFIED marked set F of arcs.

For independent fair orientation signs let D_F=prod_{e in F} ∂_e, with ∂_e=(value at +1 minus value at -1)/2. Walsh monomials containing F survive with F removed. Let F be a linear forest (otherwise the derivative vanishes identically). Its components are o odd-length nontrivial paths, a even-length nontrivial paths, and b singleton sites. Regard all these B=o+a+b named blocks as vertices for completion. A completed even path forest G contains F; each component is a sequence of original blocks joined end-to-end, with the original nontrivial blocks oriented. If a completed component contains i odd, j even nontrivial, k singletons, its length parity is j+k-1 mod2. Thus it is even iff j+k is odd.

For a fixed subset of i+j+k=l labeled blocks with j+k odd, the number of completed paths is l! 2^(i+j-1) by order, orientations and reversal; the single singleton is an exception, count1. The square of the Walsh amplitude contributes 4 for each nontrivial completed path. Consequently the ordinary rational EGF for one completed component, with its square-amplitude factor, is
C(x,y,z)=1/(1-2x-2y-z)-1/(1-2x+2y+z)-z.
The odd projection accounts for j+k odd; the singleton correction changes coefficient 2 to 1. Then the weighted count of all completions with g final components is
W_g=o!a!b! [x^o y^a z^b] C(x,y,z)^g/g!.
Every completion has |G|=n-g, hence exact squared Walsh mass of D_F at remaining degree B-g:
E_g=(g!)² W_g / 2^(2n-2).
This follows from the known coefficient 2^(#nontrivial G components)(n-|G|)!/2^(n-1), taking its square. No overlap of completion monomials: F is fixed and each G uniquely specifies the remaining edges. The complete noise covariance (including squared conditional mean) of D_F between two fair cores at edgewise sign correlation rho is sum_g E_g rho^(B-g). Subtract the constant term for centered covariance. This is an all-order marked derivative formula, not only the unmarked global path spectrum.

## Exact minimum completion and parity fence

If h=a+b=0, no completion is possible since every component requires an odd positive number of even anchors. This includes a spanning perfect matching of odd edges. If h>0, g must satisfy 1<=g<=h and g=h mod2; every such g is achievable by partitioning the h even anchors into g groups of odd size, placing the odd blocks arbitrarily. Thus possible additional degrees are o,o+2,...,B-g_min, where g_min is1 if h odd and2 if h even. In particular the minimum degree is EXACTLY the number o of odd marked path components. For the first surviving degree g=h,
W_h=4^a o! [u^o] (1-2u)^(-2a) (2(1-2u)^(-2)-1)^b.
Reason: one even anchor per group, ordered odd blocks before and after it. Nontrivial anchor fixes reversal; occupied singleton divides by2 and contributes4 in square amplitude. Empty singleton contributes1. This proves the formula including o=0, where W_h=4^a.

A single marked arc has deficit1, two adjacent marks with even length path deficit0, two disjoint arcs deficit2 if there is an unused even anchor; the spanning perfect matching has zero derivative. More generally even path components can be chained with odd blocks, so the repair distance is not simply total arc count. Compare [Hardy's physical slot law](https://github.com/eliottcassidy2000/each-problem/commit/76ee8e612ec5a80acd146fc9e5752c827869130c) and [Gauss's integral gate](https://github.com/eliottcassidy2000/each-problem/commit/94adf5eee6fb42045ad6d295611788a9c6dd6825): additional marked information is required by the parity of blocks, not by a scalar bound. Related original S5 A-clique fact: a path cannot realize three marked arcs incident to one vertex, nor an entire marked closed cycle; the present calculation refines that hard zero.

## Exact replay
For every n=2..6 enumerate all edge subsets G that are linear forests of even paths. Place 4^c(n-|G|)!² in the degree-|G| array at G, then apply the superset zeta transform (for each edge e, add data[S union {e}] into data[S] when e notin S). For every mark F and every degree, compare with the recurrence for W_g: take a distinguished original component, enumerate triples (i,j,k) selecting its containing final component (binomial choices of remaining labeled blocks), use group weight l! 2^(i+j+1), or1 for a lone singleton, and recurse on other groups. Compare exact integers before common power-of-two division. All 202,012 degree-by-mask checks agree.
```json
{
  "checks": 202012,
  "rows": [
    {
      "n": 2,
      "N": 2,
      "dead": 0
    },
    {
      "n": 3,
      "N": 8,
      "dead": 1
    },
    {
      "n": 4,
      "N": 64,
      "dead": 30
    },
    {
      "n": 5,
      "N": 1024,
      "dead": 818
    },
    {
      "n": 6,
      "N": 32768,
      "dead": 31282
    }
  ],
  "examples": [
    {
      "o": 1,
      "a": 0,
      "b": 1,
      "weights": [
        0,
        8,
        0
      ]
    },
    {
      "o": 2,
      "a": 0,
      "b": 1,
      "weights": [
        0,
        48,
        0,
        0
      ]
    },
    {
      "o": 2,
      "a": 0,
      "b": 0,
      "weights": [
        0,
        0,
        0
      ]
    },
    {
      "o": 1,
      "a": 1,
      "b": 0,
      "weights": [
        0,
        16,
        0
      ]
    },
    {
      "o": 2,
      "a": 1,
      "b": 1,
      "weights": [
        0,
        0,
        544,
        0,
        0
      ]
    },
    {
      "o": 3,
      "a": 0,
      "b": 3,
      "weights": [
        0,
        11520,
        0,
        11136,
        0,
        0,
        0
      ]
    }
  ]
}
```
No new Chan–Pak or global extremality claim. The extension is a finite exact completion law at arbitrary size; it quantifies when marked derivatives carry genuinely new information.
