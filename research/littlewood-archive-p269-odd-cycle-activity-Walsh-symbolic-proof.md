# S6 symbolic identity: complete activity-dependent Walsh coefficients

Read [March 5 S6](https://github.com/eliottcassidy2000/math/commit/98108d2631144e60ddf7dc8105ae07d9c6e07173), THM-015, the finite swap-polynomial proof through n=6 and its sign-convention warning. OCF was subsequently proved in literature (Grinberg–Stanley and Irving–Omar; [archive explainer](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/03-artifacts/explainers/03-odd-cycle-formula.md)). This is an independent direct coefficient proof with a NEW deformation at arbitrary activity u, rather than claiming OCF as an unsolved conjecture or rediscovering the [known H Walsh spectrum](https://github.com/eliottcassidy2000/math/blob/8fb1cc3cdb01bc14db242927c7c77626fdd30a30/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md).

For a tournament on n vertices write each oriented arc probability algebraically as (1+s_ij)/2 with s_ji=-s_ij, and define I_u=sum_F u^#cycles times product of arc factors over vertex-disjoint directed odd cycle packs (cycles length at least3, empty pack1). This is a multiaffine polynomial in the sign variables, even for arbitrary real signed inputs. Its coefficients are determined as follows.

## Full activity coefficient

The only possible nonzero Walsh monomial supports are linear forests of even-length paths. Degree-three junction cannot fit in a cycle collection. A closed marked support cycle must be an entire odd cycle of the collection: reverse its orientation, which negates its selected monomial. An odd-length marked path similarly reverses as a block in the containing cyclic order; all neighboring unselected arc factors contribute their constant term, so its coefficients cancel. Other blocks and their cyclic order remain fixed. These are involutions on expanded cycle collections, not on actual Hamilton paths.

Let selected even forest F have e marked edges, a nontrivial even paths and b=n-e-a singletons. Contract the path blocks as before. All blocks have odd vertex size, so each completed original odd cycle must have odd number of blocks. A one-block cycle is allowed only when the block is a marked path (then its closing edge completes an odd cycle of length at least3); it is forbidden for a bare singleton. A bare singleton may instead remain uncovered. Each marked path has two allowed orientations that give the same reference sign product sigma_F. Each selected arc contributes a factor 1/2; each arc between successive blocks in a cycle contributes another factor 1/2. Thus exactly
hat I_u(F) = sigma_F 2^(a-e) a! b! [x^a y^b] exp((1-u/2)y) ((1+(x+y)/2)/(1-(x+y)/2))^(u/2).
Here [x^a y^b] is a formal coefficient, so all values are polynomials in u. Derivation: directed cycles of odd length ell on named contracted blocks give (ell-1)! cyclic orders, weighted u/2^ell. Their labeled bivariate exponential generating function exponent is u sum_(ell odd>=1) ((x+y)/2)^ell/ell minus u*y/2 for forbidden bare one-cycle plus y for uncovered singletons. Exponentiate for independent cycles. Multiplying by the orientation and selected-arc factor gives the displayed law. For positive u every even forest coefficient is nonzero (e.g. close each marked path separately), up to the reference sign convention.

## OCF by cancellation of the singleton term at u=2

When u=2 the extra exp term disappears exactly. The remaining function equals (1+(x+y)/2)/(1-(x+y)/2), which has coefficient 2^(1-m) on (x+y)^m for m>=1. Thus at every nonempty board (m=a+b>=1),
hat I_2(F)=sigma_F 2^(a+1-n)(n-e)!.
The identical Hamilton path coefficient comes by expanding each directed permutation, reversing odd-length marked blocks to cancel, contracting even blocks and permuting all m blocks, with 2^a equal orientations. This proves full weighted multiaffine polynomial equality I_2=H, including S6's arc-flip identity as subtraction (and n=0 separately). It is a direct coefficient proof, not a finite extrapolation.

The activity2 is structurally distinguished. For a fixed e=4 and n=6, compare one four-edge path plus singleton (a,b)=(1,1) against two two-edge paths (2,0). Remove the known amplitude/sign factor 2^(a-e). The two normalized coefficients become u/2 and u²/4, respectively. They agree only u=0 or u=2, so activity2 is the unique positive activity where the separate marked/unmarked singleton register collapses in this way. No general equality between path counts and arbitrary activity is being claimed.

## Exact replay
The formal coefficient can be evaluated with integer partitions: let Q(a,b;u) be the weighted set-partition count of labeled blocks. Each odd group size ell is weighted u(ell-1)! except a lone bare singleton has weight2. Recursively pick the group containing the first marked block if any, otherwise first singleton; choose other members by binomial factors and recurse. Then hat I_u(F)=sigma_F 2^(a-n) Q. For n=2..6, compute I_u on every labeled tournament at u=1,2,3,4 from literal directed triangles/pentagons and disjoint triangle pairs, apply the Walsh transform independently and compare all degree masks with the integer coefficient above. All 135,464 comparisons agree.
```json
{
  "checks": 135464,
  "recs": [
    {
      "n": 2,
      "N": 2,
      "cycles": 0
    },
    {
      "n": 3,
      "N": 8,
      "cycles": 2
    },
    {
      "n": 4,
      "N": 64,
      "cycles": 8
    },
    {
      "n": 5,
      "N": 1024,
      "cycles": 44
    },
    {
      "n": 6,
      "N": 32768,
      "cycles": 184
    }
  ]
}
```
Lines of transfer: old swap polynomial, [arbitrary mixed derivative spectrum](https://github.com/eliottcassidy2000/each-problem/commit/9a201461521422610c57ff4500db38dc1aa7f110) and the ongoing [typed-port triangle gas](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f). At general activity the additional singleton variable is precisely the information lost at u=2. It supplies a new exact observer family, not a proof of Chan–Pak.
