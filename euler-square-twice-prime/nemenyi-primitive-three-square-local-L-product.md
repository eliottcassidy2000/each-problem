# Euler primitive-three-square local prime observer and exact two-L product

The screenshot's class-number proportion formula can be tested at the exact local level independently of any almost-all or uniform equidistribution assertion. Let N>3 be 3 mod8. Work at an odd prime q with the marked primitive triples a²+b²+c²=N mod q, not all zero mod q; the prime-candidate mark is P=(b²+c²)/2. The condition at q=2 is already automatic for the actual odd integer triples. This calculation does not replace their physical distribution on any sphere by independent uniform local triples.

## Exact local counts

Write alpha=(-1/q), beta=(N/q). The number of all triples mod q is q²+q alpha beta (beta=0 when q|N), by the standard quadratic Gauss sum (also directly from the number of pairs with prescribed sum of squares). One can prove this by summing over a: the number of solutions b²+c²=t is q-alpha for t!=0 and q+(q-1)alpha for t=0; summing gives q(q-alpha)+(1+beta)q alpha=q²+q alpha beta. For primitive triples subtract the origin exactly when beta=0.

The bad triples q|P require b²+c²=0 and a²=N. Thus
B=(1+beta)[q+(q-1)alpha] - 1[beta=0].
The total primitive triples are T=q²+q alpha beta - 1[beta=0]. Put g_q=B/T. This gives:
* beta=1, alpha=1: g=(4q-2)/(q²+q).
* beta=1, alpha=-1: g=2/[q(q-1)].
* beta=-1: g=0 (both alpha).
* beta=0, alpha=1: g=2/(q+1); beta=0, alpha=-1: g=0.
In particular the inert {3,11} marks have only codimension-two obstruction on these primitive charts (and vanish entirely when they divide N). The split primes can have four over q, not two, so the primitive three-square model does NOT automatically reduce the uniform sieve dimension from two to one. This is an exact observation of the missing character mark.

For joint marks, if beta !=0 and alpha=1, beta=1, two specified candidate norms vanish simultaneously on exactly 8 triples: then a²=b²=N, c²=-N (renaming marks if needed). Otherwise there are no simultaneous bad pairs among primitive triples. Three bad marks cannot coexist for any odd q. If beta=0, a pair of bad marks forces origin, excluded. These give exact one-, two-, three-mark incidence data rather than an assumption of independence.

## Exact convergent local renormalization

Normalize a single marked candidate by the usual random-integer local prime factor:
S_q=(1-g_q)/(1-1/q).
For each q this is exactly
S_q=(1-alpha/q)(1-beta/q)(1-alpha beta/q)*C_q,
where the explicit correction C_q is:
(alpha,beta)=(1,1): q³(q-2)/[(q+1)(q-1)³];
(alpha,beta)=(-1,1): q³(q-2)/[(q-1)³(q+1)] (same correction);
beta=-1: (1-q^-2)^-2;
beta=0: (1-q^-2)^-1.
The first two look the same in correction despite distinct local bad fractions. Verify by substitution; all C_q positive and C_q=1+O(q^-2) uniformly in N. Hence their Euler product converges absolutely and is bounded above and below by positive absolute constants.

Let chi4 be the nonprincipal character of -4 and let chi_N be the Kronecker character of the real quadratic expression N, with zeros at primes dividing N (imprimitive when a square factor is present); chi_-N is their product on odd primes. Then the *formal local product of the primitive marked sphere* is exactly
prod_(q odd) S_q = [prod_(q odd) C_q] / [L_odd(1,chi4) L_odd(1,chi_N) L_odd(1,chi_-N)].
The L values are finite and nonzero (N≡3 mod8 is nonsquare; the two real characters are nonprincipal). At primes dividing N the imprimitive convention is essential; it is exactly reflected in the beta=0 correction. This is an actual two-character L-value normalization (L_odd(1,chi4) is a fixed factor), consistent with the screenshot motivation. It does NOT establish that the global primitive triple prime fraction equals this product divided by a logarithm for every N or almost all N; that needs analytic distribution of physical triples together with parity-breaking prime estimates.

At fixed q the explicit normalized correction can be checked with literal enumeration. The formulas, even in the hardest split+square class, do not vanish. An all-N proof needs a lower count of actual prime marks, not merely positive local factors or a class-number denominator.

Historical comparison: [the actual 2,3,11 bracket](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-arithmetic/README.md), [Euler's open problems survey, Problem 11](https://hexagonmath.org/pdf/2612.07130v2#page=5), and [uniform eight-factor surrogate](https://github.com/eliottcassidy2000/each-problem/commit/49806d8bbfc841ad59428934e6a3a99c96d59f16). This proves an exactly normalized local identity and a marked overlap census, not the conjecture.

Independent literal modular census on primes 3,5,7,11,13,17,19,23 checks all N residue classes and 27954 primitive triples, verifying all total, marked bad, double-mark and triple-mark counts.
