# Linear congestion strip for the departure-shell gcd maximizer

Follow-up to [fixed departure](https://github.com/eliottcassidy2000/each-problem/commit/75d1f4be2d01895dfc3cc0b1a15c898d6775d13f) and [Lagrange's near-capacity residue-three theorem](https://github.com/eliottcassidy2000/each-problem/commit/13f4b55a0efc5971297692d2776beee7e26cdcba). We improve the quadratic strip to a linear strip.

Fix k cycles of lengths 3+2b_i with b_i>=0, sum b_i=q. Set s0=floor(q/3), e0=1[q mod 3 !=0]. If k>=4q+2 then the maximum of S=sum_{i<j}(gcd(3+2b_i,3+2b_j)-1) is
[
 (k-e0)(k-e0-1)+3s0(s0-1).
]
One maximizing partition has s0 copies of b=3, one b=q mod 3 if nonzero, and zeros elsewhere.

Proof. A good part has b=3c; write s for the sum of c over good parts and e for the number of bad parts. Let q_b=sum b over bad. Good-good pairs contribute at most (k-e)(k-e-1)+3s(s-1), since gcd of lengths 3(1+2c),3(1+2c') minus 3 is at most 6 min(c,c') and the number of positive c is at most s. A bad length is prime to three, hence its gcd with a good length is at most 1+2c: the **whole cross bank** contributes at most 2es (not e times a quadratic q-budget). Bad-bad pairs contribute at most (e-1)(e+q_b), using gcd-1<=2min(b_i+1,b_j+1). Together the extra cross/bad mass is <=(8/3)eq, because e<=q and s<=q/3. Also s<=s0.

One necessarily has e>=e0. If e>e0, the loss in good-pair baseline relative to the displayed maximum is (e-e0)(2k-e-e0-1). At k>=4q+2 this exceeds (8/3)eq, since e/(e-e0)<=2 and e<=q. Hence no such partition maximizes. For e=e0=0 the good-good bound is attained by the displayed pattern. For e=e0=1 and s<s0, the lost good premium 3s0(s0-1)-3s(s-1) is >=2s; hence the possible cross gain cannot exceed that loss. For e=1 and s=s0, the sole bad part is b=q mod3, length 5 or 7. A good length 3 or 9 has zero cross excess. Let u be the number of positive good c. Cross gain <=2 sum_{c>=2} c <=4(s-u); the good-good premium is <=3s(u-1), losing >=3s(s-u). For s>=2 this pays the entire cross bank, and for s<=1 there is no cross gain at all. This proves the maximum, without asserting uniqueness in the small tied shells.

## Full constrained shell

At departure 2r let n=3r-Q0, Q0>=0, with r>=10Q0+7. Feasible k=r-q with q>=Q0. The canonical candidate at q=Q0 has S>=(r-Q0-1)(r-Q0-2)>r(r-2Q0-3). The universal bound S<=(k-1)r excludes q>=2Q0+2. For the remaining interval q<=2Q0+1, the hypothesis guarantees k>=4q+2. Thus the preceding exact formula applies everywhere that can maximize. With s=floor(q/3), e=1[q mod3!=0], write S(q)=(r-q-e)(r-q-e-1)+3s(s-1). Increasing q by three strictly reduces it, since S(q+3)-S(q)=-6(r-q-e)+12+6s<0. Comparing the first three possible q shows the maximum at q=Q0, except Q0=2 mod3 where q=Q0+1 improves it by 6 floor(Q0/3) (tie at Q0=2). Indeed q->q+1 always decreases the first factor unless q=2 mod3; then it stays constant and the premium rises. A possible subsequent premium increment of 6s is smaller than the loss from reducing r-q-e by at least one under the stated linear bound. This retains precisely Lagrange's three-to-nine pattern, including the deliberate unused fixed site, under a linear rather than quadratic hypothesis.

Replay: enumerate all integer partitions of q=0,...,32, pad zeros to k=4q+2 or 5q+3, sum all gcd-1 terms using the repeated-zero block formula. All 87,640 exact comparisons satisfy the claimed maximum. The theorem is not a formula outside the linear strip.

Archive lenses: [signed odd-residue clock](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md), [literal pair overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The decisive move is dividing the good length by 3 before charging a good-bad contact, not adding an unrelated numerical echo.
