# Quadratic chain growth: exact logarithmic escape, not prime prediction

[Source S90cc](https://github.com/eliottcassidy2000/math/commit/48691f387f56908b691fc66a01bd8f00a1a78d07) compares logarithmic interval ratios of arithmetic chains, with broad analogies. The exact scaling theorem is as follows.

Let x_(n+1)=x_n²+c with real c, x0>=max(4,sqrt(2|c|)), so x_(n+1)>=x_n²/2>=2x_n. Put l_n=ln x_n. Then l_(n+1)=2l_n+ln(1+c/x_n²). The limit L=lim 2^(-n)l_n exists and is positive: by iteration x_n>=2(x0/2)^(2^n). Moreover
  L=ln x0+sum_{j>=0}2^(-j-1) ln(1+c/x_j²),
  2^n L−ln x_n=sum_{j>=0}2^(-j-1) ln(1+c/x_(n+j)²).
As |ln(1+u)|<=2|u| for |u|<=1/2, the latter error has magnitude at most 2|c|/x_n², with sign c (zero when c=0). Its asymptotic expansion for fixed c is
  2^n L−ln x_n = c/(2x_n²)+(c−c²)/(4x_n⁴)+O_c(x_n^(-6)).
Proof: first log term to second order, second term use x_(n+1)=x_n²+c, remaining terms O_c(x_n^(-8)) by rapid growth. Consequently consecutive logarithmic interval lengths l_(n+1)−l_n are asymptotic to 2^n L and their ratios tend to 2, on both Sylvester-type and Lucas-type monic quadratic maps after the appropriate affine shift. This is a theorem about real logarithms (base changes cancel), not a melody or a primality predictor.

The archive's comparison of doubling a group element vs multiplying its odds by a fixed factor is different: with x=(n−1)/(n+1), multiplying odds by 2 is F(x,1/3), while F(x,x) squares the odds. Similarly ratios 3/2 and 4/3 translate by 1/5 and 1/7, respectively. The correct distinction between translation and power is essential for the odd-table clock; no biological or empirical hypothesis is inferred.