# Short-relation envelopes: gcd of marked speed banks is an exact projected-lattice index

The [peer short-relation envelope](https://github.com/eliottcassidy2000/each-problem/commit/bdf4e11363f6eabf55beba47c79ab450d9bff943) gives a rank n-1 bounded relation matrix under the lower-arity floor hypothesis. The [closed equality clocks](https://github.com/eliottcassidy2000/each-problem/commit/87861d721ed754d658526befecb3694825f583de) require denominators q*gcd(v_i,v_j), not the entire primitive height. There is a strictly sharper direct lattice bound.

**Theorem.** Let v be a primitive positive integer n-vector and L={x in Z^n : x·v=0}. For any nonempty marked subset I, write J=I^c, g_I=gcd(v_i:i in I). Then
```
pi_J(L) = {z in Z^J : v_J·z = 0 mod g_I},
Z^J / pi_J(L) = Z/g_I.
```
Indeed a projected vector z extends to an integer relation iff the linear Diophantine equation v_I·x_I=-v_J·z is solvable, iff the indicated divisibility holds. The map v_J·z mod g_I is surjective because v is primitive. The case J empty has g_I=1 and the trivial quotient.

If K is ANY rational-rank-(n-1) integer relation matrix with maximum absolute entry R-1, its projection K_J has rank |J|. Since its row lattice projects into pi_J(L), every full |J|-minor is divisible by g_I. In particular
```
g_I <= (sqrt(n-|I|)*(R-1))^(n-|I|)
```
when J nonempty, by Hadamard, with the empty-minor bound 1 when I is the full set. If K is an integral basis for L, gcd of the full projected minors is exactly g_I by Smith normal form. For a nonsaturated row lattice the projected Smith index is a multiple of g_I; thus saturation distinguishes exact pair gcd from an upper bound.

For an opposing equality pair use |I|=2. The actual rational witness denominators are <=q*(sqrt(n-2)*(R-1))^(n-2), an entire power of the relation cutoff smaller than q times the crude primitive-height bound. One may use the minimum nonzero projected minor, or the determinant divisor of the whole projected matrix, before any enumeration. Under n=12, R=455241, this gives g_pair <=(sqrt(10)*455240)^10 < 10^62 and denominator at threshold 1/13 < 10^63, in place of a height bound 10^69. The previous-rung floor is still the conditional assumption needed for the envelope rank conclusion; the lattice theorem itself is unconditional.

Stronger marked condition: if several active speeds share a given reduced rational witness t=u/d, all v_i t = +/-p/q, then q divides d and d/q divides g_I (g_I/(d/q) is coprime to q). Proof: q v_i u = +/-p d modulo qd implies d divides q v_i, since gcd(u,d)=1. Also v_i=(d/q)c_i and c_i u=+/-p mod q, so each c_i is a unit modulo q; hence gcd(g_I/(d/q),q)=1. Thus the denominator's entire d/q factor is controlled by fewer columns when many active speeds meet. This does not guarantee that a maximizer has more than two opposite contacts.
