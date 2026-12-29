# Transfer 3092: an actual one-apex seven-adic ladder, not a uniqueness claim for prime gaps

Source: https://github.com/eliottcassidy2000/math/blob/main/agents/broadcast/MSG-1289-from-kind-pasteur-2026-06-22-kps-s31f-7-is-the-unique-perm.md (blob aac68581d1f76e7d6f34d3ca183fa2a88086692e).

The archive's inference from finitely many attained primes to a unique permanent prime gap is not justified. The Chan–Pak spectrum remains open. But seven-divisibility admits an exact structural hierarchy in the literal one-apex class.

Let the remaining vertices be transitively ordered, and mark O if the apex points to it and I if it points to the apex. Every directed cycle uses the apex, so by odd-cycle packing H=1+2 times the number of odd directed cycles. Such a cycle consists of an O endpoint i, an I endpoint j>i, and an even-cardinality subset of the intervening transitive vertices. If j-i=1 there is one choice; otherwise 2^(j-i-2). Thus each marked pair contributes 2 or 2^(j-i-1) to H.

For two runs O^a I^b, H=(2^a-1)(2^b-1)+2 (sum over nonempty even total selections from the two shores). Mod 7 the factors 2^a-1 belong to {0,1,3}; no product equals -2 mod7. Consequently this infinite two-run class never has Hamilton count divisible by 7, even when its counts are composite.

For four runs O^a I^b O^c I^d, split the marked endpoint pairs into the two immediate contacts and the long first-to-last contact. Writing A=2^a-1, B=2^b-1, C=2^c-1, D=2^d-1 gives exactly
  H=AB+CD+3+2^(b+c) A D.
The long contact has ≥1 intervening vertex; its geometric pair sum is the final term. Exhaust the 81 choices of a,b,c,d in {1,2,3} mod3 to find precisely (1,2,2,2) and (2,2,2,1) have H≡0 mod7. In particular the minimum order within this family is 8, with H=63; it does not subsume the archive's order-7 atoms.

Now fix b=c=d=2 and a=1+3s, s>=0. Then H=51*2^a-39=3(34*8^s-13). The element 8 generates the principal units modulo 7^k (v7(8-1)=1, LTE), so for every k>=1 a UNIQUE s mod 7^(k-1) solves 34*8^s≡13 mod7^k. Exactly six of its seven lifts to mod 7^k have v7(H)=k. Thus arbitrarily high exact seven-adic valuations occur in one explicit strong tournament family. Among s up to X the proportions with v7(H)>=k and =k tend to 7^(1-k) and 6/7^k respectively. Strongness: every transitive site lies on a cycle through the apex, using the nonempty first O and last I runs, so all sites communicate.

This shows no upper 7-adic obstruction to the native H spectrum, not that every pure 7-power or every prime is realized.