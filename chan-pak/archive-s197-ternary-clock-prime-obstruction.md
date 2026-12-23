# The returning ternary clock never enters the sevenfold lane

[S197](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S197.md) builds actual strongly connected tournaments with `H_m=60·3^m−1` and a physical `H↦3H+2` move. The opposite branch is not supplied by that pure-clone mechanism.

The entire returned count ray avoids divisibility by 7 only for five of its six phases, not all: (60\equiv4\pmod7), hence `7|H_m` iff (3^m≡2\pmod7), or (m≡2\pmod6). At such a phase one can sharpen it modulo 49: 3 has order 42, and solving (3^m=60^{-1}\pmod {49}) gives a single lift of that phase. The resulting two classes of questions differ: classify the exact seven-adic valuation on the fixed returning ray, and ask whether its quotient is prime in infinitely many phases. Even the full first answer would not prove the second, nor the coverage of all primes.

**Next test:** calculate the explicit mod-49 lift and use it to batch only the candidates of valuation one, keeping the physical recurrent guard separate from any arithmetic filter.
