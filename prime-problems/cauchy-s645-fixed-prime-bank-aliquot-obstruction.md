# S645: an effective fixed-prime-bank near-perfect obstruction

Actual archive [S645](https://github.com/eliottcassidy2000/math/commit/c310115144b41fb18824eafb1bf69e9925a516e2) scans aliquot fixed points and near-fixed defects. Its scalar abundancy alone is weak; retaining the active prime bank gives a finite exponent bound.

**Theorem.** Fix a finite nonempty set S of primes containing at least one odd prime, and require every prime in S to occur positively in n, with no other prime factors. Fix an integer D. There is an elementary explicit bound on every exponent of every solution sigma(n)-2n=D. This includes D=0. In particular, for any prescribed finite prime alphabet all non-power-of-two solutions are effectively enumerable by applying this to each active subset. For pure powers of two, D=-1 is the sole exceptional infinite family.

Let r=|S|, P=product S, M_0=0 and recursively choose the least integer M_(j+1)>M_j satisfying

    2^M_(j+1) > 2(2^r r+|D|+1) P^(M_j+1).

Then every exponent of a solution is less than M_(r+1). This is a deliberately coarse elementary bound, not a universal bound when S varies.

**Proof.** Write n=prod p^e_p, A(n)=sigma(n)/n, A_p(e)=p/(p-1)(1-p^(-e-1)). Suppose an exponent is at least M_(r+1). Among r+1 half-open layers [M_j,M_(j+1)), 0<=j<=r, one has no exponent. Split the bank into low exponents e<M_j and high exponents e>=M_(j+1); the latter is nonempty. Replace every high factor by its infinite limit and retain all low factors:

    A*=prod_{low p} A_p(e_p) * prod_{high p} p/(p-1).

The denominator of the rational A* in reduced form is at most P^(M_j+1), since low denominators divide p^e and high denominators divide p-1<p. No divisibility by P is asserted for high denominators. 

A* is never 2. If the largest high prime q is odd, its numerator contains q and no denominator does: low primes differ from q and each high denominator p-1<q. Thus v_q(A*)>0, unlike 2. If the only high prime is 2, then A*=2 times the product of all active odd-prime factors, strictly greater than 2. Consequently |A*-2| >= P^(-M_j-1).

On the other hand

    |A*-A(n)| <= 2^r sum_{high p} p^(-e_p-1) <= 2^r r 2^(-M_(j+1)),
    |A(n)-2|=|D|/n <= |D|2^(-M_(j+1)).

Their sum is strictly less than the rational gap by the choice of threshold, a contradiction. Pure powers of two have sigma(2^k)=2^(k+1)-1, hence D=-1. n=1 also has defect -1.

An independent consequence is a uniform isolation interval around 2 for this fixed active alphabet, aside from exact equality. Use thresholds with D=0. Above M_(r+1), an empty layer again gives a rational gap and approximation error less than half that gap, uniformly bounded below by 1/(2P^(M_r+1)). Below the threshold, all exponents belong to a finite bank and every nonzero defect is at least 1/n >= P^(-M_(r+1)). This is not uniform over arbitrary alphabets, so it neither proves the odd perfect number conjecture nor quasiperfect nonexistence.

The key distinction is the *largest diverging prime*, not the largest prime in the input. It is the exact uncancellable denominator obstruction. Compare [S644 triangular divisor gap](https://github.com/eliottcassidy2000/each-problem/commit/188acd433aa8f2f2d75474275780472acab8224a), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f) and [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). The threshold layers supply an exact finite reduction for a fixed-prime alphabet, while the unrestricted orbit and moving alphabet remain separate problems.
