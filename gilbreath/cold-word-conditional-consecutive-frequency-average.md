# Conditional consecutive prime frequency in a slowly growing cold-word bank

The [archived cold-word singular weight](https://github.com/eliottcassidy2000/math/commit/038db7bb4ec1e63fc83f69ddb8535a63ae6740c7) has a two-parameter realization by fixed affine forms L_i(x,t)=x+2it+c_i, i=0,...,k−1. Their linear parts are nonproportional, so the finite-complexity linear-forms-in-primes theorem applies to a macroscopic two-dimensional box. Such tuples are generally not consecutive primes: growing gaps leave interveners. Here we isolate an exact conditional asymptotic for consecutive-prime occurrences, with the same averaged singular series, in a slowly growing small-gap bank.

Take t positive and above a fixed threshold so all offsets a_i(t)=2it+c_i are strictly increasing. Define the ordinary one-variable singular series

    S(t) = ∏_p S_p(t),
    S_p(t)=(1−nu_p(t)/p)/(1−1/p)^k,

where nu_p(t) is the number of distinct a_i(t) mod p. The two-variable local factor is exactly the uniform-average value of S_p(t) over t mod p, because after fixing t there are p−nu_p(t) admissible x residues.

## Mean convergence of the frozen parameter singular series

For p>2k, the generic factor is B_p=(1−k/p)/(1−1/p)^k=1+O_k(p^(-2)). Write

    S_p(t)=B_p[1+(k−nu_p(t))/(p−k)].

The bracket is one unless p divides a pair difference; its excess is at most 2k/p. Put Delta(t)=∏_(i<j) (a_j(t)−a_i(t)), a nonzero integer polynomial of degree D=k(k−1)/2. For t<=H, |Delta(t)|<=C_k' H^D, with the constant depending on fixed offsets. Beyond p>2k each pair difference has nonzero slope mod p, so Delta(t) has at most D distinct roots mod p. For squarefree q with all primes>2k, CRT gives at most D^omega(q) roots modulo q; hence

    #{t<=H : q|Delta(t)} <= D^omega(q)(H/q+1).

The fixed small prime factors are uniformly bounded, and the generic factors B_p have convergent positive product for p>2k. Expanding the upper bound on the bracket product over all squarefree divisors of Delta(t), the average contribution of terms with at least one prime p>Y is at most a constant times

    Σ_(q squarefree, some p|q>Y) (2kD)^omega(q)/q²
    + (1/H) Σ_(q<=C H^D, squarefree) (2kD)^omega(q)/q.

The first is O_k(1/Y) by the absolutely convergent Euler product. The second is O_k((log H)^C/H) by bounding the sum by ∏_(p<=C H^D)(1+2kD/p) and Mertens' prime harmonic estimate. Thus the frozen singular series has a uniformly negligible mean tail. More explicitly, compare the actual bracket product with its truncation to p<=Y: their difference is nonnegative and bounded by the displayed divisor expansion, including the other collision factors; this avoids a bound depending exponentially on Y. The generic factor tail costs O_k(1/Y) as well. Small primes can make the series zero without affecting the upper estimates.

For any fixed Y, CRT averages the product of the p<=Y factors exactly in the limit H→∞. Passing Y→∞ using the bound proves

    lim_(H→∞) H^(-1)Σ_(t<=H) S(t) =
    ∏_p (1/p)Σ_(t mod p) S_p(t).

The finitely many excluded nonpositive/colliding offsets do not change the conclusion. This is the same local product as for Green–Tao's two-parameter tuple asymptotic; it is not an assumption that singular series at different t are independent.

## Consecutive prime asymptotic under fixed-form Hardy–Littlewood

Assume the Hardy–Littlewood prime tuple asymptotic for every fixed t and these fixed translates, and for their extensions by any one extra distinct translate. For a locally inadmissible t, at large x its tuple count is zero because a fixed obstructing prime must equal one of the increasing forms. Otherwise for x∈[X,2X] the marked tuple count is

    S(t) X/(log X)^k (1+o_t(1)).

There are only finitely many integer translates strictly between the marked endpoint offsets for each fixed t. If any corresponding integer is prime, the tuple belongs to a (k+1)-form count; by the same assumption each contributes O_t(X/(log X)^(k+1)) (or eventually zero for a local obstruction). A finite union bound removes these interlopers at lower order. Thus the count whose marked terms are **consecutive** primes has the same leading asymptotic, for every fixed t.

For any fixed finite H sum these estimates over t<=H. The resulting normalized coefficient is Σ S(t). Then let H→∞ and use the mean convergence proved above. A standard diagonal choice H=H(X)→∞ sufficiently slowly, which can be taken o(log X), ensures the simultaneous asymptotic

    # consecutive marked (x,t), t<=H(X), x∈[X,2X]
       ~ H(X) X/(log X)^k · ∏_p (1/p)Σ_(t mod p) S_p(t)

whenever the averaged local product is positive. The diagonal choice is nonquantitative and does not claim uniform Hardy–Littlewood over a prescribed growing H. The same H(X) can be chosen for any fixed finite family of sign words, giving their averaged singular-series frequency ratios in actual consecutive primes, conditionally. In particular unequal positive weights for two cold words predict unequal consecutive frequency even though the unconditional macroscopic tuple theorem has interlopers.

This is stronger than conditional existence, but still assumes Hardy–Littlewood for all fixed translate sets used. It neither proves consecutive prime asymptotics unconditionally nor solves Gilbreath.
