# S310: every intermediate packing rank occurs in a single strong profile fiber

[Source: literal triangle-pentagon trade](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session310_positive_clocks_20261113/ODD_CYCLE_TRADE.md).

Use the archived strong blocks A (order seven, packing rank two) and B (order eight, packing rank one), with Q_B=t Q_A. Write a binary word of r≥1 blocks, replacing each letter by A⇒1 or by B. The ordinal sum has order 8r, and its slot polynomial is Q_B^r regardless of the word. Wrap the entire sum in a directed triangle with the other two ports singleton. The result is strong, has order 8r+2, and has common full slot polynomial by the uniform-substitution theorem in the source.

If exactly j letters use A⇒1, the packing number is exactly r+j+1. Internal packings add over the ordinal word. The wrapper supplies one more triangle since every maximal internal packing has size at most 2r and leaves unused vertices. A crossing triangle uses both wrapper singletons, and thus at most one can be added. This proves the exact rank.

There are exactly binom(r,j) ordinary classes in the displayed subfamily at this specified rank. The large child of the prime cyclic quotient is intrinsic under isomorphism, as the only maximal proper module of size greater than one. Inside it the ordered SCC sizes uniquely parse the word: sizes 7,1 mean an A⇒1 letter and size 8 means B. So no two words represent the same graph. No claim is made about the rest of the profile fiber. Compared with the archive's two extremal constructions, this gives an exact binomial distribution on a natural sample inside one strong fiber, making the size of the hidden packing freedom explicit.
