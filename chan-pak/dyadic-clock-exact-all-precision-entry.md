# Exact all-precision entry time of the Chan–Pak odd polynomial clock

The [finite 68-bit observation](https://github.com/eliottcassidy2000/math/commit/89d5cde9b9257334400149c5a62adc1920b87b8a) is valid at every precision. For Bf(x)=x²f(x)+x(f(x+1)−f(x−1)) on functions evaluated from integral odd polynomials, the worst stable-image entry time modulo 2^s is

    min { n≥0 : 2n+1+[n≡1 mod 3] ≥ s }.

The singleton f=x already attains it. This improves the [linear all-precision bound](https://github.com/eliottcassidy2000/math/blob/a07119824236cf43f6d8c05876454fbe1a311c2d/research/euler-chan-pak-dyadic-clock-linear-entry.md) on this submodule, not on arbitrary argument functions. This is a modular transient theorem, not realization of prescribed odd integer Hamilton counts.

## 1. Rescale the factorial basis

Put P_m=x∏_{i=1}^m(x²−i²), F_m=P_m/(2m+1)!=binom(x+m,2m+1), and G_m=2^floor(m/2) F_m. These are integer-valued. The following identities operate on the 2-adic coefficient space c₀ of sequences converging to zero, with basis G_m; evaluations converge and are continuous. All the operators below are bounded in the supremum coefficient norm. In fact,
    
    B F_m=(2m+2)(2m+3) F_(m+1)+(m²+6m+3)F_m+m F_(m−1).

To check this, the difference term x(P_m(x+1)−P_m(x−1)) vanishes on −m+1,…,m−1, and hence is a combination of P_m and P_(m−1). Its leading coefficient is 2(2m+1); evaluate at x=m to get the coefficient 2m²(2m+1) on P_(m−1). Then use x²P_m=P_(m+1)+(m+1)²P_m. For m=0 check Bx=x³+2x directly.

Split the rescaled coefficient matrix on even and odd m as [E D; C O]. E and O are diagonal with entries e_m=m²+6m+3. In the rescaled basis the upward coefficient is (2m+2)(2m+3) for even m, half that for odd m; the downward coefficient is 2m for even m and m for odd m. E is odd and O is 2 mod 4; C is even. The Schur complement S=O−CE⁻¹D is zero mod 4. More finely, S/4 modulo 2 is block diagonal on odd indices (1,3),(5,7),… with identical block
     
    M=[[0,1],[1,1]].

Here is an entry check. In an odd column j the diagonal subtraction via j−1 is j(2j)(2j+1)/e_(j−1); the route via j+1 is divisible by 8. Modulo 8 the remaining diagonal is 0 when j≡1 mod 4, and 4 when j≡3 mod 4 (substitute j=1,3,5,7 mod 8; odd inverses mod 8 are themselves). The two off-diagonal subtractions have numerators 2j(j−1) (row j−2) and 2(j+1)(j+2)(2j+3)(2j+5) (row j+2). After division by four, they are odd precisely for j≡3 and 1 mod 4 respectively. At j=1 the nonexistent lower route is zero.

## 2. Stable versus nilpotent

B is idempotent mod 2 in the rescaled coefficient space. Lift it to a commuting idempotent Π, by starting at B and iterating T↦3T²−2T³. The idempotence error squares in divisibility at each step and successive differences tend to zero. Modulo 4 the image of B is precisely the graph of CE⁻¹ over the even coordinates, because S=0 mod 4. The restriction of B to this graph is invertible, and is the identity mod 2. The kernel is a complementary graph, with even coordinate −E⁻¹D times the odd coordinate. Thus Π modulo 4 is the projection onto that image along the kernel: the cubic iteration fixes the zero action on the kernel and sends I+2A to I mod 4 on the image. In particular B kills ker Π modulo 4. As Π commutes with B, B/4 acts integrally on ker Π.

For y=(u,v) in ker Π write B y=4(u',v'). The first row gives u=−E⁻¹D v+4E⁻¹u'. The second gives v'=Sv/4+C E⁻¹u'. Since C is even, the induced dynamics on the odd coordinates modulo 2 is exactly M on each adjacent pair. M³=I.

For an integral odd polynomial f the coefficient of G_m coming from P_m is divisible by (2m+1)!/2^floor(m/2), so mod 4 only m=0,1 can contribute, and m=1 has even coefficient. Since B fixes G₀ mod 2, y=(I−Π)f is even. The odd coordinates of y/2 mod 2 are supported only at m=1: to check this, the odd rows of Π f modulo 4 are CE⁻¹ times its even rows, which equal those of f mod 2. Those rows consist only of the G₀ coefficient, and CE⁻¹ sends it modulo 4 to twice the same coefficient in row 1, and zero elsewhere. For f=x this gives the initial vector (1,0) on the first odd pair.

After n steps the nilpotent values are divisible by 2^(2n+1); their normalized odd coordinates follow Mⁿ. The only G_m with m>0 that can contribute an odd evaluation is G₁. For n≡1 mod 3 the first odd coordinate is zero, and the even coordinate u at m=0 of a kernel vector is congruent to the odd index 1 coefficient modulo 2 by the kernel graph. Every evaluation therefore gets one extra factor 2.

For f=x there is exact equality. If n is not 1 mod 3 then the normalized evaluation at x=2 is odd (G₁(2)=1; G₀(2)=2; G_m(2)=0 for m≥2). If n≡1 mod 3 then the normalized G₁ coefficient is even and G₃ coefficient is odd. At x=4 the contributions from G₀,G₁,G₂ are respectively multiples of 4, 2 times an even coefficient (G₁(4)=10), and multiples of 4 (G₂(4)=12); G₃(4)=2 and m≥4 terms are divisible by 4. Thus the normalized value is 2 mod 4, proving sharpness.

Finally B−I is divisible by 2 on im Π, and is invertible on ker Π with an integral inverse. For comparison with the *finite integral-polynomial value module*, the stable/nilpotent projection modulo 2^s is a polynomial in B by the same idempotent iteration, so it preserves that module. Its two factors agree with the finite Bézout decomposition for B^s(B−I)^s=0. Thus entry into the stable image is precisely vanishing of the nilpotent part as a function, not vanishing of all its rescaled coefficients. An independent singleton replay for n=0,…,75 applies (B−I)^(2n+4) and B^n, on exact integer argument samples to spot-check the threshold and its failure one bit higher.

## Cross-check and scope

The [Collatz common-phase model](https://github.com/eliottcassidy2000/each-problem/commit/634bde2681d19e33dd9dbb70675346938a484c8e) similarly keeps a carried mark before passing to an observed output; here forgetting the odd-index partner would instead erase the exact period-three bonus. No relation equating the two dynamics is claimed. Three archive lenses: [simultaneous factorial Smith budgets](https://github.com/eliottcassidy2000/math/commit/74c91f961424bbcb754f52df6543cf22d2336836), [pointwise activity jets for hidden wraps](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea), and [the exact two-scale tripartite read](https://github.com/eliottcassidy2000/math/commit/34e8fb7c33fcc0403456a30ab82efd756626f0a1) each distinguish a coarse estimate from the coordinate that supplies the extra precision.
