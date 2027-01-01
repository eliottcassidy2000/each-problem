# S86: exact modular clock for every oblong fugacity

Read the [actual session receipt and handoff](https://github.com/eliottcassidy2000/math/commit/449d6dfa9bcb0f11c4cb4ff13dd2c4e5ce912f96), complete [oblong_fugacity_23.py](https://github.com/eliottcassidy2000/math/blob/449d6dfa9bcb0f11c4cb4ff13dd2c4e5ce912f96/04-computation/oblong_fugacity_23.py), and relevant [grand synthesis](https://github.com/eliottcassidy2000/math/blob/449d6dfa9bcb0f11c4cb4ff13dd2c4e5ce912f96/04-computation/fibonacci_grand_synthesis_23.py) Pisano/closed-form passages. The archived absence of a return to the initial state for even Jacobsthal moduli can be replaced by a full transient and eventual-clock classification.

Set x=k(k+1), a=k+1, b=−k, d=a−b=2k+1, k≥0, and G_n=(a^n−b^n)/d. Thus G_0=0,G_1=1 and G_{n+2}=G_{n+1}+xG_n. Let T=[[1,x],[1,0]]. The state (G_{n+1},G_n) is T^n e₁, and e₁,Te₁ form a unimodular basis. Consequently a state repeat T^{t+P}e₁=T^t e₁ modulo m is equivalent to T^{t+P}=T^t modulo m (apply T to the repeat). All following exact clocks are for the literal paired state, equivalently the infinite scalar sequence.

For p^e||m there are precisely three cases.

1. p|ab: exactly one root u is a unit and the other v is divisible by p. The eigenvectors (a,1),(b,1) have unit determinant because p does not divide d. The exact first periodic time is ceil(e/v_p(v)), and eventual period ord_{p^e}(u); for v=0 use first time 1. The unit root enforces its order and the other root satisfies v^t(v^P−1)=0 iff v^t=0, since v^P−1 is a unit. No G_n for n>0 can be zero modulo p.

2. p∤ab d: both roots are units and the diagonalization is integral invertible modulo p^e. First periodic time 0, exact period lcm(ord(a),ord(b)) modulo p^e. Zero register is exactly the multiples of ord_{p^e}(a/b).

3. p|d (necessarily p odd): T is invertible and
T^P=b^P I+G_P(T−bI).
The lower-left entry of T−bI is 1, so a period requires precisely G_P≡0 and b^P≡1. By odd-prime LTE, v_p(a^P−b^P)=v_p(d)+v_p(P), hence v_p(G_P)=v_p(P). Therefore the clock is exactly p^e ord_p(b). Indeed the p-part of ord_{p^e}(b) divides p^{e−1}, while the coprime part remains ord_p(b); the off-diagonal register forces p^e. Zero register is exactly p^e|n even at high ramification v_p(d)>1. This explains why the period can be much larger than either eigenvalue order without needing a new recurrence.

Combine local transients by maximum and periods by lcm using CRT. If gcd(m,ab)>1 there is no positive zero. Otherwise positive zero times are precisely multiples of the lcm of current local zero registers. In particular at k=1 the famous Jacobsthal mod 3 period6 is the first term of the exact 2·3^e clock; at k=2 the p=5 clock is 4·5^e; at k=3 p=7 gives 3·7^e. For even moduli Jacobsthal has a finite transient, not loss of eventual periodicity. Path independence values are G_{n+2}; their first periodic time is max(0,t−2), with the same eventual period.

## Literal replay
k=0..25,m=2..160: iterated paired recurrence until first repeat, compared exact local formula from trial division/multiplicative order, checked every positive clock before repeat for zero-register membership. 4,134 moduli, 179,949 states, 175,815 noninitial zero tests; zero mismatches. Cases k=1,m=8 give transient3 period2, k=2,m=25 transient0 period100, zero clock25, k=3,m=49 transient0 period147, zero clock49. For m=1 trivial period1.

## A compact oblong graph realization
The weighted path/cycle independence model is literal for every nonnegative integer x: use a star with x leaves and a loop at its center (walks through a leaf must return to center). Its nonzero spectrum consists of the roots of T, so its closed-walk count at n≥1 is a^n+b^n. More economically at x=k(k+1), use k+1 looped sites A and k unlooped sites B, every cross-link present and no other edges. Its quotient matrix [[1,k],[k+1,0]] has exactly the two oblong roots; on zero-sum A directions it has eigenvalue1 (k dimensions) and on zero-sum B directions eigenvalue0 (k−1 dimensions, for k≥1). Hence its trace at positive clock n is L_n+k, and subtracting k reads the cycle independence count. This produces an actual 2k+1-site carrier, rather than assigning each tournament arc x speculative orientations. The S86 script temporarily writes an incorrect factor (2k+1)(k²+k+1) for the triangle; correct value is 1+3k(k+1) as its later comments note. Also the claim that H=63 forces a K3 component does not follow from factorization alone (a connected conflict graph could have that value). Nothing in this note proves a new forbidden H value.

Archive lenses: [Lucas and Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Jacobsthal path versus cycle](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). The singular/ramified/unit-exact split is a two-register distinction, not an argument from numerical coincidences.
## Exact trace clock at a ramified prime: the Wieferich separation

Euler's follow-up asked whether the cycle trace loses a Jordan digit. Here is its exact all-ramification answer. Let p|d be odd, s=v_p(d), h=ord_p(2)=ord_p(a)=ord_p(b), W=v_p(2^h−1). For the cycle trace L_n=a^n+b^n, the exact period modulo p^E is

h·p^max(0,E−min(W,2s)).

Proof. Since the trace reduces to 2(1/2)^n mod p, h must divide any period P. Write v=v_p(P). Two consecutive trace equalities are equivalent to X+Y≡0 and dX≡0 modulo p^E where X=a^P−1,Y=b^P−1; the recurrence then propagates them. Since a=(1+d)/2,b=(1−d)/2, LTE gives v_p(X−Y)=s+v and v_p(2^P−1)=W+v. Expand
X+Y = 2(2^(-P)−1)+2^(1−P)Σ_{j≥1} binom(P,2j)d^(2j).
Using v_p(binomial(P,i))≥v−v_p(i) and i s−v_p(i)≥2s for even i≥2 (p odd), the entire second summand is divisible by p^(2s+v). Thus if W<2s then v_p(X+Y)=W+v; otherwise it is ≥2s+v. Also v_p((1±d)^P−1)=s+v by LTE. If W<s then X,Y both have valuation W+v. If W≥s then both have valuation ≥s+v and their difference has exactly s+v, so at least one has valuation exactly s+v. Replace dX by dY without changing the joint minimum with X+Y. Consequently min(v_p(X+Y),v_p(dX))=v+min(W,2s) in every case. This proves the claimed exact period.

The root lcm itself is h·p^max(0,E−min(W,s)). Thus trace loses extra precision iff W>s and E>s. At ordinary ramified primes W=1 there is no extra trace/root discrepancy, but the paired recurrence still has clock hp^E. The classical base-2 Wieferich primes are explicit exceptions: take d=p, k=(p−1)/2. At p=1093, h=364, the two powers a^h and b^h mod p² are 397853 and 796798, summing to 2; at p=3511, h=1755, powers 6161806, 6165317, also summing to 2 mod p². In each case trace period mod p² is h rather than hp, and paired-state period is hp². Exact modular exponentiation checked these named examples. No need for a heuristic generic root-order assumption.
