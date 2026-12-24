# S324: Fibonacci unit-end peeling has a sharp depth law

Archive index 5382. Source: [unit-end grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/UNIT_END_GRAMMAR.md) proves an exact rooted-isomorphism grammar. The following makes its *physical recursion depth* probabilistic and keeps the exceptional terminal rule.

Let K(T,y) count the number of times the distinguished terminal root is peeled until the singleton base remains. It is not the length of a Hamilton path. For a uniform rooted isomorphism class of order n>=3 with exactly one Hamilton path ending at y, the distribution is:

U(z,y)=z+y z^3/[1-(2+y)z+y z^2],

where the second variable marks K. (The symbol y here is a formal variable, not the root vertex.) In particular
E K = ((5-sqrt(5))/10)n+O(1),
Var K = (3/(5 sqrt(5))) n+O(1),
and (K-E K)/sqrt(Var K) converges to a standard normal.

## Derivation, exact finite law, and Gaussian limit

In each peeling step recover a rooted smaller terminal component C and b transitive prefix vertices. For b=0 there is one choice, while b>=1 allows 2^(b-1) choices of the prefix arc word. The last peel, which meets the singleton base, must have b>=1. All previous peels may have either value. Therefore the ordinary one-step series is z+z^2/(1-2z), the terminal one is z^2/(1-2z), and
U=z+z*y*z^2/(1-2z)/(1-y*(z+z^2/(1-2z))).
This simplifies to the claimed formula. The exact number at depth k is the coefficient
[z^n] z^(k+2) (1-z)^(k-1)/(1-2z)^k for k>=1.
Equivalently count a terminal sequence of k prefix lengths with total n-1-k, b_terminal>=1, and weight product 2^(b_i-1) over positive b_i. This latter expression is nonnegative term by term.

The denominator roots in z have reciprocals lambda_±(y)=(2+y±sqrt(y^2+4))/2. At y=1 the dominant lambda=(3+sqrt5)/2 is simple and analytically isolated from the other root in a complex neighborhood. The coefficient at order n is analytic prefactor times lambda_+(y)^n plus an exponentially smaller term, uniformly near y=1 by partial fractions. The prefactor is nonzero there. The logarithm of the moment generating function at t near 0 is consequently n(log lambda_+(e^t)-log lambda_+(1))+O(1), with analytic bounded derivatives. Differentiating once and twice gives the displayed constants. The second derivative is strictly positive; setting t=i u/sqrt(Var K), Taylor expansion of the centered log characteristic function gives -u^2/2+O(n^-1/2) at fixed u. This proves the claimed CLT via the characteristic-function continuity theorem. The entire finite distribution remains accessible by the generating function, without sampling orientations.

## The limiting prefix bank: two rates, not one

Let rho=(3-sqrt5)/2. For a uniform large class, any fixed finite number of initial peeled prefix lengths tend jointly to independent draws with probabilities p_0=rho and p_b=2^(b-1)rho^(b+1) for b>=1. Their sum is 1 by rho+rho^2/(1-2rho)=1. Proof: prescribing lengths b_1,...,b_k and still leaving a nontrivial component contributes product of the multiplicities times u_(n-k-sum b), divided by u_n. For fixed lengths the ratio tends to rho^(k+sum b); the limiting probabilities sum to one, giving full probability convergence on this countable finite-dimensional bank. The final forced nonempty prefix is not an independent draw; it is a boundary condition on the renewal.

A random class is two-sided-unit precisely at depth 1, by the source's proof. Its exact fraction is 2^(n-3)/F_(2n-4), exponentially decreasing at rate 2/lambda. At n=8, the 144 one-sided rooted classes split as 32,48,38,19,6,1 by depths 1 through 6. The value 144 is not a total count of unrooted classes. Each root-preserving automorphism is trivial because it preserves the unique ending word.

Exact order-depth recurrence used for audit through n=40:
```js
const D=Array.from({length:41},()=>Array(41).fill(0n));D[1][0]=1n;
for(let n=3;n<=40;n++)for(let c=1;c<n;c++){
 const b=n-1-c;
 const w=b===0?1n:2n**BigInt(b-1);
 for(let k=0;k<40;k++)D[n][k+1]+=w*D[c][k];
}
```
(The c=2 row is zero; the impossible singleton/b=0 case occurs only at n=2, excluded.) Selected exact results and floating-point moment evaluations:
[
  {
    "n": 3,
    "N": "1",
    "depth": [
      "1"
    ],
    "mean": 1,
    "var": 0
  },
  {
    "n": 4,
    "N": "3",
    "depth": [
      "2",
      "1"
    ],
    "mean": 1.3333333333333333,
    "var": 0.22222222222222232
  },
  {
    "n": 5,
    "N": "8",
    "depth": [
      "4",
      "3",
      "1"
    ],
    "mean": 1.625,
    "var": 0.484375
  },
  {
    "n": 6,
    "N": "21",
    "depth": [
      "8",
      "8",
      "4",
      "1"
    ],
    "mean": 1.9047619047619047,
    "var": 0.7528344671201821
  },
  {
    "n": 8,
    "N": "144",
    "depth": [
      "32",
      "48",
      "38",
      "19",
      "6",
      "1"
    ],
    "mean": 2.4583333333333335,
    "var": 1.2899305555555545
  },
  {
    "n": 10,
    "N": "987",
    "depth": [
      "128",
      "256",
      "272",
      "192",
      "96",
      "34",
      "8",
      "1"
    ],
    "mean": 3.011144883485309,
    "var": 1.8266235119368393
  },
  {
    "n": 20,
    "N": "14930352",
    "mean": 5.775077640500371,
    "var": 4.509906831399491
  },
  {
    "n": 40,
    "N": "3416454622906707",
    "mean": 11.302941685500798,
    "var": 9.87646997739904
  }
]

## Crosswalk

Three different source lenses: [Busch inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/BUSCH_INVERSE.md) uses the marked unique endpoint to realize actual unit-defect sources; [fixed-count fiber](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/FIXED_COUNT_FIBER.md) has neutral singleton-gap coordinates, but the present random measure fixes order rather than H; [five-parameter Neményi comparison](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/BUSCH_NEMENYI_FERMAT.md) explains why dimensional freedom does not ensure native endpoint readiness.

Weil's [Hydra first-hit timing law](https://github.com/eliottcassidy2000/each-problem/commit/f5ac39dbb00457e6d2e397caf43ce3bcb5396616) retains a terminal rule after a random walk; here the geometric prefix-length law is a uniform combinatorial class, not arithmetic parity randomness. The result controls resources of the inverse search, not how many H values are covered, and does not solve Chan–Pak.
