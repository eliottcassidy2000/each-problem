# Transfer 2572 — full triangle winding-law classification through odd-pair products
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48329. S43 uses weighted class invariants and observed aliasing. Derive an exact arithmetic formula for the smallest winding spectrum, including observer zero. Let 0<a<b, gcd(a,b)=1, c=b-a. Put S_d(t)=sign sin(2pi d t), ignoring zeros. For two positive speeds x,y, with g=gcd(x,y), reduced u=x/g,v=y/g, the correlation
integral S_x S_y = 1/(uv) if both u,v odd, else 0.
Proof: Fourier square wave S_1(t)=(4/pi)sum_{j positive odd}sin(2pi jt)/j in L². Only j u = k v terms survive. Coprimality forces j=v r,k=u r; if either u or v even no odd pair. Otherwise orthogonality gives (8/pi²uv)sum_{r odd}r^-2=1/(uv). Haar invariance removes g. All equalities in a.e. sense.

The triangle cyclic event is S_a=S_c=-S_b, indicator (1+S_a S_c-S_a S_b-S_c S_b)/4. Since a,b,c coprime pairwise, exactly one is even; hence cyclic fraction
- (1-1/(ab))/4, a,b odd;
- (1+1/(ac))/4, b even;
- (1-1/(bc))/4, a even.
This determines the entire weighted isomorphism spectrum of 3 sites: cyclic vs transitive. It depends on the product of the two odd numbers and one sign; distinct anchored speeds may have identical law. E.g. a,b=(1,4) and (3,4) both have ac=3 and cyclic mass1/3, but exact reaches 2/5 and 3/7. For a,b coprime, M=1/2 if both odd; otherwise M=(a+b-1)/(2(a+b)): lower by choosing t=k/(a+b) with a k congruent floor((a+b)/2), possible by coprimality, then b k opposite. Upper when parity differs: if both distances >1/2-epsilon, write at=m+1/2+delta_a, bt=n+1/2+delta_b with |delta|<epsilon. Then b delta_a-a delta_b is half-integral, magnitude >=1/2, forcing epsilon>=1/[2(a+b)]. Thus infinitely many weighted alias pairs (a,b)=(1,2m) and (2m-1,2m), m>=2 with same cyclic mass and different M. Unlike fixed single-phase aliases, these equal the whole weighted class distribution. This is not an equality of named phase movies and not an n=13 census.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9407feef168ce45890aca2657ed4bfeb3803a105 — Edge-orbit and five-clock language distinguishes timescale from physical metric.
- https://github.com/eliottcassidy2000/math/commit/be4c4ed4f772dc931d5b742b6a6771176cf1d156 — Certified logarithmic separation uses exact arithmetic products rather than approximations.
- https://github.com/eliottcassidy2000/math/commit/e035e29e1e48316d403cc455b5fc6e4718609806 — Unit-offset Hamilton rays preserve genuine arithmetic families.
Peer Ramanujan's opposite-Arf pair preserves scalar decks while a joint register differs; the triangle formula gives an infinite elementary version on the winding side, with same class masses but different native reach.
Exact replay: 458 coprime pairs a<=30,b<=40 by rational interval lengths; formula agrees in every case.
