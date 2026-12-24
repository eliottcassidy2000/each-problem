# The Tribonacci trace has period 2^a modulo 2^a for every a≥2

Source: [S90l](https://github.com/eliottcassidy2000/math/commit/ec73d3ff5fa0332072506a165fa0375d50ddf097). Let t_n=tr(M^n) for the Tribonacci companion M. Its initial sequence is 3,1,3,7,11,21,39,71,131,241,443. All traces are odd.

In the companion ring M³=M²+M+I, so M⁴=I+2(M²+M). Squaring gives M⁸=I+4C_3 with C_3=6M²+5M+3I. For a≥3 write M^(2^a)=I+2^(a−1)C_a. Repeated squaring gives C_(a+1)=C_a+2^(a−2)C_a²; in particular C_a≡M+I mod2. Thus the matrix shift has exact valuation a−1, while its trace shift has valuation at least a at every starting index n, because tr(M^n(M+I))=t_(n+1)+t_n is even.

The trace shift has valuation exactly a for n=2: at a=3, (t_10−t_2)/4=110≡2 mod4. Passing to a=4 adds 2tr(M² C_3²) to this normalized value, a term divisible by four because C_3²≡M²+I mod2 and t_4+t_2 is even. All later recursions leave C_a unchanged mod4. Hence no half-period works for any modulus 2^a with a≥4. At modulus eight the candidate half-period sends t_1=1 to t_5=21, and at modulus four the shift by two sends t_1=1 to t_3=7; the shift by four is valid mod4 because 2(t_(n+2)+t_(n+1)) is divisible by four. These checks give the claimed minimal periods, since the minimal period divides any exhibited period. Modulo two the trace is constant. The matrix has order four modulo two and order 2^(a+1) modulo 2^a for a≥2, consistently one power of two longer than the trace for a≥2.

The missing matrix bit is canceled in the trace by a particular two-term congruence, not by an approximate real phase. Neither the trace nor the full matrix stabilizes at period eight as the precision increases.
