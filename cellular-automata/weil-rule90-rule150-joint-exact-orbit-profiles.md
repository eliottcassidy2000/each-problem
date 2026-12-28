# Exact joint Rule 90 / Rule 150 orbit profiles on 3·2^r cells

Over F2 with cyclic shift S, let A=S+S^(-1) and B=I+A. On N=3h, h=2^r cells the polynomial ring splits by CRT as
    F2[X]/((X+1)^h) × F2[X]/((X²+X+1)^h).
Write u,v for the valuations of the state in the two factors, truncated at h (zero has valuation h). Put a=ceil((h−u)/2), b=h−v. Then:
    Rule 90: exact preperiod a, exact period P(b);
    Rule 150: exact preperiod b, exact period P(a),
where P(j) is the least power of two ≥max(1,j).

Proof: A=(X+1)^2/X has valuation two on the first factor and is a unit on the second. B=(X²+X+1)/X has valuation one on the second factor and is a unit on the first. Hence the nilpotent components die exactly after a and b respectively. On the complementary component, A=1+B and B=1+A. In characteristic two (1+C)^(2^j)=1+C^(2^j); therefore the first power-of-two return is exactly the claimed P. The unit group acting on the state has power-of-two order (bounded by h), so there is no smaller period outside the powers of two. The decomposition is direct, making the preperiod and period exact.

All joint multiplicities are explicit: the count of u<h is 2^(h−u)−2^(h−u−1), and at u=h is one. The analogous count for v<h is 4^(h−v)−4^(h−v−1), and at v=h one. Multiply the counts to get each pair (u,v); merge equal (a,b) if desired. Thus the two maximum transient lengths are ceil(h/2) and h, and the other's exact eventual period is determined by the transient. A common half-order cut is not just a numerical coincidence: the full lengths form reciprocal local observers on this complement.

For odd h=1, the profiles have no nontrivial periodic motion, only preperiod 0 or1. For h=2, A has maximum preperiod1 and period2; B has maximum preperiod2 and period1. For h=8, (A,B) max preperiods (4,8), max periods (8,4). Every possible valuation pair occurs by CRT.

This sharpens the archived complementary projection picture to literal state counts and exact clock histories; it does not identify the automata with ordinary Collatz, Rule 30 or tournament class enumeration.