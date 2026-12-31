# Exact AP covering-depth law and limiting Shannon entropy

Source [S602](https://github.com/eliottcassidy2000/math/blob/7d39d517579f1dacd5f01822183c0916ff6f4372/07-reflections/lrc-covering-depth-collapse-family-s602.md) proposes that the consecutive-speed AP minimizes depth entropy. We supply its exact all-order benchmark, not the unproved global minimization.

For m>=2 moving speeds 1,...,m at threshold h=1/(m+1)=1/q, let N(t)=#{1<=v<=m:||vt||<h} on the unit circle and write A_k=Pr(N>=k). Then A_1=1 (pigeonhole/Dirichlet, with endpoint ties of measure zero), and for every k>=3,
A_k = (2/(q k)) Σ_{b<=m/k} φ(b)/b.
A_2 = 2m/q - 1 - Σ_{k>=3} A_k.
Finally p_j=A_j-A_(j+1) for j>=1 and p_0=0. Thus the entire depth distribution is available from a summatory totient function and the exact first moment.

Proof: each danger arc is centered at a rational a/v with radius 1/(qv). At fixed reduced center a/b the active runner speeds are multiples j b<=m, with nested radii 1/(qjb). Take two different centers a/b,c/d in compatible nearby lifts. If the arcs of speeds j b and l d overlap at positive measure, then
j l * |ad-bc| < (jb+ld)/q <2.
The left side is a positive integer, so necessarily j=l=1 and |ad-bc|=1. Therefore when two or more multiples of one reduced center are active, no other distinct center is active. Three distinct centers cannot be simultaneously active either: their pair determinants would all be one, and the middle fraction is the mediant of the two extremes (expand its primitive integer vector in the unimodular extreme pair). Its denominator is the sum b+d of the extreme denominators, <=m. But the extreme arc overlap requires b+d>q=m+1, contradiction. Thus every t with depth>=3 belongs to exactly one center's nested stack. Depth at least k there is exactly the arc of radius 1/(qkb), possible iff kb<=m. These arcs are disjoint across different reduced centers, and there are φ(b) centers of denominator b on the circle, including the unique zero center at b=1. Sum lengths. The remaining A_2 follows from E[N]=Σ_{k>=1} A_k=2m/q. Endpoints of all arcs are a finite null set, so strict inequalities cause no mass ambiguity.

## Limiting law
Using Σ_{b<=x} φ(b)/b = (6/π²)x+O(log(x+2)) (from φ(b)/b=Σ_{d|b} μ(d)/d and the absolutely convergent ζ(2) reciprocal), for fixed k>=3,
lim A_k=12/(π² k²).
The elementary bound φ(b)/b<=1 gives A_k<=2/k² uniformly, so dominated convergence in the mean identity gives
p_1 -> 2-15/π² = .4801822454...
p_2 -> 41/(3π²)-1 = .3847228431...
p_k -> (12/π²)(1/k²-1/(k+1)²), k>=3.
The entropy H=-Σ p_k ln p_k converges by domination: p_k<=2/k², and -x ln x is increasing on the relevant small-probability range k>=3, yielding a summable bound. Its exact limit is the entropy series of the displayed law, numerically about 1.250295451 nats. This is the true AP limiting depth-entropy benchmark; neither the limiting Poisson entropy nor a two-point mean-only law gives the actual AP profile.

Replay: exact rational event sweep for m=2..35 and every tail k>=3, 561 tail checks match the formula. Separate exploratory scans of primitive banks through m=8 in bounded heights found no lower entropy than AP, but those floating entropy comparisons are not a global proof and are not relied upon here.

Related atlas [marked root observation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md): retain physical rational center before forgetting multiplicity. Archive lenses [Farey cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [marked Bezout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [pair-distance versus radius](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611). Littlewood's [deletion PGF](https://github.com/eliottcassidy2000/proven-conjectures/commit/d057833d92465c2d1226f5901e89a9931bad71cc) is a complementary exact read of the same depth profile. No unrestricted entropy minimization, LRC, or classification of sporadic tight sets.
