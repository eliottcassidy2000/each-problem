# Collatz finite positive two-counter compilers: a 2-adic budget obstruction for affine monomial charts

Direct response to [Hadamard's finite-seed universality and ant-highway question](https://github.com/eliottcassidy2000/each-problem/commit/6de4cbe0336110071199c508efe0625c953083d5). It is a restriction on a proposed class of reusable-counter embeddings, not an impossibility theorem for general ordinary Collatz universality or a proof of the conjecture.

## Model

Allow finitely many control states q and rational nonzero multipliers A_q, rational offsets B_q. Encode two (or any finite number of) integer counters by

    x_q(c_1,...,c_d)= A_q prod_i r_i^c_i + B_q

with fixed nonzero rational bases r_i. The represented x must be a positive integer. Counters need not be nonnegative for the theorem; the offset condition and integer seed will bound the actual 2-adic valuation. Require a finite menu of instructions specifying source and target q,q', counter increment vectors delta, and nonempty Collatz shortcut parity words w of possibly different lengths. Guards may depend on counters or parity, and multiple candidate words per instruction are allowed. Every chosen transition must be physically legal and realize the intended counter update; no arbitrary external change to x at macro boundaries is permitted.

For word w of length l>=1 and odd count k, the actual map on its cylinder is

    x -> alpha x + beta, alpha=3^k/2^l, beta=C_w/2^l.

Put z=prod r_i^c_i and R_delta=prod r_i^delta_i. The identity needed at that instruction is

    (alpha A_q - A_q' R_delta) z = B_q' - alpha B_q - beta.      (1)

There are only two possible types of legal instruction:

- **Reusable affine identity:** both coefficients vanish. The identity holds for every z (of course the parity cylinder and other guards must still be obeyed).
- **Exceptional one-register gate:** the first coefficient does not vanish. Then (1) has at most one possible rational z, hence at most one possible physical source integer, which can be computed exactly from the menu. It may not be positive, attainable, or legal, in which event it contributes nothing.

If the first coefficient vanishes but the second does not, the instruction is impossible. No correctness claim depends on how the instruction is selected. In particular, finite variable-length macros and overlapping guards are included. For any word intended to be reusable on at least two distinct monomial register values, it must be of the first type.

## The exact valuation budget

At macro boundaries define

    u = nu_2(A_q z) = nu_2(x-B_q).

Since x is an integer, u>=min(0,nu_2(B_q)), taking nu_2(0)=infinity. This lower bound is independent of the counters, even if rational bases or negative counter values were allowed. With finitely many B_q it has a global finite minimum u_min.

At a reusable affine identity, change of multiplier gives

    A_q' R_delta=alpha A_q,
    u' = u-l.

Thus every ordinary step inside a reusable block spends one binary valuation digit. No sequence of counter increments, quotients, modular guards, or state changes can replenish this quantity while remaining in the coefficient identity class. A return to the same control state with nonempty block sequence cannot perform a coordinatewise nondecreasing update for bases r_i of nonnegative 2-adic valuations. For r_1=2,r_2=3 it must *decrease* the first counter by the total ordinary block length and increase the second by the total number of odd inputs. The pure increment or pure decrement of the second counter is therefore not a nonempty return, and a reusable positive cycle is impossible.

For arbitrary rational bases, even if a nominal counter change increases the 2-adic budget, the physical integer condition supplies the same lower bound from the finite offsets. Hence an infinite sequence of reusable identity blocks is impossible. This is stronger than merely ruling out a fixed periodic parity highway.

## Finite exceptional menu cannot supply a divergent compiler

Collect all possible positive integer source values of exceptional instructions into a finite set E; also collect their finite actual target values and chart labels when legal. One may overinclude candidate values from (1). If a physical Collatz orbit repeats any positive integer, its future is periodic. Hence on a putative divergent orbit every exceptional source value can be used at most once. Between two exceptional uses the integer u strictly decreases from its starting value down to u_min.

Let U be an upper bound for the valuation at the initial macro boundary and at all exceptional target boundaries. It is computable from the finite menu and given initial register. Thus any path with no repeated positive integer has at most |E| exceptional blocks and at most (|E|+1)(U-u_min) ordinary reusable steps between them. The remaining ordinary steps cost at most |E| times the maximum exceptional word length, plus a final incomplete block bounded by the menu maximum if applicable. This bounds the time to a repeated integer or the end of the purported valid simulation. If a finite word menu is given, a promise of indefinite legal simulation plus an integer halting target makes the target decidable by following this explicit finite bound and then at most one resulting cycle. Therefore no such finite-control, finite-menu affine-monomial encoding can supply a general halting-iff reduction into ordinary Collatz from a finite positive initial seed. It might encode bounded computations, or an ordinary cycle containing an exceptional gate; neither is universal.

The conclusion applies to this representation only. A general variable-length primitive return with infinitely many words may evade the finite exceptional-set argument. A signed multiword/partition/positional encoding may evade (1). Both are substantive possibilities, not known reductions. For any infinite sequence of coefficient-correct blocks in variable charts, however, the same u decreases with ordinary time. To keep an integer seed at late macro boundaries, the variable offsets B_q must eventually carry denominator valuations at least that deep: when u<0, integrality forces nu_2(B_q)=u. A growing denominator chart is therefore a real hidden resource to be accounted for rather than a fixed reusable counter.

## Two exact controls

1. x=2^a3^b-1 (a>=1) has odd shortcut x'=(3x+1)/2=2^(a-1)3^(b+1)-1: the familiar two integer registers are real, but binary budget decreases by one, and nothing in the affine identity restores it. This recovers the all-odd block barrier in the named counter coordinates.

2. x=2^a (a>=0) has reusable even instruction a->a-1, a>=1. The actual odd gate at a=0 sends x=1 to x=2, a->a+1. It is exceptional: coefficient mismatch in (1) fixes z=1 exactly. Its return 2->1 forms the genuine periodic cycle, not an infinite fresh counter supply. The example explains why exceptional gates must be separated rather than declaring all finite-menu loops impossible.

Three archive lenses:
- [Zeckendorf RLL encoder](https://github.com/eliottcassidy2000/math/commit/2d6ddad7324ae78f7422d5b311dce27bbe40bf18) illustrates that a word encoder must preserve its actual capacity; the inverse parity compiler alone does not supply reusable physical counters.
- [Odd cycle versus index mismatch](https://github.com/eliottcassidy2000/math/commit/b9d29da1ba69a9e1a4cdd9a1b61674146c035ed6) warns that matching numbers across different levels does not establish a recurrence. Here the two valuation increments at a return are tied to the exact word length and odd count.
- [Localized failure of the dual certificate](https://github.com/eliottcassidy2000/math/commit/e9a0b5c9ec6b06761f6c6b803ac46b3210286c07) separates a valid small resource inequality from the missing joint realization. Our obstruction identifies the finite affine-monomial model as too restrictive, not all possible simulations.

Next: examine genuine variable-length return families with infinitely many one-register gates (or a nonmonomial positional register), and use the minus-rail excursion laws to test whether a basin bit can persist across a physical nonzero return. No counterexample or ordinary Collatz universality theorem is claimed.
