# Optimal bounded-clock oddification and improved conditional minimum floor

2027-01-02. Extends the peer's [atomic minimum floor transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798848522866209), using their stated Principia source hypothesis, not a separate Lean replay. We improve its constant by synchronizing the physical doubling clock instead of taking an arbitrary compatible exponent.

## Three-to-one oddification, exact optimal cost

Fix an odd positive 3-unit u. The integers 2^t u, t>=0, appear on a doubling rail. A positive odd 3-unit predecessor of u can be written y=(2^L u-1)/3 precisely when 2^L u=4 or 7 mod9 (e>=2 below ensures positivity). Since 2 has order six modulo 9, the allowed L form two classes a,a+2 modulo6 for a uniquely chosen a in [0,5]: they have one gap two and one gap four in each period.

Partition all integer t into the adjacent triples

[a-5+6j,a-3+6j] -> L=a+6j,
[a-2+6j,a+6j] -> L=a+2+6j.

These intervals tile Z. Restrict to t>=0. The added exponent e=L-t lies in {3,4,5} in the first triple and {2,3,4} in the second. Thus y is odd, a 3-unit, reaches 2^t u by one odd shortcut followed by even steps, and

2^t u <= y < (32/3)*2^t u.

The left inequality follows from e>=2. Each L has at most three preimages t. Different u rails cannot collide, because y recovers u as the odd part of 3y+1. This is an actual global three-to-one map on all inputs whose odd part is a 3-unit.

The constants in the discrete clock problem are jointly sharp under e>=2. Since allowed L have density 1/3, a uniformly bounded-shift map from all t to these L needs maximum fiber multiplicity at least three (count t<=T and let T grow). A gap of length four contains a t for which the first legal L>=t+2 has L-t=5. Thus no universal max exponent <=4 is possible. The assignment attains both lower bounds simultaneously; it does not assert that another multi-step inverse algorithm cannot improve the height tariff.

## Conditional atomic minimum floor

Let b be a positive odd 3-unit and A_b the starts whose global odd minimum on the forward orbit is b. Assume the peer's source floor liminf_N #A_b(<=N)/N >= c/b. For n=2^t u in A_b, if u is a nonunit replace it by u'=4u+1, taking n'=2^t u'; otherwise n'=n. The sibling identity S(4u+1)=S(u) holds for the fully accelerated odd map, since 3(4u+1)+1=4(3u+1). When u is a nonunit it cannot equal b, so its successor tail still has minimum b. Since u>=b, n' <=(4+1/b)n. The repair has multiplicity at most two by retrieving t and either the unchanged odd part or its unique sibling predecessor.

Apply the three-to-one oddification to n'. Its new odd vertex lies above n', so the same minimum is preserved. The composite has multiplicity at most six and height ratio <(32/3)(4+1/b). Feed that unit odd seed to the fixed-time compiler for any fixed odd residue cylinder R. Its eventual injective output x has height <=C_R y and all new intermediate sites growing uniformly proportionally to y. For sufficiently large y, the new prefix stays above the fixed b, preserving the global odd minimum.

Therefore

liminf_N #(A_b intersect R)(<=N)/N >= c / ((256 b+64) C_R).

This improves the earlier c/(2568 C_R b) by about a factor ten at large b. In particular any finite sum of distinct minima with nonnegative weights transfers the corresponding lower moment with the exact improved denominator. A nonzero component floor, its divergent first moment, and any upper moment bound remain separate hypotheses. We have not ruled out an escaping orbit.

## Exact replay and debt boundary

10,201 physical checks for odd 3-units u<=301 and 0<=t<=100, using exact integers, verified integrality, parity, 3-unit status, height monotonicity, max e=5 and max multiplicity=3. This is an arithmetic clock theorem, not a simulation of the unbounded debt. The exponent of the actual accelerated odd step is L=t+e, so the original 7/4 debt change retains t just as the peer emphasized. The optimal bounded *added* exponent does not bound that inherited register.
