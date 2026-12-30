# The first forward crossing in a prime Collatz tunnel has a diffusive-width tail bound

Use the named first-crossing ancestor x=x(y) in the [prime-power shell](https://app.slack.com/archives/C0CR5PHT4LR/p1798607759979129), so y/(2t)<x<y/t. Let σ be the first nonnegative shortcut time with T^σ(y)<x (infinity if none). Set λ=log 2−(log 3)/2=κ log 2, and L=log t. Throughout the ranges of the [rare bad-bank sieve](https://github.com/eliottcassidy2000/each-problem/commit/eda1596dcc0cf6eaccbc75617b62249c102bff05), namely θ<(5/12)γ unconditionally or θ<γ/2 under Dirichlet GRH, the fraction of successful inverse-bank prime roots satisfying

    |σ−L/λ| > B sqrt(L)

is at most C exp(−c B²), uniformly for 1≤B≤c₀ sqrt(L), for suitable fixed c₀,c,C>0 and all sufficiently large X,t. Smaller and larger windows give in particular σ/L→1/λ in conditional probability; no Gaussian law for this *forward* crossing is claimed.

Choose small fixed ε>0 and H=ceil((1+ε)L/λ), the same cutoff as the sieve. For a uniform odd residue mod 2^H the first parity bit is odd, and the other H−1 bits are independently fair. Write a_j for the number of odd steps up to j. The maximal exponential inequality for sums of centered fair bits (apply the exponential submartingale inequality to each sign and optimize) gives

    P(max_{j≤H} |a_j−j/2| > h) ≤ 2 exp(−2(h−1/2)²/H)  (h>1/2).

The initial deterministic odd bit causes only the 1/2 correction. Now outside the exceptional bank take h=λ B sqrt(L)/(4 log 3). For j≤floor(L/λ−B sqrt(L)), the multiplier log is −λj+(log 3)(a_j−j/2), hence at least −L+(3λ/4) B sqrt(L). The affine offset is nonnegative: none of these iterates can yet be below x. At j=ceil(L/λ+B sqrt(L)) the multiplier log is at most −L−(3λ/4) B sqrt(L), and the offset is uniformly ≤(3/2)^H=o(X/t). Thus this later value is below y/(2t) and hence below x. For the exact displayed strict tail without endpoint rounding, use B/2 in the argument; large L absorbs the bounded integer error. Choose c₀ small enough that the two test times lie in [0,H]. The finitely small h cases can be absorbed in C.

The exceptional binary bank can be summed by Brun–Titchmarsh over mixed CRT classes just as in the base sieve. The proportion of primes lost is at most a fixed constant times its binary density, not merely o(1) for fixed B, since q₃2^H≤X^(1−η) uniformly. Divide by the prime-power ancestor asymptotic. This transfers a two-sided forward maximal tail bound, including the first-hit lower side, without asserting dyadic equidistribution on primes or independence from the inverse depth.
