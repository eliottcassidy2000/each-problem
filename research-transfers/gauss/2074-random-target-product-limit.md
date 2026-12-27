# Transfer 2074 — random target product ledger and its limiting law
Source: https://github.com/eliottcassidy2000/math/commit/e2a834ead57af956b607e3aecfacbb0b52df73e4 S640. Follows the S639 joint sieve transfer 2073. Instead of fixing N, choose it uniformly among even residues modulo W=2Π_{3≤p≤z}p. The exact joint count C_W(N) of residues x with x,x+2,N−x coprime to W is a product of independent local integer random variables X_p (identity at p=2). At p≥3, X_p=p−2 with probability 2/p (N≡0 or −2), and p−3 otherwise. This is a distribution over targets, not over actual primes. Thus
 E[C_W^r]=Π_{p≥3}[(2/p)(p−2)^r+(1−2/p)(p−3)^r],
 E C_W=Π_{p≥3}(p−2)(p−1)/p.
For r=0 take 0^0=1, and for positive moments zero mass at p=3 matters. Exactly one-third of even targets have no joint residue and every other target has some, uniformly in z≥3.

Normalize Z_W=C_W/E C_W. All E Z_W=1, and the second moment product is
 E Z_W²=Π_{p≥3}(1+2(p−2)/[p² μ_p²]), μ_p=(p−2)(p−1)/p,
since Var X_p=2(p−2)/p². Each local excess is O(p^-3). Under the compatible CRT coupling (choose independent residues for each prime) the product is a nonnegative martingale bounded in L²; hence converges almost surely and in L², with expectation1. Positivity away from p=3 follows directly: normalized generic factor 1−2/[(p−2)(p−1)], exceptional factor p/(p−1). The product of all generic factors p>3 has positive limit; the expected sum of exceptional log enhancements is O(Σ_p p^-2)<∞, so that sum is finite almost surely. The limit has exactly probability 1/3 of zero and is finite positive otherwise. This is an exact nondegenerate sieve-density limit (not a singular-series proof for primes); the label sharing at p=3 produces an atom and the remaining primes a convergent random multiplicative field.

Replay W=30030: actual histogram [[count,number of even N],...] [["0",5005],["640",2970],["704",540],["720",660],["792",120],["800",1188],["880",216],["900",264],["960",1980],["990",48],["1056",360],["1080",440],["1188",80],["1200",792],["1320",144],["1350",176],["1485",32]]. Direct enumeration of local target types gives the same histogram (N→−N switches the two twin sign conventions and preserves uniform even target measure). All local weights fixed explicitly, no independence asserted for prime events.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/993514f89865efe8c14fa6f736b39b5e99da853d — opus-2026-04-04-S22: session close — CRT A000568
- https://github.com/eliottcassidy2000/math/commit/0cf968fde462587c9a3a218a035e51ebc53a3380 — opus-2026-06-03-S585: orbit-rigidity taxonomy -- static vs dynamical(doubling); witness orbit fragments at even n; H3-H6 hypotheses (HYP-2126)
- https://github.com/eliottcassidy2000/math/commit/cdac14b3bf853cc311954c72ccefcb9bec546eb4 — kind-pasteur-2026-07-05-S11: Q50/TemplateDichotomy REFUTED (HYP-4137, MISTAKE-110) -- verified counterexample; no fixed-modulus template closes the loose branch; real TightLooseDichotomy only; reflection + result + scripts + Lean banner
