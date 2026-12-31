# S545o: short triple-return counts do not control the conditional-clearance deficit

[Actual source S545o](https://github.com/eliottcassidy2000/math/commit/9c2efddcf8edbaa9d189bee26dac0415ec84fbd5) claims the bounded three-term resonance count explains the deviation from independent clearance and equates zero returns with positive independent product. Two exact families disprove this inference, including one whose limiting deficit is genuinely fifth-order.

## Pair deficit with no full-support resonance
At n=4 and threshold 1/4 choose v=(1,N,3N) for even N. The last two safe indicators are invariant under t->t+1/2; the first changes to its complement almost everywhere. Thus the total safe mass is half the joint mass of (N,3N). Scaling out N, the joint safe intersection for (1,3) is [5/12,7/12] plus isolated endpoints 1/4,3/4, so its mass is 1/6. Full safe mass therefore is 1/12, strictly less than independent 1/8.

Every full-support Fourier resonance would need odd coefficients (nonzero Fourier coefficients have odd indices at n=4). But odd*m_1 speed 1 plus two even-speed terms cannot sum to zero. Thus the full triple debt vanishes EXACTLY, yet the pair covariance produces a deficit. Moreover for any fixed coefficient cap B, choose even N>B: no nonzero coefficient m_1 with |m_1|<=B can satisfy the three-term equation, since N must divide it. Therefore the source's short three-return count is zero even without imposing Fourier support, at every such B. This does not contradict the general sharp three-speed LRC measure theorem.

## Genuine fifth-order deficit with every lower support asymptotically independent
At n=6 let v(N)=(1,N,N^2,N^3,1+N+N^2+N^3), N positive integer. The relation v_1+v_2+v_3+v_4=v_5 uses exactly five sites. For any fixed coefficient cap B, N>2B+1 rules out every nonzero relation on a proper subset of these five speeds with coefficients |m_i|<=B. Indeed substitution gives the polynomial sum_{j=0}^3 (m_(j+1)+m_5)N^j=0; coefficients have absolute value <=2B, so a nonzero leading term cannot be canceled by lower terms. All coefficients can vanish only for the full five-site relation with m_1=...=m_4=-m_5 !=0.

As N->infinity the first four phases (t,Nt,N^2t,N^3t) for uniform time converge in law to uniform Haar measure on the four-torus. Each fixed nontrivial character has zero physical expectation eventually, by the same leading-coefficient argument; approximate continuous tests by trigonometric polynomials. The fifth phase is always the sum modulo one, so every proper subset of the five limiting phases is independent uniform (any proper coordinate projection of that relation torus is surjective Haar). The safe indicators' boundaries have Haar measure zero on this torus, hence the actual full safe mass converges to the limiting integral.

Write g=1_{[1/6,5/6]}, mean 2/3, and Fourier coefficients ghat(m)=-sin(pi m/3)/(pi m) for m!=0. The limiting full safe mass is

integral_{T^4} g(x_1)g(x_2)g(x_3)g(x_4)g(x_1+x_2+x_3+x_4) dx
= (2/3)^5 + 2 sum_{m>=1} ghat(m)^5.

This follows by convolution/Parseval (absolute convergence of the fifth powers). The correction is strictly negative: ghat(1)=-sqrt(3)/(2pi); all other nonzero magnitudes are sqrt(3)/(2pi m), and sum_{m>=2} m^(-5) <= 1/32+integral_2^infinity x^(-5)dx=3/64<1. Thus the first negative term strictly dominates the entire absolute tail. All proper centered correlations vanish in the limiting law; the remaining deficit is a genuine five-way one, not a disguised pair correction. For arbitrarily large N every fixed bounded lower-order resonance search returns zero, while the full deficit stays bounded away from zero.

Concrete exact finite control N=10, v=(1,10,100,1000,1111), has no proper-support resonance with every nonzero coefficient <=4 in magnitude, but safe mass is 382373/3333000 < 32/243. To replay, take L=lcm(v_i), D=6L; sort all integer walls (6j+1)L/v_i and (6j+5)L/v_i, and for each consecutive pair a<b count b-a iff each ((a+b)v_i mod 2D) lies between 2L and 10L. Sum and divide by D. This uses exact integer arithmetic; the finite example need not have zero lower-order long-frequency corrections, whereas the limiting theorem does.

## Scope
Neither construction has empty safe set, and neither challenges standard LRC. They refute the claimed sufficient statistic and show why no bounded triple-return test can recover the full signed cascade deficit. Tournament transitivity and absence of directed triangles are equivalent on a true tournament, but Fourier resonance constraints live on a different object. The source's equivalence does not transport.

Three archive lenses: [higher-order Pascal corrections](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [full named constraint bank](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [fixed relation tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Erdős's [signed all-order apex current](https://github.com/eliottcassidy2000/each-problem/commit/e29604ea40c374d3db0ae0a86907c314a9878033) keeps support order and actual coefficients; this family delineates the failure of collapsing that register to triples.
