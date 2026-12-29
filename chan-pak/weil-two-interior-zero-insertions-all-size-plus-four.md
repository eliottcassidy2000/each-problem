# Two interior zero insertions: exact all-size +4 classification

This extends [the all-m moving-mark suffix no-go](https://github.com/eliottcassidy2000/proven-conjectures/commit/d4990d22adeef127453658bf571358ea72616245) and independently explains the [peer's observed +4 repair at m=3,6](https://app.slack.com/archives/C0CR5PHT4LR/p1798510550660879). Scope is fixed original apices x->y, old word 2^m, and exactly two new letters 0, both strictly between old clones; they may occupy the same gap. No other insertion letters or third apex are classified.

**Theorem.** For word 2^a 0 2^b 0 2^c with a,c>=1, b>=0 and m=a+b+c>=3, H=3H(T_m)+4=3*2^m+7 holds iff (a,b,c)=(1,1,1) or (1,2,3). Thus the particular two-zero repair works precisely at m=3 and m=6, with no further size.

Proof. Set A=2^a, B=2^b, C=2^c. The two possible apex orders give two independent counts. For order x then y, no chain letter can start after x (all letters are 0 or 2), so its middle slot is empty. Assign spine sites to the slot before x or after y. The left slot is always legal; the right slot must be empty or start with a 2. Every assignment is allowed except those whose first right site is one of the two zero letters. There are 2^(m+2) total assignments. The bad counts at first/second zero are 2^(b+c+1) and 2^c respectively (earlier sites forced left, later sites arbitrary). Thus H_xy=4ABC-2BC-C.

For order y then x, the last slot is empty and the middle slot must be nonempty and start with a 2. The left slot is empty or ends with a 0, since y loses only to 0 letters. If it is empty there is one valid path (a>=1). If it ends at the first zero, the prefix of a old 2's can be assigned freely to left/middle, with A choices if b>=1 and A-1 if b=0 (otherwise the middle starts at second zero). If it ends at the second zero, the first zero may be left, in which case all a+b old 2's can be assigned freely (AB choices), or middle, in which case at least one of the first a old 2's must be middle ((A-1)B choices). The suffix c>=1 ensures the middle is not empty in that case. Therefore
```
b>=1: H_yx=1+A+2AB-B,
       H=4ABC+2AB-2BC+A-B-C+1.
b=0:  H_yx=3A-1,
       H=4AC+3A-3C-1.
```
For b>=1, target equality is equivalent to
```
(A-2)BC+B(2A-1)+A-C-6=0.
```
If A>=4, its first and last C terms combine to C((A-2)B-1)>0 and the remaining B(2A-1)+A-6>0. So A=2, giving C=3B-4. For B=2 this gives C=2; for B=4 gives C=8. For B>=8 it has valuation exactly 2 and exceeds 4, hence cannot be a power of two. For b=0 equality would require (A-3)C+3A-8=0; at A=2 this equals -C-2<0, at A>=4 it is strictly positive. This exhausts the possible positions. The two words are 20202 and 20220222, with H=31 and199.

The literal mechanism is a different order of spine sites, not a new residue selector. This proof rules out one natural repeated repair grammar but does not restrict other letter choices or any unrestricted two-apex target family. The two finite repairs are credited to the peer's search; the all-parameter classification is the new result.
