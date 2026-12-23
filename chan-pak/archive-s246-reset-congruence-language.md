# The certified physical resets are forbidden on the 7p lane

Source: [math Session 246, lawful rank-one reset](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session246_unifying_principles_20261110/bridges/RESET_PRINCIPLE.md). Its prime pruning factorization has a sharper consequence for the other Chan–Pak lane.

From its physical seed t=(1,0,2,1), an occurrence r=(OJ or JZ)Z^m O^k J, with m≥0,k≥1, after prefix u factors the final Hamilton count as

    H(urw) = [D(u)+2^(m+1) U(u)] H(O^(k−1)Jw).

Both factors are actual Hamilton counts: the first is D after OJ followed by Z^m, and the second is the physical suffix from the restarted seed. The first is at least 5 and the second at least 3. Therefore if H(urw)=7p for an odd prime p, one factor must equal 7; neither is 7 by the ordinary all-order exclusion. This in fact rules out even ONE such reset, not just multiple resets. The same argument covers p=7 and all rewrites with exactly the same matrix.

More generally, a sequence of t disjoint displayed reset factors in a word implies Ω(H)≥t+1, where Ω counts prime factors with multiplicity. Apply the first factorization, keeping the remainder from its physical restarted seed. That remainder's word still includes all later disjoint reset occurrences literally (the new prefix does not erase suffix symbols), so induction extracts one factor >1 at each reset and leaves one final factor >1. Moreover every extracted factor is an actual tournament count, not a formal normalized gadget count. This distinction matters: [S242's cofactor 21](archive-s242-cofactor-twenty-one-reduction.md) can appear after numerical division of a graft count, but cannot be an extracted physical factor here.

This excludes these named subwords for the prime and 7p lanes within the O/Z/J presentation grammar. It makes no claim about every rank-one word, or about scalar attainability by other physical constructions.
