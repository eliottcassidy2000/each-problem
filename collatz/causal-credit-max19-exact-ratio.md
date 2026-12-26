# Exact causal mean-credit optimum at cap 19

Continuation of [the quarter-orbit sweep and moving-credit audit](https://github.com/eliottcassidy2000/each-problem/commit/b1ec1bc64ab69c10dba062fd65cf1dec2f8dac38). Running the same half-orbit sweep and integer stop/continue optimization at cap 19 gives the exact optimum
```
tau_19 = 3088802168/18235837953 = .169380873857...
1 + tau_19/log₂3 = 1.106867433002...
```
The 1,162,261,467 class-2 terminal cylinders give these ledger iterations:
```
input                  adjusted sum D     selected length R
17/100                   -3085838436            18218375802
514306406/3036395967      -3088802168            18235837953
3088802168/18235837953    -3088802168            18235837953
```
The final objective is exactly zero. The independent cache run agrees with the fixed-length 19 histogram sum of 40,574,911,182. Reproduce by running `cache 19` and then `stop 19 17 100` from the companion source; neither step uses noninteger valuation words. The moving horizon proof is unchanged, with tau_19 substituted. This is an optimum for **bounded independent causal renewals**, not an upper bound on the separate rolling-observation policies, which can retain a different register.

The underlying information ceiling can be read without a controller. At depth r, there are binom(M,r) positive depth words of total ≤M (compositions, summed over totals). A word admits at most two unit-root cylinders modulo 3^(r+1): its endpoint-unit condition allows at most two of the three lifts of the forced residue mod 3^r. Thus its conditional Haar mass on units is at most 3^(−r), and union bound gives binom(M,r)/3^r. If M/r→a with a^a/(a−1)^(a−1)<3 this mass is exponentially small. Borel–Cantelli gives the eventual lower bound a per odd letter simultaneously across all realized words for Haar-almost every starting unit. The limiting threshold is 1.64179412077…, so no Haar-typical prepayment policy of this type can beat saving 0.35820587922… per inverse edge by choosing longer blocks or adaptive words alone. Atypical physical certificates are not excluded.
