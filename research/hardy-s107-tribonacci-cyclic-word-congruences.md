# S107 — Newton sums are literal cyclic run counts

Source [S107](https://github.com/eliottcassidy2000/math/commit/eb704be7c775ae3b20049be1ebbd57f20f8434b2) observes Newton traces L_3=7,L_5=21,L_8=131 for the tribonacci polynomial and relates them to Hamilton count numerals. The traces do have a native combinatorial meaning, independent of those numerical coincidences.

Let L_n=τ^n+α^n+ᾱ^n, with L_0=3,L_1=1,L_2=3. Consider indexed binary words of length n whose infinite periodic repetition contains no substring 111. There must be a zero. Track the number 0,1,2 of immediately preceding consecutive ones; reading zero resets to state0, reading one increments until state2. The transition matrix is
`A=[[1,1,0],[1,0,1],[1,0,0]]`
and its characteristic polynomial is x³−x²−x−1. Each indexed periodic valid word determines exactly one closed state walk (the last zero determines the state), and conversely every closed walk determines its binary labels. Therefore L_n=trace(A^n) counts precisely these words for every n≥1, including short periods (L_1=1,L_2=3).

Let P_n count primitive cyclic orbits of least period n. Rotating a primitive word gives n distinct indexed words; all allowed indexed length-n words arise by repeating a primitive orbit of length d|n. Thus
`L_n=Σ_(d|n)dP_d,   P_n=(1/n)Σ_(d|n)μ(d)L_(n/d)`.
In particular for p prime and a≥1 with p∤m, L_(p^a m)−L_(p^(a−1)m) is divisible by p^a. This is an exact all-prime congruence, not only a low-order numerical resemblance. For prime p, L_p≡1 mod p. Also P_n=τ^n/n+O(τ^(n/2)): all proper divisors are at most n/2, and |α|<1. The exact integer replay of the first 100 primitive counts gives nonnegative integers; P_1..P_12=["1","1","2","2","4","5","10","15","26","42","74","121"].

The source's linear trace relation depends on tribonacci indexing: with T_0=T_1=0,T_2=1, L_n=3T_n+4T_(n−1)+T_(n−2) for n≥2, since both sides obey the recurrence and agree at n=2,3,4. A version indexed with 1,1,2 must shift those indices. The closed-walk trace count here retains periodic run exclusions, not directed Hamilton cycle existence. The cyclic congruence marks a bridge to automorphism orbit weighting and the Rule90/Gilbreath run-address programme, without a new forbidden H value.
