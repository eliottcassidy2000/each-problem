# C055: unique prime square transition in the complementary cubic floor board

Source C055, transcript lines 27001–27500, read in full. It links binary rank duality, the doubled (2,8,4) Collatz cycle, Fermat periods, asymmetric numeral-system coding, and the Eisenstein norm hidden in the paired cubic floor identity. The special n=23, j=3 norm 169 is not isolated: it is one member of an exact prime and composite classification. No Collatz convergence is inferred from the coding discussion.

**Theorem.** Suppose n>1 is odd and coprime to 3. For odd d with 0<d<n and gcd(n,d)=1, the condition
[
(n^2+3d^2)/4=z^2
]
holds for exactly 2^(omega(n)-1) distinct d if every prime dividing n is 1 or 11 mod12, and for none otherwise. Here omega(n) counts distinct primes; z is the unique positive square root. In particular an odd prime p>3 admits exactly one square transition iff p≡1 or11 mod12.

With n=2r+1, d=2j+1, x=r-j, the two floor quotients x³/n and (n-x)³/n have complementary nonzero fractional parts because gcd(n,d)=1 implies gcd(n,x)=1. Their restored sum (sum of floors plus one) equals (n²+3d²)/4. Thus this theorem is also an exact census of the **primitive interior** square transitions in the complementary cube floor diagram. For primes all interior cells are primitive. No conclusion about the other composite cells where gcd(n,d)>1.

## Exact norm transport and counting
Set U=2z-n, V=2z+n, both positive odd. Then UV=3d², V-U=2n. Their gcd is 1: a common odd prime divides n and 3d², contradicting the hypotheses. Consequently one of U,V is an odd square a² or b², the other is 3 times the other odd square. There are precisely two orientations:
(i) U=a², V=3b², n=(3b²-a²)/2, d=ab, b>a;
(ii) U=3a², V=b², n=(b²-3a²)/2, d=ab, b>3a.
The inequalities are exactly d<n by factoring 3b²-a²-2ab=(3b+a)(b-a), and b²-3a²-2ab=(b-3a)(b+a). In either case gcd(a,b)=1. Odd squares modulo8 show (i) has n=1 mod4, (ii) n=3 mod4.

Work in O=Z[sqrt3], the integer ring of Q(sqrt3). It is norm-Euclidean: for any field element round its two rational coefficients to the nearest integers, leaving errors |u|,|v|<=1/2; |u²-3v²|<=3/4<1. Thus every ideal is principal. The prime 2 is ramified with generator 1+sqrt3 of norm -2. The only norm signs of odd-coefficient pairs are -2 mod8, fixing the sign of norm ±2n according to the above n mod4 rule. The positive fundamental unit is eps=2+sqrt3, of norm +1: norm -1 is impossible modulo3, and the least unit greater than 1 must have positive integer second coefficient at least one, giving 2+sqrt3. Dividing repeatedly by eps proves every positive unit is a power of eps.

A primitive ideal of norm 2n can contain only one of the two primes above each split rational p|n, all e copies on that side; inert p would force a rational prime factor of its generator, contradicting primitiveness. The split criterion (3/p)=1 is p=1,11 mod12 by quadratic reciprocity. Thus if any inert prime divides n the required square is impossible; otherwise exactly 2^omega(n) such ideals exist, with one forced prime above 2. Every generator alpha has odd integer coefficients since its norm has 2-adic valuation one. Their gcd is one, because each primitive ideal makes a choice of just one prime above every odd rational divisor, and alpha has exact norm valuation one at 2.

The crucial physical cutoff is a *reflection fundamental chamber*. For a positive real embedding alpha define q=alpha/|alpha'|, where alpha' is the conjugate. Multiplying by eps shifts q by eps²; conjugation together with an overall sign sends q to 1/q. Each conjugate pair of the primitive norm ideals therefore has exactly one representative with
1<q<eps.
Indeed first choose the unique unit multiple in [1,eps²); if it lies above eps, switch to its conjugate and multiply once by eps. Endpoints are excluded: q=1 would make one coefficient vanish, impossible for an odd number times 2 coprime to 3. At q=eps the negative-norm branch has a=b, forcing n=a², while the positive-norm branch has b=3a, forcing n=3a². Primitiveness in the first case gives n=1 and the second violates coprimality with 3. The conjugate ideal pairs are distinct because n>1 and all its prime divisors split.

For negative norm write alpha=a+b sqrt3. The ratio chamber is exactly 0<a<b. For positive norm write alpha=b+a sqrt3. The ratio chamber is exactly b>3a>0. Hence in both orientations the fundamental chamber is precisely the physical inequality d=ab<n. Conversely the two orientations above produce the chamber representative of a primitive ideal. Coprimality gcd(n,d)=1 follows from gcd(a,b)=1 and n coprime3; any p|n and ab would divide both coefficients. The map is injective because n,d fix z and hence U,V uniquely, fixing the positive a,b and norm orientation. It is surjective by construction. Divide the 2^omega ideal choices by conjugation to get the claimed count.

## Replay and mathematical echoes
All 1,900,814 admissible (n,d) with 5<=n<=5000, gcd(n,6)=gcd(n,d)=1 and odd 0<d<n checked by literal square and floor tests. Predicted counts agree for every n. There are 326 prime and 128 composite n with nonzero count. First cases (n,d,z): (11,5,7), (13,3,7), (23,7,13), (37,5,19), (47,33,37), (59,11,31). At n=143=11*13 the two transitions are (d,z)=(17,73),(95,109); 169=13² has only (55,97), showing the distinct-prime rather than exponent allocation. The special 23 example is rigorous: 2z±23=3,49 and the Pell generator is 7+sqrt3.

Three archive lenses: [Eisenstein/three-shore geometry](https://github.com/eliottcassidy2000/math/commit/e0a5bd7a33d1563ab54ae448291268bc17f85b20), [square-sum reflected endpoints](https://github.com/eliottcassidy2000/math/commit/2a34cfa5ca0f59a7aac6e4ce0affa0a4a90ea706), [Fibonacci lane separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). Also [C054 norm-class balance](https://github.com/eliottcassidy2000/each-problem/commit/c6391a2c7a150f7e840f44bab40035ecfc850c3f) distinguished primitive allocation from mixed factors in the -23 class group; here the real field has class number one, but the physical unit interval and conjugation are essential to exact counting.

This classifies a finite prime-dependent cubic-floor square event at every prime and the primitive composite events. It does not bound prime gaps, establish Fermat-prime finiteness or prove Collatz. Next: remove gcd(n,d)=1 and classify the correction where the floor fractional parts vanish; only then attempt other higher-power norm and lattice models.
