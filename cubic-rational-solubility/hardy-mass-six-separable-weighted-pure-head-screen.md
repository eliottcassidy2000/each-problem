# Mass-six separable weighted pure-cube head screen

30 December 2026. Complements [Nemenyi's relative denominator port](https://github.com/eliottcassidy2000/each-problem/commit/44d79d66e046c06f89547eee689a83381ca6c705) and [mass-five exact rank reduction](https://github.com/eliottcassidy2000/each-problem/commit/1c7c8aa3f06f5fd71a838aee98bd4921eba17cf3).

Consider p=a x³+b y³+c x²+d y²+e x+f y+C with 1≤a≤b, C>0 and total integer coefficient mass exactly 6. Sign changes of x,y and overall sign normalize these signs; swapping x,y orders a,b. This excludes mixed leading cubic terms and the lower cross term xy. The finite bank has 190 arrays (not all distinct isomorphism classes; swap may duplicate when a=b).

Write x=X/(uD), y=Y/(vD) where u,v>0 coprime, D the gcd of the two reduced denominators. Every rational point has uv | lcm(a,b). Indeed at a prime p where the larger denominator valuation exceeds max(v_p(a),v_p(b)), the term with that denominator would have strictly smaller valuation than every degree≤2 term. Only the other pure cube can cancel it, forcing 3(d_x−d_y)=v_p(a)−v_p(b). At other primes both denominator valuations are bounded by max(v_p(a),v_p(b)). In both cases their difference in absolute value is at most max(v_p(a),v_p(b)); because u,v are coprime this proves the divisibility. This is a necessary finite port set, not a sufficient arithmetic condition.

For each such port and D≤H/max(u,v), set L=uvD, α=vX, β=uY. Make an exact integer hash of bβ³+dLβ²+fL²β over |Y|≤H, coprime with vD, then lookup −(aα³+cLα²+eL²α+CL³) for |X|≤H coprime with uD. This is a quadratic-size bounded bank per port. No floating evaluation is needed. Running with H=120, 183 arrays have zeros, all of these have actual least height ≤63. The largest confirmed least height is 63, exactly the already-reported 1+x³+y³−x²+2y=0, with (46/63,−25/63), up to swapping. Higher-height tangent candidates (83,82,65) in this bank all have smaller zeros of height one or two.

Seven arrays have no witness in this finite box. Of these, three genuinely have a primitive projective mod9 obstruction (test all normalized tuples with first unit coordinate fixed to 1, earlier coordinates divisible by 3):
- 1+x³+2y³−x+y;
- 1+x³+3y³−x;
- 1+x³+3y³−x².

The remaining four must NOT be labeled globally insoluble based on search:
- 2+x³+y³−x−y;
- 4+x³+y³;
- 1+x³+2y³−x−y²;
- 1+x³+2y³+y−x².

In particular the second is the classical sum-of-two-cubes curve, birational to E:Y²=X³−108 by the standard x³+y³=k transform (k=−4, initially −432k² constant, then scale by 2). Its independent rank certificate can reuse that exact short model from the mass-five bank if the matching rank result is verified. The first has a rational infinity point, so should likewise reduce to a marked elliptic rank check. The two 1,2 heads lack rational infinity because 2 is not a rational cube; local viability in this finite sieve does not establish a point or a torsor obstruction.

No upper bound for H_3(6), no general exponent-Laver comparison. This is a concrete finite support split with exact arithmetic and three finite local no-certificates.
