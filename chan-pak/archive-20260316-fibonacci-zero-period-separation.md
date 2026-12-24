# The Fibonacci zero clock does not record the full period

[Archive source](https://github.com/eliottcassidy2000/math/commit/8d44f25692d9acf396da45051753d622e93997e9).

For modulus m≥2 the state (F_j,F_{j+1}) evolves by an invertible matrix. If a is its first positive zero index, then the state there is (0,u) with u a unit (both coordinates cannot vanish modulo any prime dividing m). The recurrence restarts up to multiplication by u. Consequently zeros occur exactly at multiples of a, and the full period is a·ord_m(u). CRT gives lcm of the zero clocks and, separately, lcm of the state periods. For 21 the first zero is F_8=21 and the next coordinate F_9=34≡13; 13²≡1 and 13≠1 mod 21, so the state period is 16. This recovers the two clocks without invoking the tournament value 189.

A useful exact connection to the consecutive-square echo is F_{j+1}²+F_j²=F_{2j+1}, the Fibonacci addition law at two adjacent indices. If the doubled index 2j+1 is composite, any prime divisor d of it with d≥3 and d<2j+1 gives the proper factor F_d by the addition law. Primality of the index is therefore necessary for a prime square sum in this family, not sufficient.
