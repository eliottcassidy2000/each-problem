# Erdős #366: independent Linux replay of the complete finite premise (200-bit weight)

2027-01-02. This is a new execution of the published exact search, not a new independent implementation of all primitive endpoints or a Lean kernel run.

Pinned source: [NathanNam/erdos366-chebotarev, version 3](https://github.com/NathanNam/erdos366-chebotarev/tree/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce), [third.cpp](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/search/thirdscan/third.cpp), [expected full output](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/search/thirdscan/full.log), [source instructions](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/search/README.md).

I read the complete C++ program before executing it. The bytes of the local file match the published SHA-256:
```
fee4dcd5e2862b45e4366567d69d817a8b5ed6e86d418053dd1113f2aa1c0ca3 third.cpp
```
Compiler: g++ (Debian 14.2.0-19) 14.2.0, x86-64 Linux. Assertions enabled; no -DNDEBUG.
```sh
g++ -O3 -march=native -std=c++17 -pthread -Wall -Wextra third.cpp -o third
./third test
time ./third 200 8
```

## Literal outputs

Controls, after rebuilding the exact-byte source:
```
synthetic comparison by trial factorization 31749 checks; 29 positives
all triples at 72 bits, direct enumeration and direct factorization 7973 hits 0
boundary, perfect-power and residue controls passed
all-residue direct tests 8213 planted modular tests 328096 primes 82025 planted p^2*t^3 tests 188
fixed-200 direct products and trial squarefreeness verified 350481 rows 21526908667 candidates
PASS
```

Full run, exit code 0:
```
bits 200 threads 8 rows 350481 jobs 350622 expected 21526908667
visited 21526908667 survivors 1526717781 stripped 414623215 hits 0
real 1m0.979s
user 7m53.959s
sys 0m0.530s
```
All mathematical counts agree with the source's macOS four-thread result. This includes the full primitive/non-proper-power sector, not only the independently reimplemented perfect-power rows ([cube](https://github.com/eliottcassidy2000/each-problem/commit/70afa829f0542470e1060aa8201667f351940a08), [noncube square](https://github.com/eliottcassidy2000/each-problem/commit/ec4b19f8a7ecf799f1eb967878f85efd9f6c052f), [remaining proper powers](https://github.com/eliottcassidy2000/each-problem/commit/480c54a051e7026aa3b50ce2896a8269c3060b38)). The latter independent implementations cover 10,824,472,911 rows; the full run uses the source's designed algorithm for all 21,526,908,667.

## Soundness audit of the finite algorithm

For positive x,y,z with squarefree yz define c=y^4 z^5 and A=c x^3>1. The condition x^6 y^11 z^16<=2^200 is inclusive. Since A^2<=x^6 y^11 z^16, A<=2^100. Its predecessor A-1 lies strictly below 2^100, so the floor fifth-root cutoff is less than 2^20.

The source generates each allowed y,z row using the squarefree and coprime tests, then binary searches its maximal x. It splits into contiguous jobs, excluding only (1,1,1). The test pass independently recomputes row endpoints using four-limb multiplication, trial squarefreeness and the neighboring failing endpoint. It checks contiguity and the exact candidate total, not just a sample.

For each job with upper endpoint h, take L=floor((c h^3-1)^(1/5)). All primes <=L occur in the initialized sieve. Solving c r^3=1 modulo p gives zero, one or three nonzero roots (p=3 has one). For p other than 3, a root r has derivative 3cr^2 invertible modulo p; the unique lift to p^2 is r+jp with j=-((cr^3-1)/p) r/3 modulo p. The code's beta and inverse expressions give precisely this lift. For p=3 the derivative vanishes and all three lifts work iff the root itself works modulo 9. It first counts p-divisibility, then subtracts the p^2 hits; a positive count gives a genuine valuation-one obstruction. A zero count is not yet accepted: all prime factors <=L are stripped to their full valuations before the exact residual check.

The flag arithmetic is safe from the 255 sentinel during ordinary counting: fewer than 100 distinct primes divide A-1 since A-1<2^100. After stripping, any surviving non-unit residual contains only primes >L. Five prime factors counted with multiplicity would make it greater than c h^3-1 (because (L+1)^5>c h^3-1). Thus if the residual is powerful it is either a square or a cube: partitions of at most four prime factors into exponents >=2 are 2, 3, 4 or 2+2. Conversely each of these possibilities is powerful, and the residual 1 is allowed. The two finite residue masks are necessary tests for squares/cubes; exact descending integer-root iteration confirms the surviving possibilities. Hence the branch rejects no powerful A-1. The source controls independently compare direct trial factorization for 31,749 synthetic candidates including 29 actual positives; this checks both rejection and acceptance paths.

This audit checks the mathematics of the algorithm and its complete replay. It does not replace a verified compiler, a kernel proof of the program, or a full proof term for `Weighted93.Predecessors200`.

## Logical status of the complete conjecture

The pinned [statement audit](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/docs/statement-audit.md) and [main theorem](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/lean/src/SK1894End.lean) state
```
Spectral96 -> Erdos366Paper.HypothesisB -> Erdos366Paper.NoSolution
```
with a reported kernel build by the authors. The other premise is derived in their [written Chebotarev argument](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/docs/chebotarev-derivation.md) from the classical effective theorem for each fixed field; the written argument was separately examined earlier, not formalized. This independent actual replay supplies strong complete computational corroboration of the finite premise in the paper's route to the conjecture. It does NOT claim an independent kernel proof of the global implication, formal verification of the C++ computation, or a new independent proof of Chebotarev. The next certification task is to bring the finite scan's coverage and rejection soundness into Lean, and separately formalize or import the stated spectral estimate. Credit the source authors for their reduction and exact algorithm.
