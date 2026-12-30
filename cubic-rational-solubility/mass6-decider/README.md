# Exact rational-zero CLI for cubic coefficient mass ≤6

A practical executable companion to the finite witness-height results. The program accepts integral polynomials of arbitrary represented finite arity, total degree at most three and coefficient ℓ₁-mass at most six **after collecting like terms**. It returns either a checked affine rational zero or a certified exhaustive negative decision within this fixed domain. It never treats an unsupported input as insoluble.

This is a **fixed-mass-six decider**, not a solution of the unrestricted primitive-recursive rational-solubility problem. The finite height theorems are the mathematical justification for an exhaustive negative answer. The CLI is not a Lean-formalized proof generator; it emits the applied bound and search counts so the negative search can be replayed.

## Run

Requires Node.js with BigInt support. No dependencies.

```sh
node mass6-decider.cjs input.json
# or
cat input.json | node mass6-decider.cjs
# tests
node mass6-decider.test.cjs
```

Both positive and negative decisions exit with code 0. Malformed input or out-of-scope input prints a JSON error to stderr and exits 2. An internal error exits 1.

## Input

One JSON object with fields `arity` and `terms`. Each term has an integral `coefficient` (JSON safe integer or signed decimal string) and an `exponents` array of length arity containing nonnegative safe integers. Exponent zero means the variable is absent in that monomial. Use an all-zero exponent array for a constant. Variables are ordered 0,…,arity−1. Empty term list is the zero polynomial; arity zero is allowed.

For example, the sharp mass-six polynomial 1−2x−y²−x³−y³:

```json
{
  "arity": 2,
  "terms": [
    {"coefficient": 1, "exponents": [0,0]},
    {"coefficient": -2, "exponents": [1,0]},
    {"coefficient": -1, "exponents": [0,2]},
    {"coefficient": -1, "exponents": [3,0]},
    {"coefficient": -1, "exponents": [0,3]}
  ]
}
```

Repeated monomials are combined using BigInt. Zero coefficients and cancellations are discarded before the mass and degree guards. Large decimal-string coefficients are accepted if their collected coefficients are in scope. Unsafe JSON numeric coefficients are rejected rather than rounded. Arity is not mathematically bounded by six: all provided exponent arrays must have the specified finite length and be representable in JavaScript.

## Output

For the example above, the exact result is:

```json
{
  "mass": 6,
  "degree": 3,
  "arity": 2,
  "activeVariables": [0,1],
  "status": "soluble",
  "method": "bounded-rational-root-search",
  "witness": [
    {"numerator":"25","denominator":"63"},
    {"numerator":"-46","denominator":"63"}
  ],
  "height": 63,
  "heightBound": 63,
  "rootVariable": 0,
  "gridSize": 4911,
  "testedPrefixes": "4813",
  "testedRootCandidates": "92806"
}
```

Numerators and positive denominators are reduced decimal strings. The witness contains every original coordinate; unused coordinates are zero. Every returned witness is internally re-evaluated by exact rational arithmetic. A negative answer has status `insoluble` and either method `nonzero-constant` or `certified-bounded-exhaustion`. In the latter case `testedPrefixes` must equal `gridSize^(activeVariables.length−1)`. The root trial count is an integer string; constant-zero specializations can return a zero root immediately.

You can also use the CommonJS functions:

```js
const {solve,solveJSON,verify}=require("./mass6-decider.cjs");
const result=solve({arity:1,terms:[
  {coefficient:4,exponents:[2]},{coefficient:-1,exponents:[0]}
]});
console.log(result);
console.log(verify({arity:1,terms:[
  {coefficient:4,exponents:[2]},{coefficient:-1,exponents:[0]}
]},result.witness));
```

## How the decision is made

1. Collect identical terms exactly, check the supported mass and degree, and remove unused coordinates.
2. If the constant vanishes, return the origin. A nonzero constant polynomial has no zero.
3. If any active variable occurs only linearly, write the equation xg(y)+h(y)=0. Since g≠0 has individual degrees at most two, the {−1,0,1} grid on the variables actually used in g contains a point where g≠0 (successive univariate root bounds). Set x=−h/g and all other unused coordinates zero. Its height is bounded by the split coefficient masses.
4. Otherwise every active variable needs a monomial with exponent ≥2, and degree three means one monomial can mark at most one variable. Nonzero constant leaves at most five marked active variables. A single nonlinear active variable uses rational-root bound S−1.
5. For the hard cases with at least two active variables, use this finite upper-bound table (entries need not be sharp for every subcase):

| Mass | nonlinear active variables | Degree 2 | Degree 3 |
|---|---:|---:|---:|
| ≤4 | 2 or 3 | 9 | 9 |
| 5 | 2 | 4 | 56 |
| 5 | 3 | 11 | 11 |
| 5 | 4 | 3 | 3 |
| 6 | 2 | 4 | 63 |
| 6 | 3 | 3 | 23 |
| 6 | 4 | 4 | 4 |
| 6 | 5 | 2 | 2 |

6. Choose one coordinate as the final root variable, preferring least individual degree. Enumerate each reduced rational point of height≤H in the other coordinates. Clear their denominators in the univariate polynomial with BigInt. At a field specialization where its constant is zero, the root zero is valid. If it is a nonzero constant, reject that prefix. Otherwise divide the coefficient gcd and apply the rational-root theorem: a reduced nonzero numerator divides the constant, and its positive denominator divides the actual leading coefficient. Enumerate those divisors bounded by H, both signs, test gcd and exact homogeneous evaluation. Exhaustion certifies no solution of height≤H. The finite shell theorem then certifies no affine rational zero, not just failure of a heuristic search.

The bounds refer to the [all-arity mass-six coverage ledger](https://github.com/eliottcassidy2000/each-problem/commit/d3850a65709382a1c156a02114f18d3c13620888), [mass-five reviewed theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/f106c6fb3d6d37f9ad925ee2362c0a6635a18c90), [mass-six bivariate cubic](https://github.com/eliottcassidy2000/each-problem/commit/b3bbc3727e3bef1c862b70386b4934d6d6452cac), [bivariate quadratic](https://github.com/eliottcassidy2000/each-problem/commit/e836d91a03930fa5657504001bdae73922858bdf), [ternary cubic](https://github.com/eliottcassidy2000/each-problem/commit/88f12503262aef51af44ad637315f652eabf42ee), [ternary quadratic](https://github.com/eliottcassidy2000/each-problem/commit/b81a37ac0aee6be2a256a63faee685432173600f), [four-variable shell](https://github.com/eliottcassidy2000/each-problem/commit/ca03dfcf923a8714f1c8dab87accc70d3dcc1ba4), and [five-variable sharpening](https://github.com/eliottcassidy2000/each-problem/commit/983b835ce0a549de54edf9311eafa5814932cfc2). The arithmetic proof of the height table uses established rank-zero results where needed, not BSD or a solver oracle.

## Verification

The 21 test cases exercise the same exported `main` entry point as the CLI. They check both the sharp mass-six height63 and mass-five height56 examples, a globally insoluble locally soluble flexless cubic, the Fermat-fourth-power obstruction, a sharp ternary height23 point, marked five-variable cases, a nontrivial linear coefficient grid, unused/large represented arity, duplicate cancellation, constants, malformed JSON and rejected unsupported inputs. Every positive test result is independently evaluated by exact rational arithmetic; every exhaustive negative result checks prefix coverage.

All 21 tests passed in a V8 execution harness using the unchanged CommonJS source with a module loader and the identical `main` entry point, including mocked stdin/file argument and stderr semantics. The CommonJS CLI adapter itself was also exercised with a deterministic mocked Node fs/process: stdin, filename input, --help, stdout/stderr and exit codes passed. A physical Node process/filesystem was not invoked because the cloud computer was offline; this is an equivalent-entrypoint test, not an end-to-end OS process test. To reproduce the actual Node test command on any Node installation, run the command above.

This finite decider deliberately offers no answer for mass seven or higher, even when such an equation has an easy-looking root. Extending the proven height table is a separate mathematical task.
