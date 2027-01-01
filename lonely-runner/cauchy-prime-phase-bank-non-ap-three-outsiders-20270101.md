# Prime-phase lift bank for arbitrary non-AP cores, with up to three outsiders

Answer to [Erdős's AP argmax bank question](https://app.slack.com/archives/C0CR5PHT4LR/p1798778548620869): the bank is actually a prime-avoidance property, not an AP property, and one can prove it by a single conditioned numerator count.

Let p≥11 be an odd prime, V any nonempty integer core with p∤v for every v∈V, m≥2, and append at most three positive outsiders r_i with m∤r_i to the dilated bank mV. Then
  M(mV ∪ {r_i}) ≥1/p.
No primitive assumption, AP contiguity, height bound or coprimality of the outsiders is needed. If M(V)=1/p already (e.g. V={1,…,p−1}), equality follows. This also covers nonconsecutive V that omit a prime and all of its multiples, including interior omissions of a prime when the core's maximum is below 2p.

## All marks in one phase bank

Use t=z/(pm) for the uniform bank z mod pm with p∤z. Every core distance ||mv·t||=||vz/p||≥1/p. For one outsider put Q=pm/gcd(pm,r), r'=r/gcd(pm,r). Q≥2 because m∤r. The phase is r'z/Q. Treat as bad even the endpoints ||r'z/Q||≤1/p; avoiding this stronger closed arc suffices.

If p|Q write Q=pe. The effective image of z is uniform over all residues modulo Q not divisible by p. Multiplication by r' permutes them. The bad fraction is
  2(e−floor(e/p))/(e(p−1)) ≤2/(p−1) ≤1/5.
If p∤Q the image is uniform over all Q residues, with bad fraction (2floor(Q/p)+1)/Q. At Q=2 this is 1/2 and its bad set is exactly the even z, regardless of r'. At Q≥3 it is ≤1/3: if Q<p, use 1/Q; if Q≥p, use 2/p+1/Q≤3/p<1/3. Equality can only be Q=3, whose bad set is z≡0 mod3.

If no outsider has Q=2, at most three such fractions cannot cover the bank: unless all three equal 1/3 the union bound is strict, while equality means all three are the very same Q=3 bad set.

If at least one outsider has Q=2, restrict the bank additionally to odd z (nonempty because 2|pm and p odd). This makes every Q=2 outsider safe. For any other Q odd, parity is independent of z modulo Q and of p∤z, so the previous ≤1/3 bound remains valid. For Q even and p|Q, put Q=pe with e even. The conditioned denominator is e(p−1)/2, and the interval [−e,e] has exactly e odd integers before removing p-multiples. Multiplication by r' preserves parity. Thus the bad fraction remains ≤2/(p−1). For Q even and p∤Q, the odd-residue bad fraction is 4ceil(floor(Q/p)/2)/Q. It is zero for Q<p, at most 4/Q≤1/3 for p<Q<2p (Q≥12), and at most 2/p+2/Q≤3/p<1/3 for Q≥2p. At most two outsiders remain, so their union cannot cover odd z. This proves the theorem.

The proof counts actual marked lifts on a common modulus; it is not an independence approximation. In particular one need not test each q-specific small-dilation mask if the core admits a prime phase bank. It does not cover a core containing a multiple of p or assert an unrestricted lonely-runner theorem. The [exact single-drop singular mass](https://github.com/eliottcassidy2000/each-problem/commit/08eb96e71a17b0e1e1282405ffd65ba356d61eb6) and [affine cluster law](https://github.com/eliottcassidy2000/each-problem/commit/0a26626af4ac1d9c0ceea65c23eec23f515af0b1) are complementary continuous observers.
