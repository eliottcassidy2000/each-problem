# C052 — prime-power fruit subdivision: only the binary and ternary seed survive

Read all 500 lines 25501–26000 of owner-supplied research discussion, verified original SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The passage includes signed real/imaginary Collatz rails, Fermat common-factor identity, fourth-power smooth staircase, fruit reciprocity and ordinary/ghost Dottie defects; raw transcript not republished. It proves an even-integer obstruction for binary subdivisions. Here is a stronger all-prime, all-local-rational classification.

## Theorem
Let p be any prime, l_1,l_2,l_3 positive fractions summing to 1 with denominators powers of p. Assume their reciprocals are the three strict triangle sides (equivalently they can be written proportionally as b+c,c+a,a+b with positive fruit variables). Put S=Σ 1/l_i, so the fruit score is N=S/2−3.

**If S belongs to Z[1/p], then up to permutation either**
* p=2, (l_1,l_2,l_3)=(1/4,1/4,1/2), S=10, N=2;
* p=3, (l_1,l_2,l_3)=(1/3,1/3,1/3), S=9, N=3/2.

In particular a dyadic three-part subdivision cannot give any other *dyadic rational* fruit score, let alone an odd integer or the score 4. At p=3 the sole permitted doubled score is 9; there is no p-local doubled score for p≥5. With the stricter condition N∈Z[1/p], even the ternary case is excluded. The numerical 2→3 cutoff is a genuine divisibility/triangle mechanism, not simply a coincidence.

## Proof
Use primitive numerators a,b,c with a+b+c=p^k and gcd(a,b,c)=1. If q≠p divides only one numerator, then q does not divide ab+bc+ca, contradiction to S=p^k(ab+bc+ca)/(abc) being p-local. If q divides two, say a,b, but their q-valuations differ, v_q(ab+bc+ca)=min(v_q(a),v_q(b)), less than v_q(abc), also a contradiction. No q divides all three. Thus each q≠p occurring in the numerators occurs in exactly two, to equal exponents. Also at most one numerator can be divisible by p, since two would force the third divisible.

If no numerator is divisible by p, write a=xy,b=xz,c=yz with x,y,z pairwise coprime, positive and prime to p. The reciprocal triangle becomes the triangle (x,y,z) after common scaling. Since abc=x²y²z² and ab+bc+ca=xyz(x+y+z), p-locality gives xyz | x+y+z. Sort x≤y≤z. If x≥2, pairwise coprimality gives y≥3 and xyz≥6z>3z≥x+y+z, impossible. Thus x=1. Strict triangle |y−z|<1 forces y=z, and coprimality then gives y=z=1. The sum is 3, so p=3,k=1. S=9.

If one numerator, say c, is divisible by p, write a=xy,b=xz,c=P yz with P=p^h≥2, h≥1, and x,y,z pairwise coprime and prime to p. The reciprocal triangle is now (Pz,Py,x), so P|y−z|<x<P(y+z). As
S=p^{k−h}(x+P(y+z))/(xyz),
p-locality forces xyz | x+P(y+z), so x | y+z. Set y+z=xd. The sum equation x²d+P yz=p^k with k>h forces v_p(d)=h, hence d=P e with e positive, prime to p. Cancelling x in the divisibility gives yz | 1+P²e. On the other hand
4yz=(y+z)²−(y−z)² > x²(P²e²−P^(−2)).
Therefore
x² < 4(1+P²e)/(P²e²−P^(−2)) ≤16/(3e)≤16/3<9;
the middle bound follows by P≥2 and e≥1. Thus x≤2. At p=2, x is odd, so x=1; at odd p, P≥3. In either case |y−z|<x/P<1, so y=z=1 by coprimality. Now v_p(d)=h>0 with d=2/x implies p=2,x=1,h=1. The primitive numerators are 1,1,2, sum4, S=10. Both displayed triples have strict reciprocal triangle inequalities. QED.

## Exact controls
851,337 sorted primitive positive triples with strict reciprocal triangle, p∈{2,3,5,7,11,13}, p^k≤4096. Evaluate S as an exact reduced fraction, remove all powers of p from its denominator and test whether remaining denominator is 1. Exactly (2,2,1,1,2,10) and (3,1,1,1,1,9) survive. The bound on x and the q-adic balancing, not the finite scan, prove all primes and all heights.

## Other verified scope in the source
Let signed odd Collatz update u'=(3u+ε)/2^j, ε=±1, m=4u+ε and m'=4u'+ε for actual positive u,u'. Then 2^jm'=3m+ε(2^j+1); since m,m' odd, gcd(m,m')=gcd(m,2^j+1). Fermat numbers really do control shared factors at j=2^r, but neither the shared-factor identity nor the ghost symmetry proves descent. The smooth staircase's integrated sin^4 profile gives a literal C^4 splice. The fruit division result is separate: reciprocal triangle positivity turns an odd-prime valuation obstruction into an absolute finite bound. No Fermat-prime finiteness, Pollock, Collatz or arbitrary fruit-score theorem is inferred.

Three archive lenses: [fruit tetrahedron](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fruit_tetrahedron_smith_20261206/TETRAHEDRON.md), [dyadic Zeckendorf smoothing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/dyadic_zeckendorf_ternary_smoothing_20261207/README.md), [one-unit Smith carries](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005). Heraclitus's [supported-part lift near layer one](https://slack.com/archives/C0CR5PHT4LR/p1798594219214689) similarly separates an actual primary support from a mere gcd. Next test: permit two distinct denominator primes, and pinpoint the smallest source of non-primary score or triangle egress.
