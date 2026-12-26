# S12: the whole 4! slice and a finite search for every fixed factorial

[Archive S12](https://github.com/eliottcassidy2000/math/commit/a389367c34888892a78aefc06003bc1e57de58f0) scans the surface 2^y−y^k. The exact 4! slice, with y,k positive, consists only of (10,3).

More generally fix b≥2, put F=b! and v=v₂(F). Any solution of 2^y=y^k+F has y even. If y≤v there are only finitely many y to test; y≥2, so y^k<2^y bounds k. If y>v the two-adic valuation of 2^y−F is exactly v. Thus k·v₂(y)=v, and k must be a positive divisor of v. For each such k, the ratio 2^y/y^k is strictly increasing for y≥2k, since (1+1/y)^k≤exp(1/2)<2. Once that ratio exceeds 1, the difference 2^y−y^k also increases strictly and tends to infinity. Stop that search as soon as the difference exceeds F after y≥2k. This is a terminating exact method for each fixed b, not one bound uniform in b.

For b=4, v=3. Directly y=2 fails, so k∈{1,3}. For k=1 the difference increases and jumps from 12 at y=4 to 27 at y=5. The k=3 slice was solved in the [S11 audit](https://github.com/eliottcassidy2000/each-problem/commit/31efba5a7dacb9827b22ca6935cde89241314d2e).

The zero-gap spine in S12 is a double exponential, y=2^(2^j), k=2^(2^j−j) for j≥0, not unbounded tetration height. A power-of-two factorization forces y=2^m and then mk=2^m forces m=2^j. After 65536 the next y is 2^32, not 2^65536.

The [neutral-fiber seminar result](https://app.slack.com/archives/C0CR5PHT4LR/p1798290569963789) distinguishes a whole fiber from one preferred representative; here the valuation filter certifies that the bounded candidate slices exhaust the entire 4! fiber. An analogous finite cap on the first physical wall contact in Gilbreath would need information about consecutive-prime gaps not present in the residue model.
